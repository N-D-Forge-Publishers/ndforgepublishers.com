import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BooksService } from '../../core/services/books.service';
import { BookCardComponent } from '../../shared/components/book-card/book-card.component';
import { GENRE_META } from '../../core/data/genres.data';
import { SeoService } from '../../core/seo/seo.service';
import { bookListSchema, webPageSchema } from '../../core/seo/schema';
import { SITE } from '../../core/seo/site';

@Component({
  selector: 'forge-home',
  standalone: true,
  imports: [RouterLink, BookCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly booksService = inject(BooksService);

  protected readonly books = this.booksService.getAll();
  protected readonly featured = this.booksService.getFeatured();
  protected readonly genreEntries = Object.entries(GENRE_META);
  protected readonly foundingYear = SITE.foundingYear;

  constructor() {
    const title = 'N&D Forge Publishers | Books on JavaScript, Angular, React & AI';
    inject(SeoService).update({
      title,
      description: SITE.description,
      path: '',
      schema: [webPageSchema('WebPage', '', title, SITE.description), bookListSchema(this.books())],
    });
  }
}
