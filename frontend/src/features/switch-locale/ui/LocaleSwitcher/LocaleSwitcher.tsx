import type { ComponentProps } from 'react';

import { GlobeIcon } from '@/shared/assets/icons';
import { useLocale, useT, type Locale } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Segmented } from '@/shared/ui';

export type LocaleSwitcherProps = Omit<ComponentProps<'div'>, 'children'>;

export function LocaleSwitcher({ className, ...props }: LocaleSwitcherProps) {
  const t = useT();
  const { locale, setLocale } = useLocale();
  const options = [
    { value: 'uk', label: t('localeSwitcher.uk') },
    { value: 'en', label: t('localeSwitcher.en') },
  ] as const satisfies readonly { value: Locale; label: string }[];

  return (
    <div
      className={cn('flex items-center gap-8', className)}
      {...props}
    >
      <GlobeIcon
        size={16}
        className="text-icon-muted"
      />
      <Segmented
        options={options}
        value={locale}
        onChange={setLocale}
        size="sm"
        tone="dark"
        aria-label={t('localeSwitcher.label')}
      />
    </div>
  );
}
