import type { ComponentProps } from 'react';

import { Link } from 'react-router';

import { useT } from '../../i18n';
import { cn } from '../../lib';

export type LogoSize = 'sm' | 'lg';

export interface LogoProps extends Omit<ComponentProps<typeof Link>, 'to' | 'children'> {
  size?: LogoSize;
  wordmark?: boolean;
}

const sizeClasses = {
  sm: { root: 'gap-12 rounded-sm', mark: 'size-logo-sm rounded-sm', wordmark: 'text-h4' },
  lg: { root: 'gap-20 rounded-md', mark: 'size-logo-lg rounded-md', wordmark: 'text-h2' },
} satisfies Record<LogoSize, { root: string; mark: string; wordmark: string }>;

const CELLS = [
  { position: 'top-left', className: 'bg-inverse' },
  { position: 'top-right', className: 'bg-page' },
  { position: 'bottom-left', className: 'bg-page' },
  { position: 'bottom-right', className: 'bg-inverse' },
] as const;

export function Logo({ size = 'sm', wordmark = true, className, ...props }: LogoProps) {
  const t = useT();
  const classes = sizeClasses[size];

  return (
    <Link
      to="/"
      aria-label={t('common.logoLabel')}
      className={cn(
        'touch-target inline-flex shrink-0 items-center text-primary outline-none focus-visible:shadow-focus-ring',
        classes.root,
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn('grid shrink-0 grid-cols-2 overflow-hidden', classes.mark)}
      >
        {CELLS.map((cell) => (
          <span
            key={cell.position}
            className={cell.className}
          />
        ))}
      </span>
      {wordmark && (
        <span className={cn('font-heading', classes.wordmark)}>{t('common.siteName')}</span>
      )}
    </Link>
  );
}
