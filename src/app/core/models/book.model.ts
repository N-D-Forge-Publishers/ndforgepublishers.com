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
  price: string;
  /** One or two sentences, shown on the catalog card. */
  synopsis: string;
  /** Longer copy, shown only on the book's own page. */
  description: string;
  isbn: string;
  pages: number;
  formats: string[];
  /** Set true to feature it in the Home page's top row. */
  featured?: boolean;
  /** Cover filename in src/assets (e.g. 'angular.png'). Omit to use the generated cover. */
  image?: string;
  /** Amazon product page, shown as a "Buy on Amazon" button on the book's page. */
  amazonUrl?: string;
}
