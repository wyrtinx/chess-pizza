import { Controller, useFormContext, useWatch } from 'react-hook-form';

import { useMeta } from '@/entities/meta';
import { usePizzerias } from '@/entities/pizzeria';
import { ClockIcon, PinIcon } from '@/shared/assets/icons';
import { useLocalize, useT } from '@/shared/i18n';
import { Segmented, SelectField, TextField } from '@/shared/ui';

import type { CheckoutValues, Fulfillment } from '../../model/checkout-schema';
import { CheckoutSection } from '../CheckoutSection/CheckoutSection';

const ASAP = 'asap';

export function DeliverySection() {
  const t = useT();
  const localize = useLocalize();
  const meta = useMeta();
  const pizzerias = usePizzerias();
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<CheckoutValues>();
  const fulfillment = useWatch({ control, name: 'fulfillment' });
  const isDelivery = fulfillment === 'DELIVERY';

  const pickupPercent = meta.data?.pickup.discountPercent;
  const modes = [
    { value: 'DELIVERY', label: t('checkout.delivery.courier') },
    {
      value: 'PICKUP',
      label:
        pickupPercent === undefined ?
          t('checkout.delivery.pickupShort')
        : t('checkout.delivery.pickup', { percent: pickupPercent }),
    },
  ] as const satisfies readonly { value: Fulfillment; label: string }[];

  const eta = meta.data?.delivery.etaMinutes;
  const asapLabel =
    isDelivery && eta !== undefined ?
      t('checkout.delivery.asapEta', { minutes: eta })
    : t('checkout.delivery.asap');

  return (
    <CheckoutSection title={t('checkout.delivery.title')}>
      <Controller
        control={control}
        name="fulfillment"
        render={({ field }) => (
          <Segmented
            aria-label={t('checkout.delivery.mode')}
            options={modes}
            value={field.value}
            onChange={field.onChange}
            size="md"
            tone="light"
            full
            className="sm:w-checkout-mode"
          />
        )}
      />
      <div className="grid gap-12 sm:grid-cols-2">
        {isDelivery ?
          <TextField
            label={t('checkout.delivery.address')}
            placeholder={t('checkout.delivery.addressPlaceholder')}
            autoComplete="street-address"
            error={errors.address && t('checkout.errors.address')}
            {...register('address')}
          />
        : <Controller
            control={control}
            name="pizzeriaId"
            render={({ field }) => (
              <SelectField
                ref={field.ref}
                label={t('checkout.delivery.pizzeria')}
                placeholder={t('checkout.delivery.pizzeriaPlaceholder')}
                icon={PinIcon}
                options={(pizzerias.data ?? []).map((pizzeria) => ({
                  value: pizzeria.id,
                  label: localize(pizzeria.address),
                }))}
                value={field.value || undefined}
                onChange={field.onChange}
                onBlur={field.onBlur}
                disabled={!pizzerias.data}
                error={errors.pizzeriaId && t('checkout.errors.pizzeria')}
              />
            )}
          />
        }
        <SelectField
          label={t('checkout.delivery.when')}
          icon={ClockIcon}
          options={[{ value: ASAP, label: asapLabel }]}
          value={ASAP}
          onChange={() => undefined}
        />
      </div>
      {isDelivery && (
        <TextField
          multiline
          label={t('checkout.delivery.comment')}
          placeholder={t('checkout.delivery.commentPlaceholder')}
          helper={t('checkout.delivery.optional')}
          maxLength={500}
          error={errors.comment && t('checkout.errors.comment')}
          {...register('comment')}
        />
      )}
    </CheckoutSection>
  );
}
