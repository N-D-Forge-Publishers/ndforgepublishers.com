import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SeoService } from '../../core/seo/seo.service';
import { breadcrumbSchema, webPageSchema } from '../../core/seo/schema';
import { MAIL_HANDOFF_MS, openMailto } from '../../core/mailto';
import { focusFirstInvalid } from '../../shared/forms/focus-first-invalid';
import { SITE } from '../../core/seo/site';
import { BusyDirective } from '../../shared/loading/busy.directive';
import { SelectComponent } from '../../shared/forms/select.component';
import { TextFieldComponent } from '../../shared/forms/text-field.component';

interface ContactForm {
  name: string;
  email: string;
  reason: string;
  message: string;
}

@Component({
  selector: 'forge-contact',
  standalone: true,
  imports: [FormsModule, BusyDirective, TextFieldComponent, SelectComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly doc = inject(DOCUMENT);
  protected readonly email = SITE.email;
  protected readonly address = SITE.address;
  protected readonly reasons = [
    'General inquiry',
    'Manuscript submission',
    'Rights & permissions',
    'Press',
    'Bookstore / distributor',
    'Other',
  ] as const;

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
  /** True while handing the message to the email app; blocks double submits. */
  protected readonly sending = signal(false);

  /**
   * Opens the visitor's email app with the message pre-filled (see core/mailto.ts).
   * To receive submissions without an email app, swap openMailto for a form
   * service (Formspree, a Vercel Function, etc.).
   */
  submit(ngForm: NgForm): void {
    if (this.sending()) return;
    if (ngForm.invalid) {
      focusFirstInvalid(this.doc, '.contact-form');
      return;
    }
    const name = this.form.name.trim();
    const email = this.form.email.trim();
    const message = this.form.message.trim();
    const subject = `${this.form.reason} — ${name}`;
    const body = `${message}\n\n—\n${name}\n${email}`;
    this.sending.set(true);
    openMailto(this.doc, subject, body);
    setTimeout(() => {
      this.sending.set(false);
      this.submitted.set(true);
    }, MAIL_HANDOFF_MS);
  }
}
