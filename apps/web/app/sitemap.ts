import type { MetadataRoute } from 'next';
import { routing } from '../i18n/routing';
import { languageAlternates } from '../i18n/urls';
import { SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));
}
