import { Directive, input } from '@angular/core';

/**
 * Loading state for a `.btn` that starts an async action:
 *   <button class="btn btn--primary" [forgeBusy]="sending()" busyLabel="Sending…">Send</button>
 * While busy the button is disabled (no duplicate submits), marked aria-busy,
 * and shows a spinner plus `busyLabel` over its original label, which keeps its
 * space so the button doesn't change size — so keep `busyLabel` no longer than
 * the label, or pass `busyLabel=""` for a centred spinner only (pair it with an
 * aria-live status message). Styles: `.btn.is-busy` in styles.scss.
 */
@Directive({
  selector: 'button[forgeBusy]',
  standalone: true,
  host: {
    '[class.is-busy]': 'forgeBusy()',
    '[disabled]': 'forgeBusy() || null',
    '[attr.aria-busy]': 'forgeBusy() ? "true" : null',
    '[attr.data-busy-label]': 'busyLabel()',
  },
})
export class BusyDirective {
  readonly forgeBusy = input(false);
  readonly busyLabel = input('Working…');
}
