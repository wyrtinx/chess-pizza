import type { ComponentProps, ComponentType } from 'react';

import type { IconProps, IconSize } from '../../assets/icons';
import { cn } from '../../lib';

export type TagTone = 'hit' | 'accent' | 'sage' | 'red' | 'neutral' | 'dark';
export type TagSize = 'sm' | 'md';

export interface TagProps extends Omit<ComponentProps<'span'>, 'children'> {
  label: string;
  tone?: TagTone;
  size?: TagSize;
  icon?: ComponentType<IconProps>;
}

const toneClasses = {
  hit: 'bg-hit text-hit',
  accent: 'bg-accent-tint text-accent',
  sage: 'bg-success-tint text-success',
  red: 'bg-danger-tint text-danger',
  neutral: 'bg-surface text-secondary',
  dark: 'bg-inverse text-on-inverse',
} satisfies Record<TagTone, string>;

const sizeClasses = {
  sm: 'gap-control-tag-gap-sm px-control-tag-pad-x-sm py-control-tag-pad-y-sm text-label-3xs',
  md: 'gap-control-tag-gap-md px-control-tag-pad-x-md py-control-tag-pad-y-md text-label-2xs',
} satisfies Record<TagSize, string>;

const iconSizes = { sm: 12, md: 13 } satisfies Record<TagSize, IconSize>;

export function Tag({
  label,
  tone = 'neutral',
  size = 'md',
  icon: Icon,
  className,
  ...props
}: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-md whitespace-nowrap',
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {Icon && <Icon size={iconSizes[size]} />}
      {label}
    </span>
  );
}
