import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal,
  viewChild
} from '@angular/core';

import { prefersReducedMotion } from '../../core/gsap';
import { SectionStateService } from '../../core/section-state.service';
import { SmoothScrollService } from '../../core/smooth-scroll.service';
import { PORTFOLIO_SECTIONS } from '../../shared/portfolio-sections';
import { NAV_ICONS } from './nav-icons';

/** El nombre de la sección activa se atenúa tras este tiempo sin scroll. */
const IDLE_MS = 2500;
/** Aumento máximo del ícono bajo el puntero (estilo Dock). */
const MAGNIFY = 0.55;
/** Distancia en px a la que el aumento llega a cero. */
const MAGNIFY_RANGE = 120;
/** Largo normalizado (pathLength) del borde de avance, que sigue la forma del ícono. */
const RING_LENGTH = 100;

/**
 * Menú lateral tipo Dock: reemplaza al menú superior y a la barra de scroll.
 * - Cerrado: una columna de íconos a la derecha; el que está bajo el mouse y sus vecinos se agrandan
 *   y muestran su nombre. La sección activa se marca con un punto y, en las secuencias de video,
 *   con un borde de avance que sigue la forma del ícono.
 * - Abierto (botón de menú): el panel se despliega con el nombre completo de cada sección.
 * En celular solo se ve el botón; el panel se abre encima del contenido.
 */
@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-open]': 'open()',
    '[class.is-awake]': 'awake()',
    '(keydown.escape)': 'close(true)'
  }
})
export class SideNavComponent {
  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly smoothScroll = inject(SmoothScrollService);
  protected readonly state = inject(SectionStateService);

  private readonly toggleButton = viewChild.required<ElementRef<HTMLButtonElement>>('toggleBtn');
  private readonly list = viewChild.required<ElementRef<HTMLOListElement>>('list');

  protected readonly sections = PORTFOLIO_SECTIONS;
  protected readonly icons = NAV_ICONS;

  protected readonly open = signal(false);
  protected readonly awake = signal(true);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const cleanups = this.zone.runOutsideAngular(() => [
        this.watchIdle(),
        this.watchMagnify(),
        this.watchOutsideClick(),
        this.state.onPinned((id, active, progress) => this.paintRing(id, active, progress))
      ]);
      destroyRef.onDestroy(() => cleanups.forEach((cleanup) => cleanup()));
    });
  }

  protected toggle(): void {
    if (this.open()) {
      this.close(false);
      return;
    }
    this.open.set(true);
    // Al abrir, el foco pasa a la sección activa para seguir con el teclado.
    queueMicrotask(() =>
      this.list().nativeElement.querySelector<HTMLButtonElement>('[aria-current="true"], button')?.focus()
    );
  }

  protected close(returnFocus: boolean): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    if (returnFocus) {
      this.toggleButton().nativeElement.focus();
    }
  }

  protected go(sectionId: string): void {
    this.close(false);
    this.smoothScroll.scrollToSection(sectionId);
  }

  /** El nombre de la sección activa se ve al moverse y se atenúa tras 2.5 s quieto. */
  private watchIdle(): () => void {
    let timer = window.setTimeout(() => this.setAwake(false), IDLE_MS);
    const onScroll = (): void => {
      this.setAwake(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => this.setAwake(false), IDLE_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }

  /**
   * Aumento estilo Dock. Los centros se miden al entrar el puntero (con todo a tamaño normal) para
   * que el propio aumento no mueva la referencia. Solo con mouse y sin reduced-motion.
   */
  private watchMagnify(): () => void {
    const list = this.list().nativeElement;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let items: HTMLElement[] = [];
    let centers: number[] = [];

    const enabled = (): boolean => finePointer.matches && !prefersReducedMotion() && !this.open();
    let size = 0;
    const reset = (): void => {
      list.style.removeProperty('--grow');
      items.forEach((item) => {
        item.style.removeProperty('--mag');
        item.style.removeProperty('--shift');
      });
    };

    const onEnter = (): void => {
      if (!enabled()) {
        return;
      }
      items = Array.from(list.querySelectorAll<HTMLElement>('.dock__btn'));
      reset();
      centers = items.map((item) => {
        const rect = item.getBoundingClientRect();
        size = rect.height;
        return rect.top + rect.height / 2;
      });
    };

    // Los íconos se agrandan con transform (sin mover el layout) y se separan entre sí lo mismo que
    // crecen, centrado en la columna, para que no se encimen. La columna gana el mismo espacio arriba
    // y abajo, así que su centro (y el de cada ícono en reposo) no se mueve.
    const onMove = (event: PointerEvent): void => {
      if (!enabled() || !items.length) {
        return;
      }
      const extras = centers.map((center) => {
        const distance = Math.abs(event.clientY - center);
        const falloff =
          distance >= MAGNIFY_RANGE ? 0 : (Math.cos((distance / MAGNIFY_RANGE) * Math.PI) + 1) / 2;
        return size * MAGNIFY * falloff;
      });
      const total = extras.reduce((sum, extra) => sum + extra, 0);
      list.style.setProperty('--grow', `${(total / 2).toFixed(1)}px`);
      let before = 0;
      items.forEach((item, index) => {
        const shift = before + extras[index] / 2 - total / 2;
        before += extras[index];
        item.style.setProperty('--mag', (1 + extras[index] / size).toFixed(3));
        item.style.setProperty('--shift', `${shift.toFixed(1)}px`);
      });
    };

    list.addEventListener('pointerenter', onEnter);
    list.addEventListener('pointermove', onMove);
    list.addEventListener('pointerleave', reset);
    return () => {
      list.removeEventListener('pointerenter', onEnter);
      list.removeEventListener('pointermove', onMove);
      list.removeEventListener('pointerleave', reset);
    };
  }

  /** Un clic fuera del panel abierto lo cierra. */
  private watchOutsideClick(): () => void {
    const onPointerDown = (event: PointerEvent): void => {
      if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
        this.zone.run(() => this.close(false));
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }

  private paintRing(sectionId: string, active: boolean, progress: number): void {
    const ring = this.host.nativeElement.querySelector<SVGRectElement>(`[data-ring-for="${sectionId}"]`);
    if (!ring) {
      return;
    }
    ring.style.opacity = active ? '1' : '0';
    ring.style.strokeDashoffset = String(RING_LENGTH * (1 - progress));
  }

  private setAwake(value: boolean): void {
    if (this.awake() !== value) {
      this.zone.run(() => this.awake.set(value));
    }
  }
}
