export type Genre =
  | 'Literary Fiction'
  | 'Historical Fiction'
  | 'Non Fiction'
  | 'Poetry'
  | 'Memoir'
  | 'Thriller'
  | 'Essays';

export interface Book {
  /** Used in the URL — /books/<slug> — keep it lowercase, hyphenated, unique. */
  slug: string;
  title: string;
  author: string;
  genre: Genre;
  year: number;
  /** ISO date (YYYY-MM-DD); used in structured data for search engines. */
  datePublished?: string;
  /** Display price, e.g. '$10.00' (USD). */
  price: string;
  /** One or two sentences, shown on the catalog card. */
  synopsis: string;
  /** Longer copy, shown only on the book's own page. */
  description: string;
  /** Print ISBN-13. Kindle-only editions have none — use `asin` instead. */
  isbn?: string;
  /** Amazon ASIN, shown when the book has no ISBN. */
  asin?: string;
  pages: number;
  formats: string[];
  /** Set true to feature it in the Home page's top row. */
  featured?: boolean;
  /**
   * Cover name: the source lives in design/covers/<image>.(png|jpg) and
   * `npm run images` writes src/assets/covers/<image>-400.webp / -800.webp
   * plus the social share card. Omit to use the generated initials cover.
   */
  image?: string;
  /** Amazon product page, shown as a "Buy on Amazon" button on the book's page. */
  amazonUrl?: string;
}
