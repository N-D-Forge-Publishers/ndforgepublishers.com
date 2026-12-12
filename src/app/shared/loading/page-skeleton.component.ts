import { Component, input } from '@angular/core';
import { PageSkeletonKind } from '../../core/loading/route-loading.service';
import { SkeletonCardComponent } from './skeleton-card.component';
import { SkeletonComponent } from './skeleton.component';

/**
 * Skeleton of a whole page, shaped like the destination (home, book, contact,
 * or a text page such as About/Privacy) so the layout doesn't jump when the
 * real page replaces it. Shown by AppComponent via RouteLoadingService.
 */
@Component({
  selector: 'forge-page-skeleton',
  standalone: true,
  imports: [SkeletonComponent, SkeletonCardComponent],
  templateUrl: './page-skeleton.component.html',
  styleUrl: './page-skeleton.component.scss',
  host: { role: 'status', 'aria-live': 'polite' },
})
export class PageSkeletonComponent {
  readonly kind = input.required<PageSkeletonKind>();
}
