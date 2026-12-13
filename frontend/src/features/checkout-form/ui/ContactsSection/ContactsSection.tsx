import { useFormContext } from 'react-hook-form';

import { useT } from '@/shared/i18n';
import { TextField } from '@/shared/ui';

import type { CheckoutValues } from '../../model/checkout-schema';
import { CheckoutSection } from '../CheckoutSection/CheckoutSection';

export function ContactsSection() {
  const t = useT();
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutValues>();

  return (
    <CheckoutSection title={t('checkout.contacts.title')}>
      <div className="grid gap-12 sm:grid-cols-2">
        <TextField
          label={t('checkout.contacts.name')}
          placeholder={t('checkout.contacts.namePlaceholder')}
          autoComplete="name"
          error={errors.name && t('checkout.errors.name')}
          {...register('name')}
        />
        <TextField
          type="tel"
          label={t('checkout.contacts.phone')}
          placeholder={t('checkout.contacts.phonePlaceholder')}
          autoComplete="tel"
          inputMode="tel"
          error={errors.phone && t('checkout.errors.phone')}
          {...register('phone')}
        />
      </div>
    </CheckoutSection>
  );
}
