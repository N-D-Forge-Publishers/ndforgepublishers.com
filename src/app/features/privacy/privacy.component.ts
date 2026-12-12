import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';
import { breadcrumbSchema, webPageSchema } from '../../core/seo/schema';
import { SITE } from '../../core/seo/site';

@Component({
  selector: 'forge-privacy',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss',
})
export class PrivacyComponent {
  protected readonly email = SITE.email;

  constructor() {
    const title = 'Privacy Policy | N&D Forge Publishers';
    const description =
      'How N&D Forge Publishers handles your information: no accounts, cookies or tracking — only the emails you choose to send us.';
    inject(SeoService).update({
      title,
      description,
      path: 'privacy/',
      schema: [
        webPageSchema('WebPage', 'privacy/', title, description),
        breadcrumbSchema([
          { name: 'Home', path: '' },
          { name: 'Privacy', path: 'privacy/' },
        ]),
      ],
    });
  }
}
