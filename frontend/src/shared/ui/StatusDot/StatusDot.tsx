import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export type StatusDotTone = 'success' | 'danger' | 'accent' | 'neutral';

export interface StatusDotProps extends Omit<ComponentProps<'span'>, 'children'> {
  tone?: StatusDotTone;
}

const toneClasses = {
  success: 'bg-success',
  danger: 'bg-danger',
  accent: 'bg-accent',
  neutral: 'bg-placeholder',
} satisfies Record<StatusDotTone, string>;

export function StatusDot({ tone = 'success', className, ...props }: StatusDotProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block size-status-dot shrink-0 rounded-full',
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
