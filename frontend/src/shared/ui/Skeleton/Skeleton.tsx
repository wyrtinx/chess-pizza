import type { ComponentProps, CSSProperties } from 'react';

import { cn } from '../../lib';

export type SkeletonShape = 'text' | 'rect' | 'circle';
export type SkeletonRadius = 'sm' | 'md' | 'lg' | 'full';

export interface SkeletonProps extends Omit<ComponentProps<'div'>, 'children'> {
  shape: SkeletonShape;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  radius?: SkeletonRadius;
}

const radiusClasses = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  full: 'rounded-full',
} satisfies Record<SkeletonRadius, string>;

const defaultRadius = {
  text: 'sm',
  rect: 'md',
  circle: 'full',
} satisfies Record<SkeletonShape, SkeletonRadius>;

const TEXT_HEIGHT = 14;

export function Skeleton({
  shape,
  width,
  height,
  radius = defaultRadius[shape],
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-skeleton bg-surface-2',
        radiusClasses[radius],
        shape === 'circle' && height === undefined && 'aspect-square',
        className,
      )}
      style={{ width, height: shape === 'text' ? (height ?? TEXT_HEIGHT) : height, ...style }}
      {...props}
    />
  );
}
