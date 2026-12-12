import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild
} from '@angular/core';

import { gsap, prefersReducedMotion } from '../../core/gsap';
import { SmoothScrollService } from '../../core/smooth-scroll.service';
import { SEQUENCES } from '../../shared/sequences.generated';
import { ScrollSequenceComponent, type SequenceCaption } from '../scroll-sequence/scroll-sequence';

const NAME = 'Darwin Alfonso Sosa Santana';
/** El texto de entrada se va mientras el recorrido entra al cable de fibra. */
const INTRO_FADE_END = 0.14;

/**
 * Inicio: el recorrido de 12 s (fibra → data center → globo con escudo) avanza solo con el scroll.
 * El nombre y los botones se ven desde el primer segundo y se apartan al empezar el recorrido.
 */
@Component({
  selector: 'app-hero',
  imports: [ScrollSequenceComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly introRef = viewChild<ElementRef<HTMLElement>>('intro');
  private readonly nameRef = viewChild<ElementRef<HTMLElement>>('name');
  private readonly sequence = viewChild(ScrollSequenceComponent);
  private lastVisible = -1;

  protected readonly desktop = SEQUENCES.hero;
  protected readonly mobile = SEQUENCES['hero-movil'];
  protected readonly name = NAME;
  /** Letras agrupadas por palabra, para que el nombre corte por palabras. */
  protected readonly nameWords = NAME.split(' ').map((word) => word.split(''));
  protected readonly captions: SequenceCaption[] = [
    { text: 'Soporte técnico, redes y ciberseguridad', from: 0.8, to: 1 }
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.animateName();
      // Suscripción desde código y no `(progress)` en la plantilla: un listener de plantilla marca
      // la vista para revisión y haría correr la detección de cambios en cada cuadro del scroll.
      const subscription = this.sequence()?.progress.subscribe((value) => this.onProgress(value));
      destroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

  protected scrollToSection(sectionId: string): void {
    this.smoothScroll.scrollToSection(sectionId);
  }

  /** Se llama fuera de la zona de Angular en cada cuadro: solo escribe estilos en el DOM. */
  private onProgress(progress: number): void {
    const intro = this.introRef()?.nativeElement;
    const visible = Math.max(0, 1 - progress / INTRO_FADE_END);
    // Pasado el tramo de salida (o sin cambios) no hay nada que reescribir.
    if (!intro || visible === this.lastVisible) {
      return;
    }
    this.lastVisible = visible;
    intro.style.opacity = visible.toFixed(3);
    intro.style.transform = `translate3d(0, ${(-(1 - visible) * 40).toFixed(1)}px, 0)`;
    // Oculto, el texto no debe recibir foco ni clics.
    intro.inert = visible < 0.1;
  }

  /** El nombre entra letra por letra (menos de 1 s). Está en el HTML desde el inicio. */
  private animateName(): void {
    const letters = this.nameRef()?.nativeElement.querySelectorAll('.hero__char');
    if (!letters?.length || prefersReducedMotion()) {
      return;
    }
    gsap.from(letters, { opacity: 0, yPercent: 60, duration: 0.5, ease: 'power3.out', stagger: 0.018 });
  }
}
