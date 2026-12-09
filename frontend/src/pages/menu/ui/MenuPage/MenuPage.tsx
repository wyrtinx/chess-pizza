import { useT } from '@/shared/i18n';

export function MenuPage() {
  const t = useT();

  return (
    <>
      <title>{t('common.pageTitle', { page: t('menu.title') })}</title>
      <h1 className="font-heading text-h1 text-primary">{t('menu.title')}</h1>
    </>
  );
}
