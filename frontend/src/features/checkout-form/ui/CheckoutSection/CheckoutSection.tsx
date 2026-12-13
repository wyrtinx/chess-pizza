import { useId, type ComponentProps } from 'react';

import { cn } from '@/shared/lib';

export interface CheckoutSectionProps extends Omit<ComponentProps<'section'>, 'title'> {
  title: string;
}

export function CheckoutSection({ title, className, children, ...props }: CheckoutSectionProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cn('flex flex-col gap-16 rounded-lg bg-surface-2 p-card', className)}
      {...props}
    >
      <h2
        id={titleId}
        className="text-title-l text-primary"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
