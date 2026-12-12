import config from '../../../../site.config.json';

/**
 * Public site identity. The deployed URL lives in /site.config.json so the
 * build scripts (base href, sitemap, robots.txt, CNAME) read the same value.
 */
export const SITE = {
  name: 'N&D Forge Publishers',
  /** Absolute URL with trailing slash, e.g. https://example.com/ or https://org.github.io/repo/ */
  url: config.siteUrl.endsWith('/') ? config.siteUrl : `${config.siteUrl}/`,
  googleSiteVerification: config.googleSiteVerification,
  email: 'kurtwanger40@gmail.com',
  locale: 'en_US',
  description:
    'N&D Forge Publishers is an independent press publishing in-depth, practical books on JavaScript, Angular, React and the mathematics of machine learning.',
  /** Default social share card (public/og/site.jpg), 1200x630. */
  ogImage: 'og/site.jpg',
};

/**
 * Turns a site-relative path ('' for home, 'about/', 'og/site.jpg') into an
 * absolute URL. Page paths end in '/' because that is the URL GitHub Pages
 * serves a prerendered `<route>/index.html` at (it 301s the slashless form).
 */
export function absoluteUrl(path: string): string {
  return SITE.url + path.replace(/^\//, '');
}
