import { Link } from 'react-router';

import { useT } from '@/shared/i18n';

export function NotFoundPage() {
  const t = useT();

  return (
    <>
      <title>{t('common.pageTitle', { page: t('notFound.title') })}</title>
      <h1 className="font-heading text-h1 text-primary">{t('notFound.title')}</h1>
      <Link
        to="/"
        className="mt-16 inline-block text-label-l text-link underline hover:text-link-hover"
      >
        {t('notFound.backHome')}
      </Link>
    </>
  );
}
