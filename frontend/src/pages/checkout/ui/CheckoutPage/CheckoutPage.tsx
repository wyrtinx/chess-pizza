import { useT } from '@/shared/i18n';

export function CheckoutPage() {
  const t = useT();

  return (
    <>
      <title>{t('common.pageTitle', { page: t('checkout.title') })}</title>
      <h1 className="font-heading text-h1 text-primary">{t('checkout.title')}</h1>
    </>
  );
}
