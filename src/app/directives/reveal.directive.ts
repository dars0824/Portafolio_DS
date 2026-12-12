import { DestroyRef, Directive, ElementRef, NgZone, afterNextRender, inject } from '@angular/core';
import { ScrollTrigger, prefersReducedMotion } from '../core/gsap';

const KEYFRAMES: Keyframe[] = [
  { opacity: 0, translate: '0 24px' },
  { opacity: 1, translate: '0 0' }
];

/**
 * Hace aparecer los hijos directos del elemento (desplazamiento corto + opacidad, en grupo)
 * cuando entran en pantalla. Solo se ocultan los que todavía están por debajo del borde
 * inferior: lo que ya se ve, o lo que quedó arriba al saltar con el menú, no parpadea.
 *
 * La animación es de la Web Animations API sobre `opacity` y `translate`: la ejecuta el
 * compositor (sin JavaScript por cuadro) y no choca con las transiciones de `transform` que las
 * tarjetas usan para el hover. ScrollTrigger solo decide cuándo empieza.
 * Con reduced-motion no hace nada y todo se muestra fijo.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const zone = inject(NgZone);
    let triggers: ScrollTrigger[] = [];

    afterNextRender(() => {
      if (prefersReducedMotion()) {
        return;
      }

      zone.runOutsideAngular(() => {
        const threshold = window.innerHeight * 0.9;
        const pending = Array.from(host.children).filter(
          (child): child is HTMLElement =>
            child instanceof HTMLElement && child.getBoundingClientRect().top > threshold
        );

        if (!pending.length) {
          return;
        }

        pending.forEach((element) => (element.style.opacity = '0'));
        triggers = ScrollTrigger.batch(pending, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            batch.forEach((element, index) => {
              if (!(element instanceof HTMLElement)) {
                return;
              }
              element.style.removeProperty('opacity');
              element.animate(KEYFRAMES, {
                duration: 600,
                delay: index * 80,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'backwards'
              });
            })
        });
      });
    });

    inject(DestroyRef).onDestroy(() => triggers.forEach((trigger) => trigger.kill()));
  }
}
