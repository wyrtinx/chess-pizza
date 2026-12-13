import type { ComponentProps } from 'react';

import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';

export interface CheckoutBarProps extends Omit<ComponentProps<'div'>, 'children'> {
  total: string | undefined;
  submitting: boolean;
  showError: boolean;
}

export function CheckoutBar({
  total,
  submitting,
  showError,
  className,
  ...props
}: CheckoutBarProps) {
  const t = useT();

  return (
    <div
      className={cn(
        'sticky bottom-0 z-20 flex flex-col gap-8 border-t border-subtle bg-page px-16 pt-12 pb-16',
        className,
      )}
      {...props}
    >
      {showError && (
        <p
          role="alert"
          className="text-center text-label-s text-danger"
        >
          {t('checkout.errors.form')}
        </p>
      )}
      <div className="flex items-center gap-16">
        {total && (
          <p className="flex flex-col">
            <span className="text-label-xs text-secondary">{t('checkout.summary.total')}</span>
            <span className="font-heading text-h4 text-primary">{total}</span>
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          full
          loading={submitting}
          label={t('checkout.summary.submit')}
          className="flex-1"
        />
      </div>
    </div>
  );
}
