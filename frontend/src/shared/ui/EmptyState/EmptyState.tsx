import type { ComponentProps, ReactNode } from 'react';

import { cn } from '../../lib';

export type EmptyStateSize = 'sm' | 'md' | 'lg';
export type EmptyStateHeadingLevel = 'h1' | 'h2' | 'h3';

export interface EmptyStateProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  size?: EmptyStateSize;
  headingLevel?: EmptyStateHeadingLevel;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  illustration?: boolean;
}

const sizeClasses = {
  sm: {
    root: 'max-w-empty-state-sm gap-20 px-16 py-32',
    text: 'gap-8',
    title: 'text-h4',
    description: 'text-body-s',
  },
  md: {
    root: 'max-w-empty-state-md gap-20 rounded-lg bg-surface p-48',
    text: 'gap-8',
    title: 'text-h3',
    description: 'text-body-s',
  },
  lg: {
    root: 'max-w-empty-state-md gap-24 px-16 py-32',
    text: 'gap-12',
    title: 'text-h2',
    description: 'text-body-m',
  },
} satisfies Record<
  EmptyStateSize,
  { root: string; text: string; title: string; description: string }
>;

export function EmptyState({
  size = 'sm',
  headingLevel: Heading = 'h2',
  title,
  description,
  action,
  secondaryAction,
  illustration = true,
  className,
  ...props
}: EmptyStateProps) {
  const classes = sizeClasses[size];
  const hasActions = Boolean(action) || Boolean(secondaryAction);

  return (
    <div
      className={cn('flex w-full flex-col items-center text-center', classes.root, className)}
      {...props}
    >
      {size === 'lg' && illustration && (
        <div
          aria-hidden
          className="grid size-empty-illustration shrink-0 grid-cols-2 grid-rows-2 overflow-hidden rounded-full bg-surface"
        >
          <span className="bg-surface-2" />
          <span className="col-start-2 row-start-2 bg-surface-2" />
        </div>
      )}
      <div className={cn('flex w-full flex-col', classes.text)}>
        <Heading className={cn('font-heading text-primary', classes.title)}>{title}</Heading>
        {Boolean(description) && (
          <p className={cn('text-secondary', classes.description)}>{description}</p>
        )}
      </div>
      {hasActions && (
        <div className="flex flex-wrap justify-center gap-12">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
