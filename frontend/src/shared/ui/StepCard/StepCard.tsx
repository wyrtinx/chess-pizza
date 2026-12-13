import type { ComponentProps } from 'react';

import { cn } from '../../lib';

export interface StepCardProps extends Omit<ComponentProps<'li'>, 'children'> {
  number: number;
  title: string;
  text: string;
}

export function StepCard({ number, title, text, className, ...props }: StepCardProps) {
  return (
    <li
      className={cn('flex flex-col gap-12 rounded-lg bg-surface p-24', className)}
      {...props}
    >
      <span
        aria-hidden
        className="flex size-step-badge items-center justify-center rounded-full bg-accent font-heading text-label-number text-on-accent"
      >
        {number}
      </span>
      <div className="flex flex-col gap-4">
        <h3 className="text-title-l text-primary">{title}</h3>
        <p className="text-body-s text-secondary">{text}</p>
      </div>
    </li>
  );
}
