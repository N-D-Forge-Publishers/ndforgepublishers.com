// Resolves the public site URL once for the build scripts and the app.
// Priority: SITE_URL env var > siteUrl in site.config.json > Vercel's
// production domain (VERCEL_PROJECT_PRODUCTION_URL, set automatically on
// Vercel builds) > http://localhost:4200/ for local development.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const CONFIG = fileURLToPath(new URL('../../site.config.json', import.meta.url));
const GENERATED = fileURLToPath(new URL('../../src/app/core/seo/site.generated.json', import.meta.url));

export function resolveSite() {
  const config = JSON.parse(readFileSync(CONFIG, 'utf8'));
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  let siteUrl = process.env.SITE_URL || config.siteUrl || (vercel ? `https://${vercel}` : 'http://localhost:4200/');
  if (!siteUrl.endsWith('/')) siteUrl += '/';
  const { hostname, pathname } = new URL(siteUrl);
  return { siteUrl, hostname, baseHref: pathname, googleSiteVerification: config.googleSiteVerification ?? '' };
}

/** Writes the resolved values for the Angular app (imported by core/seo/site.ts). */
export function writeSiteConfig() {
  const site = resolveSite();
  writeFileSync(
    GENERATED,
    JSON.stringify({ siteUrl: site.siteUrl, googleSiteVerification: site.googleSiteVerification }, null, 2) + '\n'
  );
  return site;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(`Site URL: ${writeSiteConfig().siteUrl}`);
}
