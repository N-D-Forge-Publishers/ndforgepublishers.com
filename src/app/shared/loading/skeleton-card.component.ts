import { Component } from '@angular/core';
import { SkeletonComponent } from './skeleton.component';

/** Placeholder matching <forge-book-card>: 5:7 cover, title, author, synopsis, tag + price row. */
@Component({
  selector: 'forge-skeleton-card',
  standalone: true,
  imports: [SkeletonComponent],
  template: `
    <forge-skeleton shape="rect" ratio="5 / 7" />
    <forge-skeleton class="sk-title" [lines]="2" height="1.1em" />
    <forge-skeleton class="sk-author" width="45%" height="0.8em" />
    <forge-skeleton class="sk-body" [lines]="3" height="0.8em" />
    <div class="sk-row">
      <forge-skeleton shape="rect" width="84px" height="22px" />
      <forge-skeleton shape="rect" width="48px" height="16px" />
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; }
    .sk-title { margin-top: 16px; }
    .sk-author { margin-top: 10px; }
    .sk-body { margin-top: 14px; }
    .sk-row { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; }
  `,
  host: { 'aria-hidden': 'true' },
})
export class SkeletonCardComponent {}
