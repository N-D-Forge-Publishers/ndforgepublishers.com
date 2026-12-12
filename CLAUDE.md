# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm start          # ng serve, development config, http://localhost:4200 (no prerender)
npm run build      # scripts/build.mjs: prerendered production build -> dist/forge-publishers/browser (Vercel output)
npm run deploy     # build, then replace docs/ (only for GitHub Pages hosting; production is Vercel)
npm run images     # scripts/build-images.mjs: regenerate covers, icons, OG cards (macOS: Chrome + cwebp + sips)
npm run watch      # development build in watch mode
```

There is no test runner, linter, or formatter configured (`tsconfig.spec.json` exists but no Karma/Jest setup or `test` script). Use `npm run build` as the type check and prerender smoke test — the compiler runs with `strict` and `strictTemplates`, so template errors fail the build. The production config enforces budgets (component styles warn at 4kb, error at 8kb).

## Architecture

Angular 18 static marketing site for N&D Forge Publishers. All components are standalone and use the `forge` selector prefix (`forge-root`, `forge-book-detail`, …). Signals (`signal`, `computed`, `input()`) are used instead of RxJS for state.

- **Routing** (`src/app/app.routes.ts`): every page is lazy-loaded with `loadComponent`. `app.config.ts` enables `withComponentInputBinding()`, so route params arrive as signal inputs (e.g. `BookDetailComponent.slug = input<string>()` for `/books/:slug`) rather than via `ActivatedRoute`. Routes have no `title`; each page component calls `SeoService.update()` instead (see SEO below).
- **Data is static, single-sourced**: the catalog lives in `src/app/core/data/books.data.ts` (`BOOKS` array) and is read only through `BooksService` (`core/services/books.service.ts`), which wraps it in a signal. If the catalog moves to an API, only the service should change. A new book with a unique `slug` automatically appears in the home catalog grid, in "Featured Titles" if `featured: true`, and at `/books/<slug>`.
- **Genres span three files that must stay in sync**: the `Genre` union in `core/models/book.model.ts`, the `GENRE_META` record in `core/data/genres.data.ts` (typed `Record<Genre, …>`, so a missing entry is a compile error), and a `--color-genre-*` CSS custom property in `:root` of `src/styles.scss`. Components look up `GENRE_META[genre].cssVar` to color-code tags.
- **Theming**: all colors and fonts are CSS custom properties defined once in `:root` in `src/styles.scss`; component SCSS should reference these tokens rather than hard-coded values. Fonts (Fraunces, Source Serif 4, Inter) load from Google Fonts in `src/index.html`.
- **Forms have no backend**: the contact form (`features/contact`) and newsletter signup (`shared/components/footer`) call `openMailto()` (`core/mailto.ts`).
- **No native form controls**: use `shared/forms/` instead of bare `<input>`/`<select>`/`<textarea>`. `<forge-text-field>` (ControlValueAccessor + Validator: required, email with a TLD, maxlength; inline errors shown after blur or form submit; `multiline` auto-grows; `tone="dark"` for the footer) and `<forge-select>` (WAI-ARIA select-only combobox: keyboard, typeahead, 44px options, opens upward near the bottom). Forms keep Angular's default `novalidate`; on `(ngSubmit)` with an invalid `NgForm`, call `focusFirstInvalid()`. Controls use 16px text so iOS Safari doesn't zoom on focus.
- **Touch**: hover styles live inside `@media (hover: hover)` so they don't stick after a tap; tap targets are ≥44px.
- **Covers and buy links**: a book's optional `image` is a basename. The source is `design/covers/<image>.(png|jpg)` (not shipped); `npm run images` writes `src/assets/covers/<image>-400.webp`/`-800.webp` and `public/og/<slug>.jpg`. Templates reference them with relative `assets/...` paths so they resolve under the base href. Books without `image` fall back to the generated initials cover. Optional `amazonUrl` adds "Buy on Amazon"; `isbn` is print-only and Kindle-only books use `asin`.
- **Static files**: `public/` is copied to the build root (favicons, icons, `site.webmanifest`, `og/` share cards); `src/assets/` is copied to `assets/`.

## Prerendering and SEO

- The production config prerenders (`server: src/main.server.ts`, `prerender.routesFile: routes.txt`). `scripts/build.mjs` writes `routes.txt` from `STATIC_ROUTES` plus every book slug (parsed from `books.data.ts` by `scripts/lib/catalog.mjs`), then post-processes: `404/index.html` → `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`, and `CNAME` when `siteUrl` isn't on github.io. A new static page must be added to `STATIC_ROUTES`.
- `main.server.ts` must pass the `BootstrapContext` through to `bootstrapApplication`. This Angular 18.2.14 build carries a backported SSR fix, and without it prerendering fails with `document is not defined`.
- Code runs during prerender, so use `inject(DOCUMENT)` rather than `window`/`document` globals. `provideClientHydration()` reuses the prerendered DOM.
- `src/app/core/seo/`: `site.ts` (`SITE`, `AUTHOR`, `absoluteUrl`; reads the gitignored `site.generated.json` written by `scripts/lib/site.mjs` on `prestart`/build from `SITE_URL` → `site.config.json` `siteUrl` → Vercel's `VERCEL_PROJECT_PRODUCTION_URL` → localhost), `seo.service.ts` (title, description, canonical, robots, Open Graph/Twitter and a JSON-LD `@graph` that always includes Organization and WebSite), `schema.ts` (schema.org builders). Canonical paths end in `/` to match `<route>/index.html` and `"trailingSlash": true` in `vercel.json`. `BookDetailComponent` updates SEO in an `effect()` because the router reuses it between book pages.

## Loading states

- `core/loading/route-loading.service.ts`: on client navigation, after 150ms without the lazy chunk, `AppComponent` swaps the page for `<forge-page-skeleton [kind]>` (home/book/contact/page; shown ≥300ms); a `NavigationError` (offline, or stale chunks after a redeploy) shows `<forge-route-error>`, whose retry does a full reload. The first (hydrating) navigation is ignored. New page types should get a matching skeleton in `shared/loading/page-skeleton.component.html` and a mapping in `skeletonFor()`.
- `shared/loading/`: `SkeletonComponent` (text/circle/rect/button primitives), `SkeletonCardComponent` (matches `BookCardComponent`), `BusyDirective` (`[forgeBusy]` + `busyLabel` on `.btn` buttons; disables, aria-busy, spinner; keep the label no longer than the button text, or `busyLabel=""` for spinner only), `CoverImageDirective` (`forgeCoverImage` on cover `<img>`; `.is-loaded` hides the shimmer, `(coverError)` triggers the initials fallback).
- Shared tokens and keyframes (`--skeleton-*`, `.skeleton`, `.spinner`, `.btn.is-busy`, `.sr-only`) are in `src/styles.scss`. The global reduced-motion rule disables their animation.
- Router anchor scrolling ignores CSS `scroll-margin`; the sticky-header offset is set with `ViewportScroller.setOffset` in `AppComponent`.

## Deployment

Production is Vercel: `vercel.json` sets `npm ci`, `npm run build`, output `dist/forge-publishers/browser`, `trailingSlash: true`, security headers and immutable caching for hashed JS/CSS; `package.json` `engines` pins Node 22 (Angular 18 doesn't support Node 23+). The base href comes from the site URL's path (`/` on Vercel). `docs/` is a leftover GitHub Pages copy and isn't used by Vercel. `SEO.md` has the account-side setup steps.
