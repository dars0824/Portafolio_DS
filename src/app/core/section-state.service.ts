import { Injectable, NgZone, inject, signal } from '@angular/core';

import { PORTFOLIO_SECTIONS, type PortfolioSection } from '../shared/portfolio-sections';
import { ScrollTrigger } from './gsap';

/** Avance de una secuencia fija (video con el scroll) dentro de una sección. */
export type PinnedListener = (sectionId: string, active: boolean, progress: number) => void;

/**
 * Única fuente de la sección activa: la usa el menú lateral (íconos y panel).
 * Usa ScrollTrigger (una zona por sección, entre la mitad de la pantalla) y refresca las
 * posiciones cuando cambia el alto de la página (las secciones cargan con @defer).
 */
@Injectable({ providedIn: 'root' })
export class SectionStateService {
  private readonly zone = inject(NgZone);
  private readonly activeId = signal(PORTFOLIO_SECTIONS[0].id);
  private triggers: ScrollTrigger[] = [];
  private resizeObserver?: ResizeObserver;
  private refreshTimer?: number;
  private readonly pinnedListeners = new Set<PinnedListener>();

  readonly active = this.activeId.asReadonly();

  /** Se llama cuando las secciones ya están en el DOM. */
  observe(sections: readonly PortfolioSection[] = PORTFOLIO_SECTIONS): void {
    this.disconnect();

    this.zone.runOutsideAngular(() => {
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) {
          continue;
        }

        this.triggers.push(
          ScrollTrigger.create({
            trigger: element,
            start: 'top center',
            end: 'bottom center',
            onToggle: (self) => {
              if (self.isActive) {
                this.setActive(section.id);
              }
            }
          })
        );
      }

      // Las secciones diferidas cambian el alto de la página: se recalculan las posiciones.
      this.resizeObserver = new ResizeObserver(() => {
        window.clearTimeout(this.refreshTimer);
        this.refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      this.resizeObserver.observe(document.body);
    });
  }

  disconnect(): void {
    this.triggers.forEach((trigger) => trigger.kill());
    this.triggers = [];
    this.resizeObserver?.disconnect();
    // Puede llamarse al cerrar el prerender del build, donde no existe `window`.
    if (this.refreshTimer !== undefined) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = undefined;
    }
  }

  /** Las secuencias de video avisan su avance aquí (sin signals: se llama en cada cuadro). */
  reportPinned(sectionId: string, active: boolean, progress: number): void {
    this.pinnedListeners.forEach((listener) => listener(sectionId, active, progress));
  }

  onPinned(listener: PinnedListener): () => void {
    this.pinnedListeners.add(listener);
    return () => this.pinnedListeners.delete(listener);
  }

  private setActive(sectionId: string): void {
    if (this.activeId() !== sectionId) {
      this.zone.run(() => this.activeId.set(sectionId));
    }
  }
}
