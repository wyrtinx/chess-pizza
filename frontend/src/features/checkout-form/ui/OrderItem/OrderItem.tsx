import type { ComponentProps } from 'react';

import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib';

export interface OrderItemProps extends Omit<ComponentProps<'li'>, 'children'> {
  quantity: number;
  name: string;
  meta?: string;
  total: string;
}

export function OrderItem({ quantity, name, meta, total, className, ...props }: OrderItemProps) {
  const t = useT();

  return (
    <li
      className={cn('flex items-baseline gap-12', className)}
      {...props}
    >
      <span className="text-label-s text-muted">
        {t('checkout.summary.quantity', { count: quantity })}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-label-m text-primary">{name}</span>
        {meta && <span className="text-body-2xs text-muted">{meta}</span>}
      </span>
      <span className="text-label-m whitespace-nowrap text-primary">{total}</span>
    </li>
  );
}
