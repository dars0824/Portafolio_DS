import { Injectable, NgZone, inject } from '@angular/core';
import Lenis from 'lenis';

import { ScrollTrigger, gsap, prefersReducedMotion } from './gsap';

/**
 * Scroll suave con Lenis, movido por el ticker de GSAP y fuera de la zona de Angular.
 * Con `prefers-reduced-motion` no se activa: el scroll queda nativo.
 */
@Injectable({ providedIn: 'root' })
export class SmoothScrollService {
  private readonly zone = inject(NgZone);
  private lenis?: Lenis;
  private readonly tick = (time: number): void => {
    this.lenis?.raf(time * 1000);
  };

  init(): void {
    if (this.lenis || typeof window === 'undefined' || prefersReducedMotion()) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      const lenis = new Lenis({ autoRaf: false, anchors: false });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(this.tick);
      gsap.ticker.lagSmoothing(0);
      this.lenis = lenis;
    });
  }

  destroy(): void {
    if (!this.lenis) {
      return;
    }
    gsap.ticker.remove(this.tick);
    this.lenis.destroy();
    this.lenis = undefined;
  }

  /** Lleva a una sección por id, descontando el menú fijo (salvo en el inicio, que va arriba del todo). */
  scrollToSection(sectionId: string): void {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    const offset = sectionId === 'home' ? 0 : -this.menuHeight();

    if (this.lenis) {
      this.lenis.scrollTo(target, { offset, duration: 1.2 });
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  scrollToTop(): void {
    if (this.lenis) {
      this.lenis.scrollTo(0, { duration: 1.2 });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  private menuHeight(): number {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--menu-height');
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) ? parsed + 12 : 96;
  }
}
