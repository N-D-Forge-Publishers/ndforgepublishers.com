import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BooksService } from '../../core/services/books.service';
import { GENRE_META } from '../../core/data/genres.data';
import { SeoService } from '../../core/seo/seo.service';
import { bookPath, bookSchema, breadcrumbSchema, webPageSchema } from '../../core/seo/schema';
import { BookCardComponent } from '../../shared/components/book-card/book-card.component';
import { CoverImageDirective } from '../../shared/loading/cover-image.directive';

@Component({
  selector: 'forge-book-detail',
  standalone: true,
  imports: [RouterLink, BookCardComponent, CoverImageDirective],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.scss',
})
export class BookDetailComponent {
  /** Bound automatically from the :slug route param (withComponentInputBinding). */
  readonly slug = input<string>();

  private readonly booksService = inject(BooksService);
  private readonly seo = inject(SeoService);

  protected readonly book = computed(() => this.booksService.getBySlug(this.slug() ?? ''));

  /** Slug whose cover failed to load (keyed by slug: this component is reused across books). */
  protected readonly failedCover = signal<string | null>(null);

  /**
   * Title without its subtitle ("Understanding Angular"), unless another book
   * shares that main title — then keep the volume ("Understanding JavaScript: Volume 1").
   */
  protected readonly shortTitle = computed(() => {
    const b = this.book();
    if (!b) return '';
    const main = b.title.split(':')[0];
    const shared = this.booksService.getAll()().filter((o) => o.title.split(':')[0] === main).length > 1;
    return shared ? b.title.split(' (')[0] : main;
  });

  /** Up to three other titles, for internal linking between book pages. */
  protected readonly moreBooks = computed(() => {
    const current = this.book();
    return this.booksService.getAll()().filter((b) => b.slug !== current?.slug).slice(0, 3);
  });

  protected readonly genreVar = computed(() => {
    const b = this.book();
    return b ? GENRE_META[b.genre].cssVar : '--color-genre-literary';
  });

  protected readonly initials = computed(() => {
    const b = this.book();
    if (!b) return '';
    return b.title
      .split(' ')
      .filter((w) => w.length > 2 || w === w.toUpperCase())
      .slice(0, 3)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  });

  constructor() {
    // An effect (not ngOnInit) because the router reuses this component when
    // navigating between two book pages; only the slug input changes.
    effect(() => {
      const b = this.book();
      if (!b) {
        this.seo.update({
          title: 'Book not found | N&D Forge Publishers',
          description: "We couldn't find that title. It may have been renamed or removed from the catalog.",
          path: '',
          noindex: true,
        });
        return;
      }
      const path = bookPath(b);
      const shortTitle = this.shortTitle();
      const base = `${shortTitle} by ${b.author}`;
      // Google shows ~60 characters; drop the site suffix rather than truncate the book name.
      const title = base.length <= 40 ? `${base} | N&D Forge Publishers` : base.length <= 58 ? `${base} | N&D Forge` : base;
      this.seo.update({
        title,
        description: b.synopsis,
        path,
        type: 'book',
        image: b.image ? `og/${b.slug}.jpg` : undefined,
        imageAlt: `${b.title} by ${b.author}`,
        schema: [
          webPageSchema('WebPage', path, title, b.synopsis),
          bookSchema(b),
          breadcrumbSchema([
            { name: 'Home', path: '' },
            { name: shortTitle, path },
          ]),
        ],
      });
    });
  }
}
