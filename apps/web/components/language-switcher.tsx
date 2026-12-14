import { useLocale, useTranslations } from 'next-intl';
import { routing } from '../i18n/routing';

const NAMES: Record<(typeof routing.locales)[number], string> = {
  en: 'English',
  de: 'Deutsch',
  it: 'Italiano',
  es: 'Español',
  fr: 'Français',
};

// Plain links, so switching loads the page fresh with the right <html lang>.
// The middleware then remembers the choice in the NEXT_LOCALE cookie.
export const LanguageSwitcher = () => {
  const current = useLocale();
  const t = useTranslations('header');
  return (
    <details className="language">
      <summary aria-label={t('language')}>{current}</summary>
      <ul>
        {routing.locales.map((l) => (
          <li key={l}>
            <a href={`/${l}`} hrefLang={l} lang={l} aria-current={l === current ? 'true' : undefined}>
              {NAMES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
};
