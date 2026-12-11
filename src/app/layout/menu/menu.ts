import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject
} from '@angular/core';

import { SectionStateService } from '../../core/section-state.service';
import { SmoothScrollService } from '../../core/smooth-scroll.service';
import { PORTFOLIO_SECTIONS } from '../../shared/portfolio-sections';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  styleUrl: './menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuComponent {
  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly sectionState = inject(SectionStateService);

  protected readonly sections = PORTFOLIO_SECTIONS;
  /** Misma sección activa que la navegación por puntos. */
  protected readonly activeSection = this.sectionState.active;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // El alto del menú se usa para descontarlo al ir a una sección.
      const resizeObserver = new ResizeObserver(() => this.syncMenuHeight());
      resizeObserver.observe(this.hostElement.nativeElement);
      this.syncMenuHeight();

      destroyRef.onDestroy(() => {
        resizeObserver.disconnect();
        document.documentElement.style.removeProperty('--menu-height');
      });
    });
  }

  protected scrollTo(sectionId: string): void {
    this.smoothScroll.scrollToSection(sectionId);
  }

  private syncMenuHeight(): void {
    const height = this.hostElement.nativeElement.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--menu-height', `${Math.ceil(height)}px`);
  }
}
