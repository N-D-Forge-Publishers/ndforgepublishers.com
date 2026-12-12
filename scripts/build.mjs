// Production build: prerenders every route to static HTML, then writes the
// files search engines and GitHub Pages need.
//   npm run build    -> dist/forge-publishers/browser
//   npm run deploy   -> same, then replaces docs/ (served by GitHub Pages)
// The public URL comes from site.config.json (siteUrl).
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { readCatalog } from './lib/catalog.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'dist/forge-publishers/browser');
const DOCS = join(ROOT, 'docs');

/** Every non-book page. Keep in sync with src/app/app.routes.ts. */
const STATIC_ROUTES = ['', 'about', 'contact', 'privacy'];

const config = JSON.parse(readFileSync(join(ROOT, 'site.config.json'), 'utf8'));
const siteUrl = config.siteUrl.endsWith('/') ? config.siteUrl : `${config.siteUrl}/`;
const { hostname, pathname: baseHref } = new URL(siteUrl);
const books = readCatalog();

// 1. Routes to prerender. '404' renders the not-found page for 404.html.
const pages = [...STATIC_ROUTES, ...books.map((b) => `books/${b.slug}`)];
writeFileSync(join(ROOT, 'routes.txt'), [...pages, '404'].map((p) => `/${p}`).join('\n') + '\n');

// 2. Angular build + prerender.
execFileSync(join(ROOT, 'node_modules/.bin/ng'), ['build', '--base-href', baseHref], {
  cwd: ROOT,
  stdio: 'inherit',
});

// 3. GitHub Pages serves 404.html (with a 404 status) for any unknown URL.
const notFoundDir = join(OUT, '404');
renameSync(join(notFoundDir, 'index.html'), join(OUT, '404.html'));
rmSync(notFoundDir, { recursive: true });

// 4. sitemap.xml — page URLs end in '/' because GitHub Pages serves <route>/index.html there.
const coverOf = new Map(books.map((b) => [`books/${b.slug}`, b.image]));
const urls = pages.map((p) => {
  const loc = siteUrl + (p ? `${p}/` : '');
  const image = coverOf.get(p);
  const imageTag = image
    ? `\n    <image:image><image:loc>${siteUrl}assets/covers/${image}-800.webp</image:loc></image:image>`
    : '';
  return `  <url>\n    <loc>${loc}</loc>${imageTag}\n  </url>`;
});
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
);

// 5. robots.txt. Crawlers only read it at the domain root, so it takes effect
//    with a custom domain; on <org>.github.io/<repo>/ submit the sitemap in
//    Search Console instead (see SEO.md).
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);

// 6. GitHub Pages extras: serve files as-is, and bind a custom domain if configured.
writeFileSync(join(OUT, '.nojekyll'), '');
if (!hostname.endsWith('.github.io')) writeFileSync(join(OUT, 'CNAME'), `${hostname}\n`);

console.log(`\nPrerendered ${pages.length} pages + 404.html for ${siteUrl}`);

if (process.argv.includes('--deploy')) {
  if (existsSync(DOCS)) rmSync(DOCS, { recursive: true });
  cpSync(OUT, DOCS, { recursive: true });
  console.log('Copied build to docs/. Commit and push to publish.');
}
