import { useId, type ComponentProps } from 'react';

import { useMeta } from '@/entities/meta';
import { useLocale, useLocalize, useT } from '@/shared/i18n';
import { cn, formatPrice } from '@/shared/lib';
import { Alert, Button, Divider, Link, Skeleton, SummaryRow } from '@/shared/ui';

import type { OrderQuote } from '../../api/order-quote';
import type { Fulfillment } from '../../model/checkout-schema';
import { useLineMeta } from '../../model/use-line-meta';
import { OrderItem } from '../OrderItem/OrderItem';

const SKELETON_LINES = 3;

export interface OrderSummaryProps extends Omit<ComponentProps<'section'>, 'children'> {
  quote: OrderQuote | undefined;
  stale: boolean;
  fulfillment: Fulfillment;
  isError: boolean;
  onRetry: () => void;
  submitting: boolean;
  showError: boolean;
}

export function OrderSummary({
  quote,
  stale,
  fulfillment,
  isError,
  onRetry,
  submitting,
  showError,
  className,
  ...props
}: OrderSummaryProps) {
  const t = useT();
  const { locale } = useLocale();
  const localize = useLocalize();
  const meta = useMeta();
  const lineMeta = useLineMeta();
  const titleId = useId();
  const price = (value: number) => formatPrice(value, locale);
  const totals = stale ? undefined : quote;

  const deliveryValue =
    !totals ? ''
    : fulfillment === 'PICKUP' ? t('checkout.summary.pickup')
    : totals.deliveryFee > 0 ? price(totals.deliveryFee)
    : t('checkout.summary.freeDelivery');

  return (
    <section
      aria-labelledby={titleId}
      aria-busy={!quote && !isError}
      className={cn('flex flex-col gap-20 rounded-lg bg-surface-2 p-card shadow-s', className)}
      {...props}
    >
      <h2
        id={titleId}
        className="text-title-l text-primary"
      >
        {t('checkout.summary.title')}
      </h2>
      {isError && !quote ?
        <Alert
          tone="danger"
          text={t('common.loadFailed')}
          action={{ label: t('common.retry'), onClick: onRetry }}
        />
      : <>
          <ul className="flex flex-col gap-12">
            {quote ?
              quote.items.map((line) => (
                <OrderItem
                  key={[
                    line.productId,
                    line.size,
                    line.dough,
                    ...line.toppings.map((topping) => topping.code),
                  ].join(':')}
                  quantity={line.quantity}
                  name={localize(line.name)}
                  meta={lineMeta(line)}
                  total={price(line.lineTotal)}
                />
              ))
            : Array.from({ length: SKELETON_LINES }, (_, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between gap-12"
                >
                  <Skeleton
                    shape="text"
                    width="60%"
                  />
                  <Skeleton
                    shape="text"
                    width="20%"
                  />
                </li>
              ))
            }
          </ul>
          <div className="flex flex-col gap-12">
            <Divider />
            {totals ?
              <dl className="flex flex-col gap-12">
                <SummaryRow
                  label={t('checkout.summary.subtotal')}
                  value={price(totals.itemsSubtotal)}
                />
                <SummaryRow
                  label={t('checkout.summary.delivery')}
                  value={deliveryValue}
                />
                {totals.pickupDiscount > 0 && (
                  <SummaryRow
                    kind="discount"
                    label={t('checkout.summary.pickupDiscount', {
                      percent: meta.data?.pickup.discountPercent ?? '',
                    })}
                    value={`−${price(totals.pickupDiscount)}`}
                  />
                )}
                <SummaryRow
                  kind="total"
                  label={t('checkout.summary.total')}
                  value={price(totals.total)}
                  className="pt-8"
                />
              </dl>
            : <Skeleton
                shape="rect"
                height="6rem"
              />
            }
          </div>
        </>
      }
      <div className="flex flex-col gap-12 max-sm:hidden">
        <Button
          type="submit"
          size="lg"
          full
          loading={submitting}
          label={
            totals ?
              t('checkout.summary.submitTotal', { total: price(totals.total) })
            : t('checkout.summary.submit')
          }
        />
        {showError && (
          <p
            role="alert"
            className="text-center text-label-s text-danger"
          >
            {t('checkout.errors.form')}
          </p>
        )}
      </div>
      <p className="text-center text-body-2xs text-muted">
        {t('checkout.summary.termsBefore')}
        <Link
          href="/terms"
          size="sm"
          label={t('checkout.summary.termsLink')}
          className="inline text-body-2xs underline"
        />
      </p>
    </section>
  );
}
