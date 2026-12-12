// Production build: prerenders every route to static HTML, then writes the
// files search engines need.
//   npm run build    -> dist/forge-publishers/browser (what Vercel serves, see vercel.json)
//   npm run deploy   -> same, then replaces docs/ (only for GitHub Pages hosting)
// The public URL is resolved by scripts/lib/site.mjs.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { readCatalog } from './lib/catalog.mjs';
import { writeSiteConfig } from './lib/site.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'dist/forge-publishers/browser');
const DOCS = join(ROOT, 'docs');

/** Every non-book page. Keep in sync with src/app/app.routes.ts. */
const STATIC_ROUTES = ['', 'about', 'contact', 'privacy'];

const { siteUrl, hostname, baseHref } = writeSiteConfig();
const books = readCatalog();

// 1. Routes to prerender. '404' renders the not-found page for 404.html.
const pages = [...STATIC_ROUTES, ...books.map((b) => `books/${b.slug}`)];
writeFileSync(join(ROOT, 'routes.txt'), [...pages, '404'].map((p) => `/${p}`).join('\n') + '\n');

// 2. Angular build + prerender.
execFileSync(join(ROOT, 'node_modules/.bin/ng'), ['build', '--base-href', baseHref], {
  cwd: ROOT,
  stdio: 'inherit',
});

// 3. Vercel and GitHub Pages serve 404.html (with a 404 status) for any unknown URL.
const notFoundDir = join(OUT, '404');
renameSync(join(notFoundDir, 'index.html'), join(OUT, '404.html'));
rmSync(notFoundDir, { recursive: true });

// 4. sitemap.xml — page URLs end in '/' to match the canonical tags (trailingSlash in vercel.json).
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

// 5. robots.txt (crawlers only read it at a domain root, which is where Vercel serves it).
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);

// 6. GitHub Pages extras (ignored by Vercel): serve files as-is; bind a custom domain.
writeFileSync(join(OUT, '.nojekyll'), '');
if (!/\.(github\.io|vercel\.app)$|^localhost$/.test(hostname)) writeFileSync(join(OUT, 'CNAME'), `${hostname}\n`);

console.log(`\nPrerendered ${pages.length} pages + 404.html for ${siteUrl}`);

if (process.argv.includes('--deploy')) {
  if (existsSync(DOCS)) rmSync(DOCS, { recursive: true });
  cpSync(OUT, DOCS, { recursive: true });
  console.log('Copied build to docs/. Commit and push to publish.');
}
