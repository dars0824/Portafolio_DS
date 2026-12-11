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
  private glideTimer?: number;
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
      this.glideTo(target, offset, 1.2, 4);
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /**
   * Las secciones con @defer crecen al cargarse durante el recorrido (el destino se mueve) y el
   * `ScrollTrigger.refresh()` que eso provoca puede cortar la animación de Lenis. Por eso no se
   * confía en `onComplete`: al acabar el tiempo se comprueba si llegó y, si no, se reintenta.
   */
  private glideTo(target: HTMLElement, offset: number, duration: number, retries: number): void {
    const lenis = this.lenis;
    if (!lenis) {
      return;
    }
    window.clearTimeout(this.glideTimer);
    lenis.scrollTo(target, { offset, duration });

    const check = (): void => {
      if (lenis.isScrolling) {
        this.glideTimer = window.setTimeout(check, 150);
        return;
      }
      const miss = Math.abs(target.getBoundingClientRect().top + offset);
      if (miss > 4 && retries > 0) {
        this.glideTo(target, offset, 0.6, retries - 1);
      }
    };
    this.glideTimer = window.setTimeout(check, duration * 1000 + 200);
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
