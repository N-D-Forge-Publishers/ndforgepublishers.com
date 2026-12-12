import { Book } from '../models/book.model';
import { AUTHOR, SITE, absoluteUrl } from './site';

/** schema.org builders. Each node has a stable @id so pages can cross-reference them. */

const ORG_ID = absoluteUrl('#organization');
const SITE_ID = absoluteUrl('#website');
const AUTHOR_ID = absoluteUrl('about/#author');

export function organizationSchema(): object {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: SITE.url,
    logo: { '@type': 'ImageObject', url: absoluteUrl('icons/icon-512.png'), width: 512, height: 512 },
    email: SITE.email,
    description: SITE.description,
    foundingDate: String(SITE.foundingYear),
    foundingLocation: { '@type': 'Place', name: SITE.address.town },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE.address.street}, ${SITE.address.area}`,
      addressLocality: SITE.address.town,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
  };
}

export function websiteSchema(): object {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

export function authorSchema(): object {
  return {
    '@type': 'Person',
    '@id': AUTHOR_ID,
    name: AUTHOR.name,
    jobTitle: AUTHOR.role,
    description: AUTHOR.bio[0],
    url: absoluteUrl('about/#team'),
    worksFor: { '@id': ORG_ID },
  };
}

export function webPageSchema(
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  path: string,
  name: string,
  description: string
): object {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function bookListSchema(books: Book[]): object {
  return {
    '@type': 'ItemList',
    name: `${SITE.name} catalog`,
    itemListElement: books.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(bookPath(b)),
      name: b.title,
    })),
  };
}

export function bookSchema(book: Book): object {
  const url = absoluteUrl(bookPath(book));
  const price = book.price.replace(/[^0-9.]/g, '');
  return {
    '@type': 'Book',
    '@id': `${url}#book`,
    url,
    name: book.title,
    description: book.description,
    author:
      book.author === AUTHOR.name
        ? { '@type': 'Person', '@id': AUTHOR_ID, name: book.author, url: absoluteUrl('about/#team') }
        : { '@type': 'Person', name: book.author },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
    genre: book.genre,
    numberOfPages: book.pages,
    ...(book.datePublished ? { datePublished: book.datePublished } : {}),
    ...(book.isbn ? { isbn: book.isbn.replace(/-/g, '') } : {}),
    ...(book.image ? { image: absoluteUrl(`assets/covers/${book.image}-800.webp`) } : {}),
    bookFormat: book.formats.map(formatToSchema).filter(Boolean),
    ...(book.amazonUrl && price
      ? {
          offers: {
            '@type': 'Offer',
            url: book.amazonUrl,
            price,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'Amazon' },
          },
        }
      : {}),
  };
}

export function bookPath(book: Book): string {
  return `books/${book.slug}/`;
}

function formatToSchema(format: string): string | null {
  const map: Record<string, string> = {
    Kindle: 'EBook',
    'E-book': 'EBook',
    Paperback: 'Paperback',
    Hardcover: 'Hardcover',
    Audiobook: 'AudiobookFormat',
  };
  return map[format] ? `https://schema.org/${map[format]}` : null;
}
