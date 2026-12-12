import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BooksService } from '../../core/services/books.service';
import { SeoService } from '../../core/seo/seo.service';
import { authorSchema, breadcrumbSchema, webPageSchema } from '../../core/seo/schema';
import { AUTHOR } from '../../core/seo/site';

interface Milestone {
  year: string;
  text: string;
}

@Component({
  selector: 'forge-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly author = AUTHOR;
  protected readonly books = inject(BooksService).getAll();

  constructor() {
    const title = 'About Us | N&D Forge Publishers, an Independent Press';
    const description =
      'N&D Forge Publishers is an editor-owned independent press: we publish fewer books, more carefully, and stay involved long after publication. Meet the author, Nnamdi Chidume.';
    inject(SeoService).update({
      title,
      description,
      path: 'about/',
      schema: [
        webPageSchema('AboutPage', 'about/', title, description),
        authorSchema(),
        breadcrumbSchema([
          { name: 'Home', path: '' },
          { name: 'About', path: 'about/' },
        ]),
      ],
    });
  }

  /** A real chronological sequence, so a numbered/dated list is appropriate here. */
  protected readonly milestones: Milestone[] = [
    { year: '2021', text: 'N&D Forge Publishers founded in Nimo.' },
    { year: 'Jul 2026', text: 'First title published: Array Methods in JavaScript.' },
    { year: 'Aug 2026', text: 'Understanding React and Understanding Angular published.' },
    { year: 'Nov 2026', text: 'Mathematics of Neural Network Back-propagation published.' },
    { year: 'Dec 2026', text: 'Understanding JavaScript released on Kindle and in two print volumes.' },
  ];
}
