import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MAIL_HANDOFF_MS, openMailto } from '../../../core/mailto';
import { SITE } from '../../../core/seo/site';
import { BusyDirective } from '../../loading/busy.directive';

@Component({
  selector: 'forge-footer',
  standalone: true,
  imports: [RouterLink, FormsModule, BusyDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly doc = inject(DOCUMENT);
  protected readonly year = new Date().getFullYear();
  protected readonly siteEmail = SITE.email;
  protected email = '';
  protected readonly subscribed = signal(false);
  protected readonly sending = signal(false);

  /**
   * Opens the visitor's email app with a sign-up request (see core/mailto.ts).
   * Swap for a mailing-list provider (Buttondown, Mailchimp, etc.) to collect
   * addresses automatically.
   */
  subscribe(): void {
    const email = this.email.trim();
    if (!email || this.sending()) return;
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
