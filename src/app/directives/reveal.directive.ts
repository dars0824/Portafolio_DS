import { DestroyRef, Directive, ElementRef, NgZone, afterNextRender, inject } from '@angular/core';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../core/gsap';

/**
 * Hace aparecer los hijos directos del elemento (desplazamiento corto + opacidad, en grupo)
 * cuando entran en pantalla. Solo se ocultan los que todavía están por debajo del borde
 * inferior: lo que ya se ve, o lo que quedó arriba al saltar con el menú, no parpadea.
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

        gsap.set(pending, { opacity: 0, y: 24 });
        triggers = ScrollTrigger.batch(pending, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
              stagger: 0.08,
              overwrite: true,
              clearProps: 'opacity,transform'
            })
        });
      });
    });

    inject(DestroyRef).onDestroy(() => triggers.forEach((trigger) => trigger.kill()));
  }
}
