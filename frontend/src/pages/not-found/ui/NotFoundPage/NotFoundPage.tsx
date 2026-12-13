import { ArrowRightIcon } from '@/shared/assets/icons';
import { useT } from '@/shared/i18n';
import { Button, EmptyState } from '@/shared/ui';

export function NotFoundPage() {
  const t = useT();

  return (
    <>
      <title>{t('common.pageTitle', { page: t('notFound.title') })}</title>
      <EmptyState
        size="lg"
        headingLevel="h1"
        title={t('notFound.heading')}
        description={t('notFound.description')}
        action={
          <Button
            href="/menu"
            label={t('notFound.toMenu')}
            iconRight={ArrowRightIcon}
          />
        }
        secondaryAction={
          <Button
            href="/"
            variant="outline"
            label={t('notFound.backHome')}
          />
        }
        className="m-auto"
      />
    </>
  );
}
