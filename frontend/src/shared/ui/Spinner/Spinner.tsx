import type { ComponentProps } from 'react';

import { useT } from '../../i18n';
import { cn } from '../../lib';

export type SpinnerSize = 16 | 20 | 24;
export type SpinnerTone = 'accent' | 'onAccent';

export interface SpinnerProps extends Omit<ComponentProps<'output'>, 'children'> {
  size?: SpinnerSize;
  tone?: SpinnerTone;
}

const toneClasses = {
  accent: { track: 'stroke-surface-2', arc: 'stroke-accent' },
  onAccent: { track: 'stroke-counter-on-accent/24', arc: 'stroke-on-accent' },
} satisfies Record<SpinnerTone, { track: string; arc: string }>;

// Scales to the Figma stroke 2 / 2.5 / 3 at sizes 16 / 20 / 24
const CIRCLE = { cx: 12, cy: 12, r: 10.5, strokeWidth: 3, fill: 'none' } as const;

// <output> has the implicit role="status"
export function Spinner({ size = 24, tone = 'accent', className, ...props }: SpinnerProps) {
  const t = useT();
  const colors = toneClasses[tone];

  return (
    <output
      className={cn('inline-flex shrink-0', className)}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden
        focusable="false"
        className="animate-spinner"
      >
        <circle
          {...CIRCLE}
          className={colors.track}
        />
        <circle
          {...CIRCLE}
          className={colors.arc}
          pathLength={100}
          strokeDasharray="75 100"
          strokeLinecap="round"
          transform="rotate(-90 12 12)"
        />
      </svg>
      <span className="sr-only">{t('common.loading')}</span>
    </output>
  );
}
