import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'de', 'it', 'es', 'fr'],
  defaultLocale: 'en',
  // Every language has its own prefix, /en included.
  localePrefix: 'always',
  // hreflang links come from the page metadata and sitemap, which use SITE_URL.
  // The middleware version would be built from the request's Host header.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
