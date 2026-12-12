import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { MAIL_HANDOFF_MS, openMailto } from '../../../core/mailto';
import { SITE } from '../../../core/seo/site';
import { BusyDirective } from '../../loading/busy.directive';
import { focusFirstInvalid } from '../../forms/focus-first-invalid';
import { TextFieldComponent } from '../../forms/text-field.component';

@Component({
  selector: 'forge-footer',
  standalone: true,
  imports: [RouterLink, FormsModule, BusyDirective, TextFieldComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly doc = inject(DOCUMENT);
  protected readonly year = new Date().getFullYear();
  protected readonly siteEmail = SITE.email;
  protected readonly address = SITE.address;
  protected email = '';
  protected readonly subscribed = signal(false);
  protected readonly sending = signal(false);

  /**
   * Opens the visitor's email app with a sign-up request (see core/mailto.ts).
   * Swap for a mailing-list provider (Buttondown, Mailchimp, etc.) to collect
   * addresses automatically.
   */
  subscribe(ngForm: NgForm): void {
    if (this.sending()) return;
    if (ngForm.invalid) {
      focusFirstInvalid(this.doc, '.newsletter-form');
      return;
    }
    const email = this.email.trim();
    const body = `Please add ${email} to the N&D Forge Publishers newsletter.`;
    this.sending.set(true);
    openMailto(this.doc, 'Newsletter sign-up', body);
    setTimeout(() => {
      this.sending.set(false);
      this.subscribed.set(true);
      this.email = '';
    }, MAIL_HANDOFF_MS);
  }
}
