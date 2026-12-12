import { AfterViewInit, Directive, ElementRef, PLATFORM_ID, inject, output, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Tracks a cover <img>: adds `is-loaded` once it has painted (which stops the
 * shimmer on the `.cover--image` frame behind it) and emits `coverError` if it
 * fails, so the card can fall back to the generated initials cover.
 *
 * Prerendered images can finish loading — or fail — before the app hydrates
 * and these listeners exist, so the current state is also checked on init.
 */
@Directive({
  selector: 'img[forgeCoverImage]',
  standalone: true,
  host: {
    '[class.is-loaded]': 'loaded()',
    '(load)': 'loaded.set(true)',
    '(error)': 'coverError.emit()',
  },
})
export class CoverImageDirective implements AfterViewInit {
  readonly coverError = output<void>();
  protected readonly loaded = signal(false);

  private readonly img = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  ngAfterViewInit(): void {
    if (!this.isBrowser || !this.img.complete) return;
    if (this.img.naturalWidth > 0) this.loaded.set(true);
    else this.coverError.emit();
  }
}
