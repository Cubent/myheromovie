import { useLocale, useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('notFound');
  const locale = useLocale();
  return (
    <main className="not-found">
      <h1>{t('title')}</h1>
      <a href={`/${locale}`}>
        {t('back')}
      </a>
    </main>
  );
}
