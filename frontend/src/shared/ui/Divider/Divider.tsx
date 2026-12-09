import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps extends Omit<ComponentProps<'hr'>, 'children'> {
  orientation?: DividerOrientation;
}

// Preflight gives <hr> height 0 and a 1px top border; the vertical one swaps it for a left border
const orientationClasses = {
  horizontal: 'w-full border-t',
  vertical: 'h-auto self-stretch border-t-0 border-l',
} satisfies Record<DividerOrientation, string>;

// <hr> has the implicit role="separator"
export function Divider({ orientation = 'horizontal', className, ...props }: DividerProps) {
  return (
    <hr
      aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
      className={cn('shrink-0 border-divider', orientationClasses[orientation], className)}
      {...props}
    />
  );
}
