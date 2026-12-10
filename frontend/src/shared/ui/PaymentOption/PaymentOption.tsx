import type { ComponentProps } from 'react';

import { cn } from '../../lib';
import { Radio } from '../Radio/Radio';

export interface PaymentOptionProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'title' | 'children'
> {
  title: string;
  hint?: string;
}

// className goes to the <label>; every other prop goes to the radio <input>
export function PaymentOption({ title, hint, className, ...props }: PaymentOptionProps) {
  return (
    <label
      className={cn(
        'flex items-center gap-12 rounded-md border border-control bg-field p-16 has-checked:border-accent has-checked:bg-accent-tint has-focus-visible:shadow-focus-ring has-enabled:not-has-checked:hover:border-strong has-disabled:cursor-not-allowed has-disabled:opacity-45',
        className,
      )}
    >
      <Radio
        className="*:focus-visible:shadow-none has-disabled:opacity-100"
        {...props}
      />
      <span className="flex-1 text-label-m text-primary">{title}</span>
      {hint && <span className="text-label-meta text-muted">{hint}</span>}
    </label>
  );
}
