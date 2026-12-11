import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild
} from '@angular/core';

import { ScrollTrigger, gsap, isSlowConnection, prefersReducedMotion, prefersSaveData } from '../../core/gsap';
import { SectionStateService } from '../../core/section-state.service';
import type { SequenceSource } from '../../shared/sequence-source';
import { FramePlayer, coverGeometry } from './frame-player';

/** Texto que aparece encima del video entre dos puntos del avance (0 a 1). */
export interface SequenceCaption {
  text: string;
  from: number;
  to: number;
}

/** Margen del fundido de cada texto, en avance. */
const CAPTION_FADE = 0.04;

/**
 * Video controlado por el scroll como secuencia de cuadros en un canvas.
 * El escenario queda fijo (sticky) mientras se recorre una pista de `length` vh; el cuadro sigue
 * al scroll con `scrub: 0.5`. Pantalla vertical o conexión lenta → versión vertical.
 * Movimiento reducido o ahorro de datos → solo el póster y los textos como lista.
 *
 * `progress` se emite fuera de la zona de Angular en cada cuadro: quien lo escuche debe escribir
 * en el DOM, no en signals.
 */
@Component({
  selector: 'app-scroll-sequence',
  imports: [NgOptimizedImage],
  templateUrl: './scroll-sequence.html',
  styleUrl: './scroll-sequence.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-static]': 'staticMode()'
  }
})
export class ScrollSequenceComponent {
  readonly desktop = input.required<SequenceSource>();
  readonly mobile = input.required<SequenceSource>();
  readonly ariaLabel = input.required<string>();
  /** Recorrido del video en vh (el escenario ocupa además una pantalla). */
  readonly length = input(300);
  readonly captions = input<SequenceCaption[]>([]);
  /** Póster con prioridad de carga (solo para la primera pantalla). */
  readonly priority = input(false);

