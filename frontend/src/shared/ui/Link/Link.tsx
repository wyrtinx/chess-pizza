import type { ComponentProps } from 'react';

import { Link as RouterLink } from 'react-router';

import { cn } from '../../lib';

export type LinkSize = 'sm' | 'md';

export interface LinkProps extends Omit<ComponentProps<'a'>, 'href' | 'children'> {
  href: string;
  label: string;
  size?: LinkSize;
}

const sizeClasses = {
  sm: 'text-body-xs',
  md: 'text-body-s',
} satisfies Record<LinkSize, string>;

export function Link({ href, label, size = 'md', className, ...props }: LinkProps) {
  const classes = cn(
    'touch-target inline-block rounded-sm text-link underline-offset-3 outline-none hover:text-link-hover hover:underline focus-visible:shadow-focus-ring',
    sizeClasses[size],
    className,
  );

  if (href.startsWith('/')) {
    return (
      <RouterLink
        to={href}
        className={classes}
        {...props}
      >
        {label}
      </RouterLink>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...props}
    >
      {label}
    </a>
  );
}
