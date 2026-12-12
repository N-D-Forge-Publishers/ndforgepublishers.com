import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeoService } from '../../core/seo/seo.service';
import { breadcrumbSchema, webPageSchema } from '../../core/seo/schema';
import { SITE } from '../../core/seo/site';

interface ContactForm {
  name: string;
  email: string;
  reason: string;
  message: string;
}

@Component({
  selector: 'forge-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly doc = inject(DOCUMENT);
  protected readonly email = SITE.email;

  constructor() {
    const title = 'Contact, Submissions & Rights | N&D Forge Publishers';
    const description =
      'Contact N&D Forge Publishers about general questions, manuscript submissions, translation, film and reprint rights, or press enquiries.';
    inject(SeoService).update({
      title,
      description,
      path: 'contact/',
      schema: [
        webPageSchema('ContactPage', 'contact/', title, description),
        breadcrumbSchema([
          { name: 'Home', path: '' },
          { name: 'Contact', path: 'contact/' },
        ]),
      ],
    });
  }

  protected readonly form: ContactForm = {
    name: '',
    email: '',
    reason: 'General inquiry',
    message: '',
  };

  protected readonly submitted = signal(false);

  /**
   * The site is static (no backend), so this opens the visitor's email app
   * with the message pre-filled and addressed to SITE.email. To receive
   * submissions without an email app, swap this for a form service
   * (Formspree, Netlify Forms, a Cloud Function, etc.).
   */
  submit(): void {
    const { name, email, reason, message } = this.form;
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = `${reason} — ${name}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    this.doc.location.href =
      `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.submitted.set(true);
  }
}
