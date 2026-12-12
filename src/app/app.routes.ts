import { Routes } from '@angular/router';

/**
 * ADDING A NEW PAGE
 * ------------------
 * 1. Generate/create a component under src/app/features/<name>/
 * 2. Add a route below pointing at it.
 * 3. Add a link to it in shared/components/header (and footer, if it
 *    belongs there too).
 * 4. Call SeoService.update() in the component (title, description, path).
 * 5. Add the path to STATIC_ROUTES in scripts/build.mjs so it is
 *    prerendered and listed in sitemap.xml.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'privacy',
    loadComponent: () => import('./features/privacy/privacy.component').then((m) => m.PrivacyComponent),
  },
  {
    path: 'books/:slug',
    loadComponent: () =>
      import('./features/book-detail/book-detail.component').then((m) => m.BookDetailComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
