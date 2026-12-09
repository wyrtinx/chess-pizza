import { useId, type ComponentProps, type ComponentType } from 'react';

import type { IconProps, IconSize } from '../../assets/icons';
import { cn } from '../../lib';

export type SegmentedSize = 'sm' | 'md' | 'lg';
export type SegmentedTone = 'light' | 'dark';
export type SegmentedVariant = 'accent' | 'subtle';

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  icon?: ComponentType<IconProps>;
}

export interface SegmentedProps<T extends string = string> extends Omit<
  ComponentProps<'div'>,
  'children' | 'onChange' | 'role' | 'defaultValue' | 'aria-label'
> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  'aria-label': string;
  name?: string;
  size?: SegmentedSize;
  tone?: SegmentedTone;
  variant?: SegmentedVariant;
  full?: boolean;
}

const trackSizeClasses = {
  sm: 'gap-control-seg-track-gap-sm rounded-md p-control-seg-track-pad-sm',
  md: 'gap-control-seg-track-gap-md rounded-md p-control-seg-track-pad-md',
  lg: 'gap-control-seg-track-gap-lg rounded-lg p-control-seg-track-pad-lg',
} satisfies Record<SegmentedSize, string>;

const toneClasses = {
  light: 'bg-surface',
  dark: 'bg-surface-2',
} satisfies Record<SegmentedTone, string>;

const itemSizeClasses = {
  sm: 'gap-control-seg-gap-sm rounded-sm px-control-seg-pad-x-sm py-control-seg-pad-y-sm text-label-xs',
  md: 'gap-control-seg-gap-md rounded-sm px-control-seg-pad-x-md py-control-seg-pad-y-md text-label-s',
  lg: 'gap-control-seg-gap-lg rounded-md px-control-seg-pad-x-lg py-control-seg-pad-y-lg text-label-l',
} satisfies Record<SegmentedSize, string>;

const activeClasses = {
  accent: 'bg-accent text-on-accent shadow-xs',
  subtle: 'bg-field text-primary shadow-xs',
} satisfies Record<SegmentedVariant, string>;

const iconSizes = { sm: 16, md: 16, lg: 20 } satisfies Record<SegmentedSize, IconSize>;

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  name,
  size = 'md',
  tone = 'light',
  variant = 'accent',
  full = false,
  className,
  ...props
}: SegmentedProps<T>) {
  const fallbackName = useId();
  const groupName = name ?? fallbackName;

  return (
    <div
      role="radiogroup"
      className={cn(
        'max-w-full overflow-x-auto',
        full ? 'flex w-full' : 'inline-flex',
        trackSizeClasses[size],
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {options.map(({ value: optionValue, label, icon: Icon }) => {
        const checked = optionValue === value;

        return (
          <label
            key={optionValue}
            className={cn(
              'relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap has-focus-visible:shadow-focus-ring',
              itemSizeClasses[size],
              checked ? activeClasses[variant] : 'text-secondary hover:bg-hover hover:text-primary',
              full && 'flex-1',
            )}
          >
            {/* Native radio instead of the Figma button role="radio": arrows and Tab come from the browser */}
            <input
              type="radio"
              name={groupName}
              value={optionValue}
              checked={checked}
              onChange={() => onChange(optionValue)}
              className="sr-only"
            />
            {Icon && <Icon size={iconSizes[size]} />}
            {label}
          </label>
        );
      })}
    </div>
  );
}
