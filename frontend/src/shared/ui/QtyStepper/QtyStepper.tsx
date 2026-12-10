import type { ComponentProps, ComponentType } from 'react';

import { MinusIcon, PlusIcon, type IconProps } from '../../assets/icons';
import { useT } from '../../i18n';
import { cn } from '../../lib';

export type QtyStepperSize = 'sm' | 'md';
export type QtyStepperTone = 'bordered' | 'plain';

export interface QtyStepperProps extends Omit<ComponentProps<'div'>, 'children'> {
  qty: number;
  size?: QtyStepperSize;
  tone?: QtyStepperTone;
  min?: number;
  max?: number;
  onDec: () => void;
  onInc: () => void;
}

const sizeClasses = {
  sm: {
    root: 'gap-control-qty-gap-sm px-control-qty-pad-x-sm py-control-qty-pad-y-sm',
    button: 'size-qty-btn-sm',
    qty: 'min-w-16 text-label-s',
  },
  md: {
    root: 'gap-control-qty-gap-md px-control-qty-pad-x-md py-control-qty-pad-y-md',
    button: 'size-qty-btn-md',
    qty: 'min-w-20 text-label-l',
  },
} satisfies Record<QtyStepperSize, { root: string; button: string; qty: string }>;

const toneClasses = {
  bordered: 'border border-control',
  plain: '',
} satisfies Record<QtyStepperTone, string>;

interface QtyButtonProps {
  icon: ComponentType<IconProps>;
  label: string;
  size: QtyStepperSize;
  disabled: boolean;
  onClick: () => void;
}

function QtyButton({ icon: Icon, label, size, disabled, onClick }: QtyButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-icon-default outline-none after:absolute after:top-1/2 after:left-1/2 after:size-touch after:-translate-x-1/2 after:-translate-y-1/2 focus-visible:shadow-focus-ring enabled:hover:bg-hover disabled:cursor-not-allowed disabled:opacity-45',
        sizeClasses[size].button,
      )}
    >
      <Icon size={16} />
    </button>
  );
}

export function QtyStepper({
  qty,
  size = 'md',
  tone = 'bordered',
  min,
  max,
  onDec,
  onInc,
  className,
  ...props
}: QtyStepperProps) {
  const t = useT();
  const sizeStyle = sizeClasses[size];

  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center rounded-md bg-field',
        sizeStyle.root,
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      <QtyButton
        icon={MinusIcon}
        label={t('common.decreaseQuantity')}
        size={size}
        disabled={min !== undefined && qty <= min}
        onClick={onDec}
      />
      <output
        aria-live="polite"
        className={cn('text-center text-primary', sizeStyle.qty)}
      >
        {qty}
      </output>
      <QtyButton
        icon={PlusIcon}
        label={t('common.increaseQuantity')}
        size={size}
        disabled={max !== undefined && qty >= max}
        onClick={onInc}
      />
    </div>
  );
}
