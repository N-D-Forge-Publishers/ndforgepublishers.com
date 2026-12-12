import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SITE } from '../../../core/seo/site';

@Component({
  selector: 'forge-footer',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly doc = inject(DOCUMENT);
  protected readonly year = new Date().getFullYear();
  protected readonly siteEmail = SITE.email;
  protected email = '';
  protected readonly subscribed = signal(false);

  /**
   * No backend: opens the visitor's email app with a sign-up request to
   * SITE.email. Swap for a mailing-list provider (Buttondown, Mailchimp,
   * etc.) to collect addresses automatically.
   */
  subscribe(): void {
    const email = this.email.trim();
    if (!email) return;
    const body = `Please add ${email} to the N&D Forge Publishers newsletter.`;
    this.doc.location.href =
      `mailto:${SITE.email}?subject=${encodeURIComponent('Newsletter sign-up')}&body=${encodeURIComponent(body)}`;
    this.subscribed.set(true);
    this.email = '';
  }
}
