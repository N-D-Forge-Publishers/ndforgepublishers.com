import { Component, ElementRef, booleanAttribute, computed, forwardRef, inject, input, signal, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

/**
 * Custom dropdown replacing the native <select>, following the WAI-ARIA
 * "select-only combobox" pattern: focus stays on the trigger button and the
 * highlighted option is exposed with aria-activedescendant.
 *
 * Keyboard: ↓/↑/Enter/Space/Alt+↓ open; ↑/↓/Home/End/PageUp/PageDown move;
 * typing jumps to a matching option; Enter/Space/Tab choose; Escape closes.
 * Touch: 44px-tall options; opens upwards when there's no room below.
 *
 *   <forge-select label="Reason" name="reason" [options]="reasons" [(ngModel)]="form.reason" />
 */
@Component({
  selector: 'forge-select',
  standalone: true,
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SelectComponent), multi: true }],
  host: {
    '(document:pointerdown)': 'onDocumentPointer($event)',
  },
})
export class SelectComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly options = input.required<readonly string[]>();
  readonly name = input<string>();
  readonly hideLabel = input(false, { transform: booleanAttribute });

  protected readonly id = `sel-${nextId++}`;
  protected readonly value = signal<string | null>(null);
  protected readonly open = signal(false);
  protected readonly active = signal(0);
  protected readonly dropUp = signal(false);
  protected readonly disabled = signal(false);

  protected readonly selectedIndex = computed(() => this.options().indexOf(this.value() ?? ''));

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly list = viewChild<ElementRef<HTMLUListElement>>('list');
  private typeahead = '';
  private typeaheadTimer?: ReturnType<typeof setTimeout>;
  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected optionId(i: number): string {
    return `${this.id}-opt-${i}`;
  }

  protected toggle(): void {
    if (this.open()) this.close();
    else this.show();
  }

  protected choose(i: number): void {
    const v = this.options()[i];
    if (v !== undefined && v !== this.value()) {
      this.value.set(v);
      this.onChange(v);
    }
    this.close();
    this.trigger().nativeElement.focus();
  }

  protected onKeydown(e: KeyboardEvent): void {
    if (this.disabled()) return;
    const last = this.options().length - 1;
    if (!this.open()) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        this.show(e.key === 'ArrowUp' ? Math.max(0, this.selectedIndex()) : undefined);
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        // Typing on a closed select changes the value directly, like the native one.
        const i = this.match(e.key);
        if (i >= 0) this.choose(i);
      }
      return;
    }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); this.moveTo(Math.min(last, this.active() + 1)); break;
      case 'ArrowUp':
        e.preventDefault();
        if (e.altKey) this.choose(this.active());
        else this.moveTo(Math.max(0, this.active() - 1));
        break;
      case 'Home': case 'PageUp': e.preventDefault(); this.moveTo(0); break;
      case 'End': case 'PageDown': e.preventDefault(); this.moveTo(last); break;
      case 'Enter': case ' ': e.preventDefault(); this.choose(this.active()); break;
      case 'Tab': this.choose(this.active()); break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation(); // don't also close the mobile nav menu
        this.close();
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const i = this.match(e.key);
          if (i >= 0) this.moveTo(i);
        }
    }
  }

  protected onBlur(): void {
    this.onTouched();
  }

  protected onDocumentPointer(e: PointerEvent): void {
    if (this.open() && !this.host.contains(e.target as Node)) this.close();
  }

  writeValue(v: string | null): void {
    this.value.set(v);
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean): void {
    this.disabled.set(d);
    if (d) this.close();
  }

  private show(activeIndex?: number): void {
    if (this.disabled()) return;
    const rect = this.trigger().nativeElement.getBoundingClientRect();
    const listHeight = Math.min(300, this.options().length * 46 + 12);
    const below = window.innerHeight - rect.bottom;
    this.dropUp.set(below < listHeight + 8 && rect.top > below);
    this.active.set(activeIndex ?? Math.max(0, this.selectedIndex()));
    this.open.set(true);
    requestAnimationFrame(() => this.scrollActiveIntoView());
  }

  private close(): void {
    this.open.set(false);
  }

  private moveTo(i: number): void {
    this.active.set(i);
    this.scrollActiveIntoView();
  }

  private scrollActiveIntoView(): void {
    this.list()?.nativeElement.querySelector(`#${this.optionId(this.active())}`)?.scrollIntoView({ block: 'nearest' });
  }

  /** Type-to-select: accumulates keys typed within 600ms; cycles on repeated letters. */
  private match(key: string): number {
    clearTimeout(this.typeaheadTimer);
    this.typeaheadTimer = setTimeout(() => (this.typeahead = ''), 600);
    const repeat = this.typeahead.length > 0 && [...this.typeahead].every((c) => c === key.toLowerCase());
    this.typeahead += key.toLowerCase();
    const opts = this.options().map((o) => o.toLowerCase());
    const from = this.open() ? this.active() : Math.max(0, this.selectedIndex());
    const query = repeat ? key.toLowerCase() : this.typeahead;
    for (let step = repeat ? 1 : 0; step <= opts.length; step++) {
      const i = (from + step) % opts.length;
      if (opts[i].startsWith(query)) return i;
    }
    return -1;
  }
}
