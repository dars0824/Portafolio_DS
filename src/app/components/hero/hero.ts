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
  signal,
  viewChild
} from '@angular/core';

import { gsap, prefersReducedMotion, prefersSaveData } from '../../core/gsap';
import { SmoothScrollService } from '../../core/smooth-scroll.service';

/** El texto aparece cuando el recorrido llega al globo. */
const REVEAL_AT = 8;
/**
 * Inicio del bucle. El video dura 12 s; desde 9.5 s solo se ve el globo con el escudo girando.
 * Antes de ese punto todavía entran los racks del data center y el salto se notaría.
 */
const LOOP_START = 9.5;
/** Si el video no arrancó en este tiempo, el texto se muestra igual. */
const START_TIMEOUT_MS = 2500;

const NAME = 'Darwin Alfonso Sosa Santana';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {
  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly smoothScroll = inject(SmoothScrollService);

  private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('video');
  private readonly fadeRef = viewChild<ElementRef<HTMLCanvasElement>>('fade');
  private readonly nameRef = viewChild<ElementRef<HTMLElement>>('name');

  protected readonly name = NAME;
  /** Letras agrupadas por palabra, para que el nombre corte por palabras. */
  protected readonly nameWords = NAME.split(' ').map((word) => word.split(''));

  /** Solo imagen fija: movimiento reducido o ahorro de datos. */
  protected readonly staticMode = signal(prefersReducedMotion() || prefersSaveData());
  protected readonly portrait = signal(this.matches('(orientation: portrait)'));
  protected readonly revealed = signal(this.staticMode());

  protected readonly posterSrc = computed(() =>
    this.portrait() ? '/videos/hero-red-movil-poster.jpg' : '/videos/hero-red-poster.jpg'
  );
  protected readonly stillSrc = computed(() =>
    this.portrait() ? '/videos/hero-red-movil-final.jpg' : '/videos/hero-red-final.jpg'
  );

  private inView = true;
  private startTimer?: number;
  private crossfade?: gsap.core.Tween;

  constructor() {
    afterNextRender(() => {
      this.zone.runOutsideAngular(() => this.setup());
    });
  }

  protected scrollToSection(sectionId: string): void {
    this.smoothScroll.scrollToSection(sectionId);
  }

  private setup(): void {
    const portraitQuery = window.matchMedia('(orientation: portrait)');
    const onOrientation = (): void => {
      this.portrait.set(portraitQuery.matches);
      this.loadSource(true);
    };
    portraitQuery.addEventListener('change', onOrientation);

    // Primer scroll: el texto aparece enseguida.
    const onScroll = (): void => {
      if (window.scrollY > 8) {
        this.reveal();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onVisibility = (): void => this.syncPlayback();
    document.addEventListener('visibilitychange', onVisibility);

    const observer = new IntersectionObserver(([entry]) => {
      this.inView = entry.isIntersecting;
      this.syncPlayback();
    });
    observer.observe(this.host.nativeElement);

    this.destroyRef.onDestroy(() => {
      portraitQuery.removeEventListener('change', onOrientation);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
      window.clearTimeout(this.startTimer);
      this.crossfade?.kill();
    });

    if (this.staticMode()) {
      return;
    }

    const video = this.videoRef()?.nativeElement;
    if (!video) {
      this.reveal();
      return;
    }

    video.muted = true;
    video.addEventListener('timeupdate', () => {
      if (video.currentTime >= REVEAL_AT) {
        this.reveal();
      }
    });
    video.addEventListener('ended', () => this.loopWithFade(video));
    video.addEventListener('error', () => this.reveal());
    video.addEventListener('playing', () => window.clearTimeout(this.startTimer), { once: true });

    this.startTimer = window.setTimeout(() => this.reveal(), START_TIMEOUT_MS);
    this.loadSource(false);
  }

  /** Elige la versión vertical u horizontal y WebM o MP4 según el navegador. */
  private loadSource(keepPosition: boolean): void {
    const video = this.videoRef()?.nativeElement;
    if (!video) {
      return;
    }

    const base = this.portrait() ? '/videos/hero-red-movil' : '/videos/hero-red';
    const ext = video.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
    const src = `${base}.${ext}`;
    if (video.getAttribute('src') === src) {
      return;
    }

    video.src = src;
    if (keepPosition && this.revealed()) {
      // Al girar la pantalla con el texto ya visible, se sigue desde el bucle del globo.
      video.addEventListener('loadedmetadata', () => (video.currentTime = LOOP_START), { once: true });
    }
    this.syncPlayback();
  }

  private syncPlayback(): void {
    const video = this.videoRef()?.nativeElement;
    if (!video || this.staticMode()) {
      return;
    }

    if (this.inView && document.visibilityState === 'visible') {
      // play() puede no devolver promesa en navegadores viejos (y en jsdom).
      Promise.resolve(video.play()).catch(() => this.reveal());
    } else {
      video.pause();
    }
  }

  /** Bucle sobre el final: se congela el último cuadro en un canvas y se funde sobre el salto. */
  private loopWithFade(video: HTMLVideoElement): void {
    const canvas = this.fadeRef()?.nativeElement;
    const context = canvas?.getContext('2d');

    if (canvas && context && video.videoWidth) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      canvas.style.opacity = '1';
    }

    video.currentTime = LOOP_START;
    this.syncPlayback();

    if (canvas) {
      this.crossfade?.kill();
      this.crossfade = gsap.to(canvas, { opacity: 0, duration: 0.7, ease: 'power1.inOut', delay: 0.05 });
    }
  }

  private reveal(): void {
    if (this.revealed()) {
      return;
    }
    window.clearTimeout(this.startTimer);
    this.zone.run(() => this.revealed.set(true));

    const letters = this.nameRef()?.nativeElement.querySelectorAll('.hero__char');
    if (!letters?.length || prefersReducedMotion()) {
      return;
    }

    gsap.fromTo(
      letters,
      { opacity: 0, yPercent: 60 },
      { opacity: 1, yPercent: 0, duration: 0.5, ease: 'power3.out', stagger: 0.018 }
    );
  }

  private matches(query: string): boolean {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : false;
  }
}
