import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export type StripesProps = Omit<ComponentProps<'div'>, 'children'>;

// The parent must be positioned (`relative`) and clip its content
export function Stripes({ className, ...props }: StripesProps) {
  return (
    <div
      aria-hidden
      className={cn('absolute inset-0 bg-stripes', className)}
      {...props}
    />
  );
}
