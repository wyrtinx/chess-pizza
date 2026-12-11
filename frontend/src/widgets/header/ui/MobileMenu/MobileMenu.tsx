import { NavLink } from 'react-router';

import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Dialog } from '@/shared/ui';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const t = useT();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-label={t('header.menu')}
    >
      <nav
        aria-label={t('header.nav')}
        className="px-16 pt-16 pb-24"
      >
        <ul className="flex flex-col gap-2">
          <li>
            <NavLink
              to="/menu"
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex rounded-md px-16 py-12 text-label-nav outline-none focus-visible:shadow-focus-ring',
                  isActive ? 'bg-accent-tint text-accent' : 'text-body hover:bg-hover',
                )
              }
            >
              {t('header.menu')}
            </NavLink>
          </li>
        </ul>
      </nav>
    </Dialog>
  );
}
