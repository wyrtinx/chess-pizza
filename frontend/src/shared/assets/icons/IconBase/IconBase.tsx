import type { ReactNode, SVGProps } from 'react';

import { cn } from '../../../lib';

export type IconSize = 12 | 13 | 16 | 20 | 24;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'width' | 'height'> {
  size?: IconSize;
}

interface IconBaseProps extends IconProps {
  children: ReactNode;
}

// One 24 viewBox: stroke 2.5 scales to the Figma 2.08 / 1.67 / 1.35 / 1.25 at sizes 20 / 16 / 13 / 12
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