  readonly progress = output<number>();

  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly sectionState = inject(SectionStateService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly trackRef = viewChild<ElementRef<HTMLElement>>('track');
  private readonly stageRef = viewChild<ElementRef<HTMLElement>>('stage');
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly staticMode = signal(prefersReducedMotion() || prefersSaveData());
  protected readonly useMobile = signal(false);
  protected readonly source = computed(() => (this.useMobile() ? this.mobile() : this.desktop()));
  protected readonly trackHeight = computed(() => `${this.length() + 100}svh`);

  private player?: FramePlayer;
  private playerCleanup?: () => void;
  private progressValue = 0;
  private near = false;

  constructor() {
    afterNextRender(() => {
      if (this.staticMode()) {
        return;
      }
      this.zone.runOutsideAngular(() => this.setup());
    });
  }

  private setup(): void {
    const track = this.trackRef()?.nativeElement;
    const stage = this.stageRef()?.nativeElement;
    if (!track || !stage) {
      return;
    }

    const portraitQuery = window.matchMedia('(max-aspect-ratio: 4/5)');
    const pickSource = (): void => {
      const mobile = portraitQuery.matches || isSlowConnection();
      if (mobile !== this.useMobile()) {
        this.zone.run(() => this.useMobile.set(mobile));
      }
      this.buildPlayer();
    };
    this.useMobile.set(portraitQuery.matches || isSlowConnection());
    portraitQuery.addEventListener('change', pickSource);

    // Empieza a descargar cuando la sección está a una pantalla de distancia.
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.near) {
          this.near = true;
          nearObserver.disconnect();
          this.buildPlayer();
        }
      },
      { rootMargin: '100% 0px' }
    );
    nearObserver.observe(track);

    // El resto de los cuadros, cuando la sección entra en pantalla.
    const viewObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.player?.loadRest();
      }
    });
    viewObserver.observe(track);

    const resizeObserver = new ResizeObserver(() => this.measure());
    resizeObserver.observe(stage);

    // Scroll → avance con scrub suave (Lenis alimenta a ScrollTrigger).
    const sectionId = this.host.nativeElement.closest('section[id]')?.id ?? '';
    const state = { p: 0 };
    // `let` y no `const`: si la sección se crea ya pasada (llega tarde por @defer), ScrollTrigger
    // llama a onUpdate dentro del propio gsap.to, antes de que exista `tween`.
    let tween: gsap.core.Tween | undefined;
    tween = gsap.to(state, {
      p: 1,
      ease: 'none',
      onUpdate: () => this.applyProgress(state.p, sectionId, tween?.scrollTrigger?.isActive ?? false),
      scrollTrigger: {
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onToggle: (self) => this.sectionState.reportPinned(sectionId, self.isActive, state.p)
      }
    });
    this.applyProgress(0, sectionId, false);

    this.destroyRef.onDestroy(() => {
      portraitQuery.removeEventListener('change', pickSource);
      nearObserver.disconnect();
      viewObserver.disconnect();
      resizeObserver.disconnect();
      tween?.scrollTrigger?.kill();
      tween?.kill();
      this.playerCleanup?.();
    });

    ScrollTrigger.refresh();
  }

  private buildPlayer(): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (!this.near || !canvas) {
      return;
    }

    this.playerCleanup?.();
    canvas.classList.remove('is-drawn');

    const player = new FramePlayer(this.source(), canvas, () => canvas.classList.add('is-drawn'));
    this.player = player;
    this.measure();
    player.setProgress(this.progressValue);

    // Sin competir con la carga de la página: los cuadros empiezan a bajar 1.5 s después del evento
    // `load` y con el hilo principal libre (mientras, se ve el póster). Si el visitante interactúa
    // antes (rueda, toque, teclado o scroll), empiezan en ese momento.
    let idleHandle: number | undefined;
    let started = false;
    const start = (): void => {
      if (started) {
        return;
      }
      started = true;
      unlisten();
      player.start();
    };
    let delayHandle: number | undefined;
    const onLoad = (): void => {
      delayHandle = window.setTimeout(() => {
        idleHandle =
          typeof window.requestIdleCallback === 'function'
            ? window.requestIdleCallback(start, { timeout: 1500 })
            : window.setTimeout(start, 200);
      }, 1500);
    };
    const triggers = ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    const unlisten = (): void => {
      window.removeEventListener('load', onLoad);
      triggers.forEach((type) => window.removeEventListener(type, start));
    };
    triggers.forEach((type) => window.addEventListener(type, start, { passive: true }));
    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad, { once: true });
    }

    this.playerCleanup = () => {
      unlisten();
      window.clearTimeout(delayHandle);
      if (idleHandle !== undefined) {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(idleHandle);
        }
        window.clearTimeout(idleHandle);
      }
      player.destroy();
    };
  }

  private measure(): void {
    const stage = this.stageRef()?.nativeElement;
    if (!stage || !this.player) {
      return;
    }
    this.player.resize(coverGeometry(stage.clientWidth, stage.clientHeight, this.source()));
  }

  private applyProgress(progress: number, sectionId: string, active: boolean): void {
    this.progressValue = progress;
    this.player?.setProgress(progress);
    this.paintCaptions(progress);
    this.sectionState.reportPinned(sectionId, active, progress);
    this.progress.emit(progress);
  }

  /** Cada texto se funde al entrar y salir de su tramo; escrito directo en el DOM. */
  private paintCaptions(progress: number): void {
    const items = this.host.nativeElement.querySelectorAll<HTMLElement>('.seq__caption');
    this.captions().forEach((caption, index) => {
      const element = items[index];
      if (!element) {
        return;
      }
      const fadeIn = caption.from === 0 ? 1 : (progress - caption.from) / CAPTION_FADE;
      const fadeOut = caption.to === 1 ? 1 : (caption.to - progress) / CAPTION_FADE;
      const opacity = Math.max(0, Math.min(1, fadeIn, fadeOut));
      const value = opacity.toFixed(3);
      // Fuera de su tramo el texto queda en 0: no se reescribe en cada cuadro.
      if (element.style.opacity === value) {
        return;
      }
      element.style.opacity = value;
      element.style.transform = `translate3d(0, ${((1 - opacity) * 12).toFixed(1)}px, 0)`;
      element.toggleAttribute('aria-hidden', opacity < 0.5);
    });
  }
}
