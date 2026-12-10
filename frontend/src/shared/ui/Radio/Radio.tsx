import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export type RadioProps = Omit<ComponentProps<'input'>, 'type'>;

// className goes to the wrapper (layout); every other prop goes to the <input>
export function Radio({ className, ...props }: RadioProps) {
  return (
    <span className={cn('relative inline-flex shrink-0 has-disabled:opacity-45', className)}>
      <input
        type="radio"
        className="peer size-radio appearance-none rounded-full border-2 border-control bg-field outline-none checked:border-accent focus-visible:shadow-focus-ring enabled:cursor-pointer enabled:hover:border-focus enabled:hover:bg-surface enabled:checked:hover:border-accent-hover disabled:cursor-not-allowed"
        {...props}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-4 hidden rounded-full bg-accent peer-checked:block peer-enabled:peer-hover:bg-accent-hover"
      />
    </span>
  );
}
