import { SITE_URL } from '../lib/site';
import { routing } from './routing';

// hreflang map for metadata and the sitemap. x-default is the bare root, which
// redirects visitors to their own language.
export const languageAlternates = (): Record<string, string> => ({
  ...Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}`])),
  'x-default': `${SITE_URL}/`,
});
