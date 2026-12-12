# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm start          # ng serve, development config, http://localhost:4200
npm run build      # production build -> dist/forge-publishers/browser
npm run watch      # development build in watch mode
```

There is no test runner, linter, or formatter configured (`tsconfig.spec.json` exists but no Karma/Jest setup or `test` script). Use `npm run build` as the type check — the compiler runs with `strict` and `strictTemplates`, so template errors fail the build. The production config enforces budgets (component styles warn at 4kb, error at 8kb).

## Architecture

Angular 18 static marketing site for N&D Forge Publishers. All components are standalone and use the `forge` selector prefix (`forge-root`, `forge-book-detail`, …). Signals (`signal`, `computed`, `input()`) are used instead of RxJS for state.

- **Routing** (`src/app/app.routes.ts`): every page is lazy-loaded with `loadComponent`. `app.config.ts` enables `withComponentInputBinding()`, so route params arrive as signal inputs (e.g. `BookDetailComponent.slug = input<string>()` for `/books/:slug`) rather than via `ActivatedRoute`. Static page titles are set in the route `title`; book-detail sets its own via `Title` service.
- **Data is static, single-sourced**: the catalog lives in `src/app/core/data/books.data.ts` (`BOOKS` array) and is read only through `BooksService` (`core/services/books.service.ts`), which wraps it in a signal. If the catalog moves to an API, only the service should change. A new book with a unique `slug` automatically appears in the home catalog grid, in "Featured Titles" if `featured: true`, and at `/books/<slug>`.
- **Genres span three files that must stay in sync**: the `Genre` union in `core/models/book.model.ts`, the `GENRE_META` record in `core/data/genres.data.ts` (typed `Record<Genre, …>`, so a missing entry is a compile error), and a `--color-genre-*` CSS custom property in `:root` of `src/styles.scss`. Components look up `GENRE_META[genre].cssVar` to color-code tags.
- **Theming**: all colors and fonts are CSS custom properties defined once in `:root` in `src/styles.scss`; component SCSS should reference these tokens rather than hard-coded values. Fonts (Fraunces, Source Serif 4, Inter) load from Google Fonts in `src/index.html`.
- **Forms have no backend**: the contact form (`features/contact`) and newsletter signup (`shared/components/footer`) only confirm in the UI; each has a comment marking where to plug in a real submission endpoint.
- **Covers and buy links**: a book's optional `image` is a filename in `src/assets/` (copied to `assets/` in the build), referenced with a relative `'assets/' + image` path so it works under the GitHub Pages base href. Books without `image` fall back to the generated initials cover. An optional `amazonUrl` adds a "Buy on Amazon" button on the book's page.

## Deployment

`docs/` holds a committed copy of the production build (served via GitHub Pages). `src/index.html` uses `<base href="/">` for local dev, while `docs/index.html` uses `<base href="/ndforgepublishers.com/">` — when refreshing `docs/` from a new build, keep the Pages base href (the commented-out lines in `src/index.html` show the deployed values).
