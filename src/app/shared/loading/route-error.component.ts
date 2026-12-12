import { DOCUMENT } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusyDirective } from './busy.directive';

/**
 * Shown when a page's code fails to download (offline, or an old tab after a
 * new deploy replaced the files). Retry does a full load of the URL, which
 * picks up the current build.
 */
@Component({
  selector: 'forge-route-error',
  standalone: true,
  imports: [RouterLink, BusyDirective],
  template: `
    <section class="section route-error" role="alert">
      <div class="wrap">
        <span class="eyebrow">Connection problem</span>
        <h1>We couldn't load this page.</h1>
        <p>Check your internet connection and try again.</p>
        <div class="route-error__actions">
          <button class="btn btn--primary" type="button" [forgeBusy]="retrying()" busyLabel="" (click)="retry()">
            Try again
          </button>
          <a class="btn btn--ghost-light" routerLink="/">Go to the home page</a>
        </div>
        <p class="sr-only" aria-live="polite">{{ retrying() ? 'Reloading the page…' : '' }}</p>
      </div>
    </section>
  `,
  styles: `
    .route-error { text-align: center; padding: 120px 0; }
    .route-error h1 { margin-top: 12px; font-size: 32px; }
    .route-error p { margin-top: 12px; color: var(--color-ink-soft); }
    .route-error__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 28px; }
  `,
})
export class RouteErrorComponent {
  readonly url = input.required<string>();
  protected readonly retrying = signal(false);
  private readonly doc = inject(DOCUMENT);

  protected retry(): void {
    this.retrying.set(true);
    // Resolve against <base href> so it works on any deploy path.
    this.doc.location.assign(new URL(this.url().replace(/^\//, ''), this.doc.baseURI).href);
  }
}
