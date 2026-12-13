import { useId } from 'react';

import { useNavigate } from 'react-router';

import { doughLabelKeys, type PizzaOptions } from '@/entities/meta';
import {
  CartLine,
  useCartPanel,
  useCartStore,
  useCartSummary,
  type CartLineView,
} from '@/features/cart';
import { ArrowRightIcon } from '@/shared/assets/icons';
import { useLocale, useLocalize, useT } from '@/shared/i18n';
import { formatPrice } from '@/shared/lib';
import { Alert, Button, Dialog, Divider, EmptyState, SummaryRow } from '@/shared/ui';

function useLineMeta(pizza: PizzaOptions | undefined) {
  const t = useT();
  const localize = useLocalize();

  return ({ item, product }: CartLineView) => {
    if (!pizza || product?.category !== 'PIZZA') return undefined;
    const size = pizza.sizes.find((option) => option.size === item.size);
    const toppings = item.toppingCodes.flatMap((code) => {
      const topping = pizza.toppings.find((option) => option.code === code);
      return topping ? [localize(topping.name)] : [];
    });
    return [
      size && t('productOptions.sizeCm', { value: size.diameterCm }),
      item.dough && t(doughLabelKeys[item.dough]),
      ...toppings,
    ]
      .filter(Boolean)
      .join(' · ');
  };
}

export function CartPanel() {
  const t = useT();
  const { locale } = useLocale();
  const localize = useLocalize();
  const navigate = useNavigate();
  const titleId = useId();
  const open = useCartPanel((state) => state.open);
  const hide = useCartPanel((state) => state.hide);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remove = useCartStore((state) => state.remove);
  const summary = useCartSummary();
  const lineMeta = useLineMeta(summary.pizza);
  const isEmpty = summary.lines.length === 0;
  const isReady = !summary.isPending && !summary.isError;

  return (
    <Dialog
      open={open}
      onClose={hide}
      variant="panel"
      aria-labelledby={titleId}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="px-16 pt-16 pb-12 sm:px-24 sm:pt-24 sm:pb-20">
          <h2
            id={titleId}
            className="flex min-h-control-md items-center font-heading text-h3 text-primary"
          >
            {t('cart.title')}
          </h2>
        </div>
        {isEmpty ?
          <div className="flex flex-1 items-center justify-center px-16 pt-8 pb-16 sm:px-24 sm:pb-20">
            <EmptyState
              size="sm"
              headingLevel="h3"
              title={t('cart.empty.title')}
              description={t('cart.empty.description')}
              action={
                <Button
                  variant="secondary"
                  iconRight={ArrowRightIcon}
                  label={t('cart.empty.action')}
                  href="/menu"
                  onClick={hide}
                />
              }
            />
          </div>
        : <>
            <div className="flex min-h-0 flex-1 flex-col gap-16 overflow-y-auto px-16 pt-8 pb-16 sm:px-24 sm:pb-20">
              {summary.isError ?
                <Alert
                  tone="danger"
                  text={t('common.loadFailed')}
                  action={{ label: t('common.retry'), onClick: summary.retry }}
                />
              : <ul className="flex flex-col gap-16">
                  {summary.lines.map((line) =>
                    summary.isPending ?
                      <CartLine
                        key={line.key}
                        loading
                      />
                    : <CartLine
                        key={line.key}
                        name={line.product ? localize(line.product.name) : t('cart.unavailable')}
                        meta={line.product ? lineMeta(line) : t('cart.unavailableHint')}
                        image={line.product?.image?.thumb}
                        quantity={line.item.quantity}
                        total={line.total}
                        unavailable={!line.product}
                        onInc={() => setQuantity(line.key, line.item.quantity + 1)}
                        onDec={() =>
                          line.item.quantity > 1 ?
                            setQuantity(line.key, line.item.quantity - 1)
                          : remove(line.key)
                        }
                        onRemove={() => remove(line.key)}
                      />,
                  )}
                </ul>
              }
              {isReady && summary.untilFreeDelivery > 0 && (
                <Alert
                  tone="promo"
                  title={t('cart.upsell.title')}
                  text={t('cart.upsell.text', {
                    amount: formatPrice(summary.untilFreeDelivery, locale),
                  })}
                />
              )}
            </div>
            {isReady && (
              <div className="flex flex-col gap-12 rounded-t-lg bg-surface-2 p-16 sm:px-24 sm:pt-20 sm:pb-24">
                <dl className="flex flex-col gap-12">
                  <SummaryRow
                    label={t('cart.subtotal')}
                    value={formatPrice(summary.subtotal, locale)}
                  />
                  <SummaryRow
                    label={t('cart.delivery')}
                    value={
                      summary.deliveryFee > 0 ?
                        formatPrice(summary.deliveryFee, locale)
                      : t('cart.freeDelivery')
                    }
                  />
                </dl>
                <Divider />
                <dl>
                  <SummaryRow
                    kind="totalSm"
                    label={t('cart.total')}
                    value={formatPrice(summary.total, locale)}
                    className="pt-8"
                  />
                </dl>
                <Button
                  size="lg"
                  iconRight={ArrowRightIcon}
                  label={t('cart.checkout')}
                  full
                  onClick={() => {
                    hide();
                    void navigate('/checkout');
                  }}
                />
              </div>
            )}
          </>
        }
      </div>
    </Dialog>
  );
}
