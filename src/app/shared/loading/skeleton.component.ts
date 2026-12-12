import { Component, computed, input } from '@angular/core';

/**
 * Skeleton primitive. `shape` picks the placeholder:
 *   text   — one or more lines (`lines`); the last line is shorter, like a paragraph
 *   circle — avatar / round mark (`width` used for both sides)
 *   rect   — image, cover, input field (`width` × `height`, or `ratio`)
 *   button — a `.btn`-sized block
 * `tone="dark"` is for skeletons drawn on the char (dark) sections.
 * Purely visual: the page-level wrapper carries the accessible "Loading…" status.
 */
@Component({
  selector: 'forge-skeleton',
  standalone: true,
  template: `
    @if (shape() === 'text') {
      @for (line of lineWidths(); track $index) {
        <span class="skeleton sk-line" [class.skeleton--dark]="tone() === 'dark'" [style.width]="line" [style.height]="height() ?? '0.9em'"></span>
      }
    } @else {
      <span
        class="skeleton"
        [class.skeleton--dark]="tone() === 'dark'"
        [class.sk-circle]="shape() === 'circle'"
        [style.width]="shape() === 'button' ? (width() ?? '150px') : width()"
        [style.height]="shape() === 'circle' ? width() : shape() === 'button' ? '46px' : height()"
        [style.aspect-ratio]="ratio()"
      ></span>
    }
  `,
  styles: `
    :host { display: block; }
    .sk-line + .sk-line { margin-top: 0.7em; }
    .sk-circle { border-radius: 50%; }
  `,
  host: { 'aria-hidden': 'true' },
})
export class SkeletonComponent {
  readonly shape = input<'text' | 'circle' | 'rect' | 'button'>('text');
  readonly width = input<string>();
  readonly height = input<string>();
  readonly ratio = input<string>();
  readonly lines = input(1);
  readonly tone = input<'light' | 'dark'>('light');

  protected readonly lineWidths = computed(() => {
    const n = this.lines();
    const full = this.width() ?? '100%';
    return Array.from({ length: n }, (_, i) => (n > 1 && i === n - 1 ? '62%' : full));
  });
}
