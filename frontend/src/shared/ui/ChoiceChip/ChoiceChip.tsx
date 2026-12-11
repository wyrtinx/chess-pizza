import type { ComponentProps } from 'react';

import { CheckIcon } from '../../assets/icons';
import { useLocale } from '../../i18n';
import { cn, formatPrice } from '../../lib';

export interface ChoiceChipProps extends Omit<
  ComponentProps<'button'>,
  'children' | 'aria-pressed'
> {
  label: string;
  price?: number;
  selected: boolean;
}

const stateClasses = {
  default: {
    chip: 'bg-field border-control text-body enabled:hover:border-strong',
    price: 'text-muted',
  },
  selected: { chip: 'bg-inverse border-strong text-on-inverse', price: 'text-on-inverse-muted' },
} satisfies Record<'default' | 'selected', { chip: string; price: string }>;

export function ChoiceChip({
  label,
  price,
  selected,
  type = 'button',
  className,
  ...props
}: ChoiceChipProps) {
  const { locale } = useLocale();
  const state = stateClasses[selected ? 'selected' : 'default'];

  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'touch-target inline-flex shrink-0 items-center gap-4 rounded-md border px-16 py-8 text-label-s whitespace-nowrap outline-none focus-visible:shadow-focus-ring disabled:cursor-not-allowed disabled:opacity-45',
        state.chip,
        className,
      )}
      {...props}
    >
      {selected && (
        <CheckIcon
          size={16}
          className="text-icon-on-accent"
        />
      )}
      <span>{label}</span>
      {price !== undefined && <span className={state.price}>+{formatPrice(price, locale)}</span>}
    </button>
  );
}
