import type { ReactNode } from 'react';

import { cn } from '@/shared/lib';

interface DetailLayoutProps {
  desktopMedia: ReactNode;
  mobileMedia: ReactNode;
  info: ReactNode;
  footer: ReactNode;
  hidden?: boolean;
}

export function DetailLayout({
  desktopMedia,
  mobileMedia,
  info,
  footer,
  hidden = false,
}: DetailLayoutProps) {
  return (
    <div className="flex min-h-0 flex-col max-sm:h-dvh sm:h-product-detail sm:flex-row">
      <div className={cn('relative min-w-0 flex-1 max-sm:hidden', hidden && 'invisible')}>
        <div className="absolute inset-0 flex">{desktopMedia}</div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col sm:min-w-product-detail-info">
        <div
          className={cn(
            'flex min-h-0 flex-1 flex-col gap-20 overflow-y-auto px-16 pt-16 pb-24 sm:px-24 sm:pt-24 sm:pb-16',
            hidden && 'invisible',
          )}
        >
          <div className="flex sm:hidden">{mobileMedia}</div>
          {info}
        </div>
        <div
          className={cn(
            'flex items-center gap-12 border-t border-subtle px-16 pt-12 pb-16 sm:px-24 sm:pt-16 sm:pb-24',
            hidden && 'invisible',
          )}
        >
          {footer}
        </div>
      </div>
    </div>
  );
}
