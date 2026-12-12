import { DestroyRef, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';

export type PageSkeletonKind = 'home' | 'book' | 'contact' | 'page';

/** Wait this long before showing a skeleton, so fast navigations never flash one. */
const SHOW_DELAY_MS = 150;
/** Once shown, keep the skeleton up at least this long to avoid a flicker. */
const MIN_VISIBLE_MS = 300;

/**
 * Page-level loading state for client-side navigation. Each route is a lazy
 * chunk, so the first visit to a page downloads code; on slow connections the
 * app shows a skeleton of the destination page instead of leaving the old one
 * up with no feedback. A failed chunk download (offline, or a stale tab after
 * a redeploy) becomes an error state with retry instead of a dead click.
 *
 * The very first navigation is ignored: its content is already prerendered.
 */
@Injectable({ providedIn: 'root' })
export class RouteLoadingService {
  /** Skeleton to show in place of the page, or null. */
  readonly skeleton = signal<PageSkeletonKind | null>(null);
  /** URL that failed to load, or null. */
  readonly failedUrl = signal<string | null>(null);

  private showTimer?: ReturnType<typeof setTimeout>;
  private hideTimer?: ReturnType<typeof setTimeout>;
  private shownAt = 0;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const sub = inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        if (e.id === 1) return;
        this.failedUrl.set(null);
        this.clearTimers();
        const kind = skeletonFor(e.url);
        this.showTimer = setTimeout(() => {
          this.skeleton.set(kind);
          this.shownAt = performance.now();
        }, SHOW_DELAY_MS);
      } else if (e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError) {
        if (e instanceof NavigationError) this.failedUrl.set(e.url);
        this.finish();
      }
    });
    inject(DestroyRef).onDestroy(() => {
      sub.unsubscribe();
      this.clearTimers();
    });
  }

  private finish(): void {
    clearTimeout(this.showTimer);
    if (!this.skeleton()) return;
    const remaining = MIN_VISIBLE_MS - (performance.now() - this.shownAt);
    clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => this.skeleton.set(null), Math.max(0, remaining));
  }

  private clearTimers(): void {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
  }
}

function skeletonFor(url: string): PageSkeletonKind {
  const path = url.split(/[?#]/)[0];
  if (path === '/' || path === '') return 'home';
  if (path.startsWith('/books/')) return 'book';
  if (path.startsWith('/contact')) return 'contact';
  return 'page';
}
