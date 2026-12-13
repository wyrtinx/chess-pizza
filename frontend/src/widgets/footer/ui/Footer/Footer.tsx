import type { ComponentProps } from 'react';

import { useMeta } from '@/entities/meta';
import { LocaleSwitcher } from '@/features/switch-locale';
import { PIZZERIA_PHONE } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { cn, formatPhone } from '@/shared/lib';
import { Link, Logo, Skeleton } from '@/shared/ui';

export type FooterProps = Omit<ComponentProps<'footer'>, 'children'>;

const YEAR = new Date().getFullYear();

export function Footer({ className, ...props }: FooterProps) {
  const t = useT();
  const { data: meta, isPending } = useMeta();
  const hours = meta?.workingHours;

  return (
    <footer
      className={cn('bg-surface pt-24 pb-32 sm:pt-32', className)}
      {...props}
    >
      <div className="mx-auto flex max-w-content flex-col gap-16 px-gutter sm:gap-20">
        <div className="contents sm:flex sm:items-center sm:gap-20">
          <Logo className="self-start" />
          <div className="flex flex-wrap items-center gap-x-4 text-body-xs text-secondary">
            {hours && (
              <span>{t('footer.hours', { opens: hours.opensAt, closes: hours.closesAt })} ·</span>
            )}
            {isPending && (
              <Skeleton
                shape="text"
                width="18ch"
              />
            )}
            <span>{formatPhone(PIZZERIA_PHONE)}</span>
          </div>
          <LocaleSwitcher className="max-sm:order-1 sm:ml-auto" />
        </div>
        <div className="contents sm:flex sm:items-center sm:gap-20">
          <nav
            aria-label={t('footer.info')}
            className="flex self-start"
          >
            <Link
              href="/terms"
              label={t('footer.terms')}
              size="sm"
            />
          </nav>
          <p className="text-label-meta text-muted max-sm:order-1 sm:ml-auto">
            {t('footer.copyright', { year: YEAR })}
          </p>
        </div>
      </div>
    </footer>
  );
}
