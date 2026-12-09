import type { ReactNode, SVGProps } from 'react';

import { cn } from '../../../lib';

export type IconSize = 16 | 20 | 24;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'width' | 'height'> {
  /** Pixel size from the Figma variants; the stroke scales with it. */
  size?: IconSize;
}

interface IconBaseProps extends IconProps {
  children: ReactNode;
}

/** Shared 24×24 outline frame for the generated icons in ../tsx. */
export function IconBase({ size = 24, className, children, ...props }: IconBaseProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={cn('shrink-0', className)}
      {...props}
    >
      {children}
    </svg>
  );
}
