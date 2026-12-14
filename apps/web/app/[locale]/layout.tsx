import '../styles.css';
import { Figtree, Gabarito } from 'next/font/google';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { routing } from '../../i18n/routing';
import { languageAlternates } from '../../i18n/urls';
import { SITE_URL } from '../../lib/site';

// Downloaded at build time and served from this site, so visitors never contact Google.
const text = Figtree({ subsets: ['latin'], variable: '--font-text' });
const title = Gabarito({ subsets: ['latin'], variable: '--font-title' });

const OG_LOCALES = { en: 'en_US', de: 'de_DE', it: 'it_IT', es: 'es_ES', fr: 'fr_FR' } as const;

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'meta' });
  const TITLE = t('title');
  const DESCRIPTION = t('description');

  return {
    metadataBase: new URL(SITE_URL),
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `/${locale}`, languages: languageAlternates() },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}/${locale}`,
      siteName: 'My Hero Movie',
      locale: OG_LOCALES[locale],
      type: 'website',
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${text.variable} ${title.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
