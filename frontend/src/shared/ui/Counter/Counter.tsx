import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export type CounterSize = 'sm' | 'md';
export type CounterTone = 'onAccent' | 'neutral';

export interface CounterProps extends Omit<ComponentProps<'span'>, 'children'> {
  value: number;
  max?: number;
  tone?: CounterTone;
  size?: CounterSize;
}

const toneClasses = {
  onAccent: 'bg-counter-on-accent text-on-accent',
  neutral: 'bg-counter text-primary',
} satisfies Record<CounterTone, string>;

const sizeClasses = {
  sm: 'h-counter-sm min-w-counter-sm text-label-3xs',
  md: 'h-20 min-w-20 text-label-xs',
} satisfies Record<CounterSize, string>;

// Decorative: the full number belongs in the aria-label of the surrounding control
export function Counter({
  value,
  max = 99,
  tone = 'neutral',
  size = 'md',
  className,
  ...props
}: CounterProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full px-4',
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {value > max ? `${max}+` : value}
    </span>
  );
}
