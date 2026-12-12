import config from './site.generated.json';

/**
 * Public site identity. site.generated.json is written by
 * scripts/lib/site.mjs before every build/serve, from SITE_URL, then
 * /site.config.json, then Vercel's production domain. See SEO.md.
 */
export const SITE = {
  name: 'N&D Forge Publishers',
  /** Absolute URL with trailing slash, e.g. https://example.com/ or https://org.github.io/repo/ */
  url: config.siteUrl.endsWith('/') ? config.siteUrl : `${config.siteUrl}/`,
  googleSiteVerification: config.googleSiteVerification,
  email: 'kurtwanger40@gmail.com',
  locale: 'en_US',
  foundingYear: 2021,
  /** Shown in the footer and on the Contact page, and in Organization structured data. */
  address: {
    street: '11 FG Onyiuke Street',
    area: 'Abba',
    town: 'Nimo',
    region: 'Anambra',
    country: 'NG',
  },
  description:
    'N&D Forge Publishers is an independent press publishing in-depth, practical books on JavaScript, Angular, React and the mathematics of machine learning.',
  /** Default social share card (public/og/site.jpg), 1200x630. */
  ogImage: 'og/site.jpg',
};

/** The author shown on the About page and in Book/Person structured data. */
export const AUTHOR = {
  name: 'Nnamdi Chidume',
  role: 'Author & Publisher',
  bio: [
    'Nnamdi Chidume is the author behind every title on the N&D Forge list: in-depth, practical books on JavaScript, Angular, React and the mathematics of neural networks.',
    'Each book is written from first principles — how the engine actually works, not just which API to call — with worked examples you can run and check yourself, for self-taught developers, students and experienced engineers alike.',
  ],
};

/**
 * Turns a site-relative path ('' for home, 'about/', 'og/site.jpg') into an
 * absolute URL. Page paths end in '/' because each route is prerendered to
 * `<route>/index.html`, and the host redirects the slashless form there
 * (vercel.json "trailingSlash": true).
 */
export function absoluteUrl(path: string): string {
  return SITE.url + path.replace(/^\//, '');
}
