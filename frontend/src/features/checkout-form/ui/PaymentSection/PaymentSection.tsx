import { useT } from '@/shared/i18n';
import { PaymentOption } from '@/shared/ui';

import { CheckoutSection } from '../CheckoutSection/CheckoutSection';

export function PaymentSection() {
  const t = useT();

  return (
    <CheckoutSection title={t('checkout.payment.title')}>
      <fieldset className="grid gap-12 sm:grid-cols-2">
        <legend className="sr-only">{t('checkout.payment.method')}</legend>
        <PaymentOption
          name="payment"
          value="CARD"
          title={t('checkout.payment.card')}
          hint={t('checkout.payment.soon')}
          disabled
        />
        <PaymentOption
          name="payment"
          value="ON_RECEIPT"
          title={t('checkout.payment.onReceipt')}
          hint={t('checkout.payment.onReceiptHint')}
          defaultChecked
        />
      </fieldset>
    </CheckoutSection>
  );
}
