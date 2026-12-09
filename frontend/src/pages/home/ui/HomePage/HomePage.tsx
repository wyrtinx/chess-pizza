import { useT } from '@/shared/i18n';

export function HomePage() {
  const t = useT();

  return (
    <>
      <title>{t('common.siteName')}</title>
      <h1 className="font-heading text-display text-primary">{t('common.siteName')}</h1>
    </>
  );
}
