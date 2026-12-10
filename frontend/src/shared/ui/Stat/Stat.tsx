import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export interface StatProps extends Omit<ComponentProps<'div'>, 'children'> {
  value: string;
  caption: string;
}

export function Stat({ value, caption, className, ...props }: StatProps) {
  return (
    <div
      className={cn('flex flex-col-reverse gap-4', className)}
      {...props}
    >
      <dt className="text-label-meta text-muted">{caption}</dt>
      <dd className="font-heading text-stat text-primary">{value}</dd>
    </div>
  );
}
