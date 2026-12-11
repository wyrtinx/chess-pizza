import { useCallback, useEffect, useState, type ComponentProps } from 'react';

import { useCartCount, useCartPanel } from '@/features/cart';
import { BagIcon, MenuIcon } from '@/shared/assets/icons';
import { useLocale, useT } from '@/shared/i18n';
import { cn, pluralForm } from '@/shared/lib';
import { Button, Logo, NavLink } from '@/shared/ui';

import { MobileMenu } from '../MobileMenu/MobileMenu';

export type HeaderProps = Omit<ComponentProps<'header'>, 'children'>;

const TABLET_UP = '(min-width: 40rem)';

export function Header({ className, ...props }: HeaderProps) {
  const t = useT();
  const { locale } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useCartCount();
  const showCart = useCartPanel((state) => state.show);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const tabletUp = window.matchMedia(TABLET_UP);
    const handleChange = () => {
      if (tabletUp.matches) setMenuOpen(false);
    };
    tabletUp.addEventListener('change', handleChange);
    return () => tabletUp.removeEventListener('change', handleChange);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-subtle bg-header py-12 backdrop-blur-header',
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex max-w-content items-center gap-12 px-gutter sm:h-header-row sm:gap-16 lg:gap-24">
        <div className="flex items-center gap-32 lg:gap-48">
          <Logo
            wordmark={false}
            className="lg:hidden"
          />
          <Logo className="max-lg:hidden" />
          <nav
            aria-label={t('header.nav')}
            className="max-sm:hidden"
          >
            <ul className="flex gap-20">
              <li>
                <NavLink
                  href="/menu"
                  label={t('header.menu')}
                />
              </li>
            </ul>
          </nav>
        </div>
        <div className="ml-auto flex items-center gap-12">
          <Button
            size="sm"
            icon={BagIcon}
            label={t('header.cart')}
            count={cartCount > 0 ? cartCount : undefined}
            aria-label={
              cartCount > 0 ?
                t(`header.cartCount.${pluralForm(locale, cartCount)}`, { count: cartCount })
              : undefined
            }
            aria-haspopup="dialog"
            onClick={showCart}
          />
          <Button
            variant="ghost"
            size="md"
            icon={MenuIcon}
            label={t('header.openMenu')}
            hideLabel
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="sm:hidden"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </div>
      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
      />
    </header>
  );
}
