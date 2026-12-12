import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { organizationSchema, websiteSchema } from './schema';
import { SITE, absoluteUrl } from './site';

export interface PageSeo {
  /** Full <title>; keep under ~60 characters where possible. */
  title: string;
  /** Meta description; trimmed to 160 characters. */
  description: string;
  /** Canonical path relative to the site root: '' for home, 'about/', 'books/<slug>/'. */
  path: string;
  /** Share image path relative to the site root (defaults to the site card). */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'book';
  /** Keeps the page out of search results (used by the 404 page only). */
  noindex?: boolean;
  /** Page-specific schema.org nodes; Organization and WebSite are always included. */
  schema?: object[];
}

/**
 * Sets every per-page head tag: title, description, canonical, robots,
 * Open Graph, Twitter card and JSON-LD. Pages call update() on render; because
 * routes are prerendered, these tags are in the static HTML that crawlers and
 * social-media scrapers read without running JavaScript.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update(page: PageSeo): void {
    const url = absoluteUrl(page.path);
    const description = truncate(page.description, 160);
    const image = absoluteUrl(page.image ?? SITE.ogImage);
    const imageAlt = page.imageAlt ?? `${SITE.name} — Stories, forged to last.`;

    this.title.setTitle(page.title);
    // A noindex page shouldn't nominate a canonical; it would contradict the noindex.
    if (page.noindex) this.doc.head.querySelector('link[rel="canonical"]')?.remove();
    else this.setLink('canonical', url);

    const tags: Array<[attr: 'name' | 'property', key: string, content: string]> = [
      ['name', 'description', description],
      ['name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:site_name', SITE.name],
      ['property', 'og:locale', SITE.locale],
      ['property', 'og:type', page.type ?? 'website'],
      ['property', 'og:title', page.title],
      ['property', 'og:description', description],
      ['property', 'og:url', url],
      ['property', 'og:image', image],
      ['property', 'og:image:secure_url', image],
      ['property', 'og:image:type', 'image/jpeg'],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', imageAlt],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', page.title],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', image],
      ['name', 'twitter:image:alt', imageAlt],
    ];
    if (SITE.googleSiteVerification) {
      tags.push(['name', 'google-site-verification', SITE.googleSiteVerification]);
    }
    for (const [attr, key, content] of tags) {
      this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
    }

    this.setJsonLd([organizationSchema(), websiteSchema(), ...(page.schema ?? [])]);
  }

  private setLink(rel: string, href: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', rel);
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(schema: object[]): void {
    const id = 'seo-jsonld';
    let script = this.doc.getElementById(id);
    if (!schema.length) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.setAttribute('type', 'application/ld+json');
      this.doc.head.appendChild(script);
    }
    // Escape '<' so text like "</script>" inside data can't end the tag.
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(
      /</g,
      '\\u003c'
    );
  }
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}
