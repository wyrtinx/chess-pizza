import { useMeta } from '@/entities/meta';
import { useLocale, useT } from '@/shared/i18n';
import { formatPrice, usePageTitle } from '@/shared/lib';
import { Alert, Link, Skeleton } from '@/shared/ui';

import { TermsClause } from '../TermsClause/TermsClause';

export function TermsPage() {
  const t = useT();
  usePageTitle(t('common.pageTitle', { page: t('terms.title') }));
  const { locale } = useLocale();
  const meta = useMeta();

  return (
    <article className="mx-auto flex w-full max-w-article flex-col gap-24">
      <Link
        href="/"
        label={t('terms.backHome')}
        size="sm"
        className="self-start"
      />
      <header className="flex flex-col gap-8">
        <h1 className="font-heading text-h1 text-primary">{t('terms.title')}</h1>
        <p className="text-label-meta text-muted">{t('terms.updated')}</p>
      </header>
      <TermsClause
        title={t('terms.general.title')}
        text={t('terms.general.text')}
      />
      <TermsClause
        title={t('terms.order.title')}
        text={t('terms.order.text')}
      />
      <TermsClause
        title={t('terms.delivery.title')}
        text={
          meta.isSuccess ?
            t('terms.delivery.text', {
              opens: meta.data.workingHours.opensAt,
              closes: meta.data.workingHours.closesAt,
              freeFrom: formatPrice(meta.data.delivery.freeFrom, locale),
              fee: formatPrice(meta.data.delivery.fee, locale),
              pickupDiscount: meta.data.pickup.discountPercent,
              eta: meta.data.delivery.etaMinutes,
            })
          : undefined
        }
      >
        {meta.isPending && (
          <div className="flex flex-col gap-8">
            <Skeleton shape="text" />
            <Skeleton
              shape="text"
              width="60%"
            />
          </div>
        )}
        {meta.isError && (
          <Alert
            tone="danger"
            text={t('common.loadFailed')}
            action={{ label: t('common.retry'), onClick: () => void meta.refetch() }}
          />
        )}
      </TermsClause>
      <TermsClause
        title={t('terms.returns.title')}
        text={t('terms.returns.text')}
      />
      <TermsClause
        title={t('terms.privacy.title')}
        text={t('terms.privacy.text')}
      />
    </article>
  );
}
