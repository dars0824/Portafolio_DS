import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  NgZone,
  afterNextRender,
  inject,
  signal
} from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FooterComponent } from './components/footer/footer';
import { SmoothScrollService } from './core/smooth-scroll.service';
import { SideNavComponent } from './layout/side-nav/side-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideNavComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly zone = inject(NgZone);

  protected readonly scrollButtonOpacity = signal(0);

  private scrollRafId?: number;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.smoothScroll.init();

      const onScroll = (): void => {
        if (this.scrollRafId) {
          return;
        }
        this.scrollRafId = window.requestAnimationFrame(() => {
          this.scrollRafId = undefined;
          this.syncBackToTopVisibility();
        });
      };

      this.zone.runOutsideAngular(() =>
        window.addEventListener('scroll', onScroll, { passive: true })
      );
      this.syncBackToTopVisibility();

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        if (this.scrollRafId) {
          window.cancelAnimationFrame(this.scrollRafId);
        }
        this.smoothScroll.destroy();
      });
    });
  }

  protected scrollToTop(): void {
    this.smoothScroll.scrollToTop();
  }

  private syncBackToTopVisibility(): void {
    const fadeStart = 300;
    const fadeEnd = fadeStart + 150;
    const scrolled = window.scrollY;
    const opacity = Math.min(1, Math.max(0, (scrolled - fadeStart) / (fadeEnd - fadeStart)));

    if (opacity !== this.scrollButtonOpacity()) {
      this.zone.run(() => this.scrollButtonOpacity.set(opacity));
    }
  }
}
