import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'forge-not-found',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  constructor() {
    inject(SeoService).update({
      title: 'Page not found | N&D Forge Publishers',
      description: "The page you're looking for doesn't exist, or may have moved.",
      path: '',
      noindex: true,
    });
  }
}
