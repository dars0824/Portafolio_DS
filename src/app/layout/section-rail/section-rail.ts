import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  inject,
  signal
} from '@angular/core';

import { ScrollTrigger } from '../../core/gsap';
import { SectionStateService } from '../../core/section-state.service';
import { SmoothScrollService } from '../../core/smooth-scroll.service';
import { PORTFOLIO_SECTIONS } from '../../shared/portfolio-sections';

/** La pastilla con el nombre se atenúa tras este tiempo sin scroll. */
const IDLE_MS = 2500;
/** Puntos intermedios entre una sección y la siguiente. */
const TICKS = 2;
const RING_R = 9;
const RING_C = 2 * Math.PI * RING_R;

/**
 * Navegación lateral por puntos (reemplaza la barra de scroll).
 * La sección activa viene de SectionStateService; el avance dentro de cada sección y el anillo de
 * las secuencias de video se escriben directo en el DOM, sin tocar signals en cada scroll.
 */
@Component({
  selector: 'app-section-rail',
  templateUrl: './section-rail.html',
  styleUrl: './section-rail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-mobile]': 'mobile()',
    '[class.is-awake]': 'awake() || hovering()',
    '[attr.aria-hidden]': 'mobile() ? "true" : null',
    '(mouseenter)': 'hovering.set(true)',
    '(mouseleave)': 'hovering.set(false)'
  }
})
export class SectionRailComponent {
  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly smoothScroll = inject(SmoothScrollService);
  protected readonly state = inject(SectionStateService);

  protected readonly sections = PORTFOLIO_SECTIONS;
  protected readonly ticks = Array.from({ length: TICKS }, (_, index) => index);
  protected readonly ringRadius = RING_R;
  protected readonly ringLength = RING_C;

  protected readonly mobile = signal(false);
  protected readonly awake = signal(true);
  protected readonly hovering = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const mobileQuery = window.matchMedia('(max-width: 767px)');
      const onMobile = (): void => this.mobile.set(mobileQuery.matches);
      onMobile();
      mobileQuery.addEventListener('change', onMobile);

      const cleanups = this.zone.runOutsideAngular(() => [
        this.watchIdle(),
        this.watchTicks(),
        this.state.onPinned((id, active, progress) => this.paintRing(id, active, progress))
      ]);

      destroyRef.onDestroy(() => {
        mobileQuery.removeEventListener('change', onMobile);
        cleanups.forEach((cleanup) => cleanup());
      });
    });
  }

  protected go(sectionId: string): void {
    this.smoothScroll.scrollToSection(sectionId);
  }

  /** La pastilla se ve al moverse y se atenúa tras 2.5 s quieto. */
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

  /** Los puntos intermedios se encienden según el avance dentro de cada sección. */
  private watchTicks(): () => void {
    const triggers = this.sections.map((section) => {
      const ticks = Array.from(
        this.host.nativeElement.querySelectorAll<HTMLElement>(`[data-ticks-for="${section.id}"] .rail__tick`)
      );
      const paint = (progress: number): void => {
        ticks.forEach((tick, index) => {
          tick.style.opacity = progress >= (index + 1) / (TICKS + 1) ? '0.8' : '0.25';
        });
      };

      return ScrollTrigger.create({
        trigger: `#${section.id}`,
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => paint(self.progress),
        onLeave: () => paint(1),
        onLeaveBack: () => paint(0)
      });
    });

    return () => triggers.forEach((trigger) => trigger.kill());
  }

  private paintRing(sectionId: string, active: boolean, progress: number): void {
    const ring = this.host.nativeElement.querySelector<SVGCircleElement>(`[data-ring-for="${sectionId}"]`);
    if (!ring) {
      return;
    }
    ring.style.opacity = active ? '1' : '0';
    ring.style.strokeDashoffset = String(RING_C * (1 - progress));
  }

  private setAwake(value: boolean): void {
    if (this.awake() !== value) {
      this.zone.run(() => this.awake.set(value));
    }
  }
}
