import { useT } from '@/shared/i18n';

export function TermsPage() {
  const t = useT();

  return (
    <>
      <title>{t('common.pageTitle', { page: t('terms.title') })}</title>
      <h1 className="font-heading text-h1 text-primary">{t('terms.title')}</h1>
    </>
  );
}
