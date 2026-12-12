import {
  AfterViewInit,
  Component,
  ElementRef,
  PLATFORM_ID,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  numberAttribute,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, NgForm, ValidationErrors, Validator } from '@angular/forms';

let nextId = 0;

/** Requires a dot in the domain ("a@b" is rejected, unlike the built-in email validator). */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Text input / textarea with the site's own label, focus ring, autofill
 * colours and inline validation messages (no browser validation bubbles).
 * Works with ngModel and validates itself (required, email, maxlength).
 * Errors appear after the field is left or the parent form is submitted.
 *
 *   <forge-text-field label="Email" type="email" name="email" autocomplete="email"
 *                     required [(ngModel)]="form.email" />
 */
@Component({
  selector: 'forge-text-field',
  standalone: true,
  templateUrl: './text-field.component.html',
  styleUrl: './text-field.component.scss',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TextFieldComponent), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => TextFieldComponent), multi: true },
  ],
  host: {
    '[class.tf--dark]': 'tone() === "dark"',
    '[class.tf--invalid]': 'showError()',
  },
})
export class TextFieldComponent implements ControlValueAccessor, Validator, AfterViewInit {
  readonly label = input.required<string>();
  readonly type = input<'text' | 'email'>('text');
  readonly name = input<string>();
  readonly autocomplete = input<string>('off');
  readonly placeholder = input<string>('');
  readonly maxlength = input<number | undefined, unknown>(undefined, { transform: numberAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  /** Renders an auto-growing textarea instead of an input. */
  readonly multiline = input(false, { transform: booleanAttribute });
  readonly rows = input(5, { transform: numberAttribute });
  /** Label of the mobile keyboard's enter key. */
  readonly enterKeyHint = input<'next' | 'go' | 'send' | 'done'>('next');
  /** Keeps the label for screen readers only (e.g. the footer newsletter field). */
  readonly hideLabel = input(false, { transform: booleanAttribute });
  readonly tone = input<'light' | 'dark'>('light');

  protected readonly id = `tf-${nextId++}`;
  protected readonly value = signal('');
  protected readonly touched = signal(false);
  protected readonly disabled = signal(false);

  private readonly form = inject(NgForm, { optional: true });
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly control = viewChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('ctl');

  protected readonly error = computed(() => {
    const v = this.value().trim();
    const label = this.label().toLowerCase();
    if (this.required() && !v) return this.type() === 'email' ? 'Please enter your email address.' : `Please enter your ${label}.`;
    if (v && this.type() === 'email' && !EMAIL.test(v)) return 'Enter a valid email address, like name@example.com.';
    const max = this.maxlength();
    if (max && this.value().length > max) return `Keep this under ${max} characters.`;
    return null;
  });

  /** Counter appears once 80% of maxlength is used. */
  protected readonly counter = computed(() => {
    const max = this.maxlength();
    const len = this.value().length;
    return max && len >= max * 0.8 ? `${len} / ${max}` : null;
  });

  protected showError(): boolean {
    return !!this.error() && (this.touched() || !!this.form?.submitted);
  }

  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};

  ngAfterViewInit(): void {
    this.syncDom();
  }

  protected onInput(v: string): void {
    this.value.set(v);
    this.onChange(v);
    this.autosize();
  }

  protected onBlur(): void {
    this.touched.set(true);
    this.onTouched();
  }

  writeValue(v: string | null): void {
    this.value.set(v ?? '');
    this.syncDom();
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(d: boolean): void {
    this.disabled.set(d);
  }
  validate(_: AbstractControl): ValidationErrors | null {
    return this.error() ? { field: this.error() } : null;
  }

  /**
   * The DOM value is only written when the model changes from outside (not on
   * every keystroke), so the caret never jumps while typing.
   */
  private syncDom(): void {
    const el = this.control()?.nativeElement;
    if (!el) return;
    if (el.value !== this.value()) el.value = this.value();
    this.autosize();
  }

  /** Grow the textarea with its content (no resize handle), up to a max height. */
  private autosize(): void {
    if (!this.isBrowser || !this.multiline()) return;
    const el = this.control()?.nativeElement;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }
}
