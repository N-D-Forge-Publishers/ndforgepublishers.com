import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { RouteLoadingService } from './core/loading/route-loading.service';
import { PageSkeletonComponent } from './shared/loading/page-skeleton.component';
import { RouteErrorComponent } from './shared/loading/route-error.component';

@Component({
  selector: 'forge-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, PageSkeletonComponent, RouteErrorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly loading = inject(RouteLoadingService);

  constructor() {
    // Router anchor scrolling (#catalog, #submissions…) computes the position
    // itself and ignores CSS scroll-margin, so clear the sticky header here
    // (header height 76px + 16px breathing room; keep in sync with --header-height).
    inject(ViewportScroller).setOffset([0, 92]);
  }
}
