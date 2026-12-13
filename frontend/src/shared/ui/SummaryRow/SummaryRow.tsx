import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export type SummaryRowKind = 'default' | 'discount' | 'total' | 'totalSm';

export interface SummaryRowProps extends Omit<ComponentProps<'div'>, 'children'> {
  label: string;
  value: string;
  kind?: SummaryRowKind;
}

const kindClasses = {
  default: { label: 'text-body-s text-body', value: 'text-body-s text-body' },
  discount: { label: 'text-body-s text-success', value: 'text-body-s text-success' },
  total: { label: 'text-title-m text-primary', value: 'font-heading text-stat text-primary' },
  totalSm: { label: 'text-title-m text-primary', value: 'font-heading text-h3 text-primary' },
} satisfies Record<SummaryRowKind, { label: string; value: string }>;

export function SummaryRow({
  label,
  value,
  kind = 'default',
  className,
  ...props
}: SummaryRowProps) {
  const classes = kindClasses[kind];

  return (
    <div
      className={cn('flex items-baseline justify-between gap-12', className)}
      {...props}
    >
      <dt className={classes.label}>{label}</dt>
      <dd className={cn('text-right whitespace-nowrap', classes.value)}>{value}</dd>
    </div>
  );
}
