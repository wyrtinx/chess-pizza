import type { ComponentProps } from 'react';

import type { Dough } from '@/entities/meta';
import { useLocalize, useT } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { ChoiceChip, Segmented } from '@/shared/ui';

import type { ProductOptionsApi } from '../../model/use-product-options';

export type ProductOptionsProps = Omit<ComponentProps<'div'>, 'children'> & {
  options: ProductOptionsApi;
};

const doughKeys = {
  TRADITIONAL: 'productOptions.doughs.traditional',
  THIN: 'productOptions.doughs.thin',
} as const satisfies Record<Dough, string>;

export function ProductOptions({ options, className, ...props }: ProductOptionsProps) {
  const t = useT();
  const localize = useLocalize();
  const { pizza, selection } = options;

  return (
    <div
      className={cn('flex flex-col gap-16', className)}
      {...props}
    >
      <div className="flex flex-col gap-8">
        <span
          aria-hidden
          className="text-label-xs text-secondary"
        >
          {t('productOptions.size')}
        </span>
        <Segmented
          aria-label={t('productOptions.size')}
          options={pizza.sizes.map(({ size, diameterCm }) => ({
            value: size,
            label: t('productOptions.sizeCm', { value: diameterCm }),
          }))}
          value={selection.size}
          onChange={options.setSize}
          size="md"
          tone="dark"
          variant="subtle"
          full
        />
      </div>
      <div className="flex flex-col gap-8">
        <span
          aria-hidden
          className="text-label-xs text-secondary"
        >
          {t('productOptions.dough')}
        </span>
        <Segmented
          aria-label={t('productOptions.dough')}
          options={pizza.doughs.map(({ dough }) => ({ value: dough, label: t(doughKeys[dough]) }))}
          value={selection.dough}
          onChange={options.setDough}
          size="md"
          tone="dark"
          variant="subtle"
          full
        />
      </div>
      <fieldset className="min-w-0">
        <legend className="mb-8 text-label-xs text-secondary">
          {t('productOptions.toppings')}
        </legend>
        <div className="flex flex-wrap gap-8">
          {pizza.toppings.map((topping) => (
            <ChoiceChip
              key={topping.code}
              label={localize(topping.name)}
              price={topping.price}
              selected={selection.toppingCodes.includes(topping.code)}
              onClick={() => options.toggleTopping(topping.code)}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}
