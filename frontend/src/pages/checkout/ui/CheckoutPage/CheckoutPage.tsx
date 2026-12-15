import { useNavigate } from 'react-router';

import { useCartStore, useCartSummary, type CartItem } from '@/features/cart';
import { CheckoutForm, type CreatedOrder, type OrderItemInput } from '@/features/checkout-form';
import { ArrowRightIcon } from '@/shared/assets/icons';
import { useT } from '@/shared/i18n';
import { usePageTitle } from '@/shared/lib';
import { Alert, Button, EmptyState, Link, useToast } from '@/shared/ui';

function toOrderItem({ productId, size, dough, toppingCodes, quantity }: CartItem): OrderItemInput {
  return {
    productId,
    size,
    dough,
    toppingCodes: toppingCodes.length > 0 ? toppingCodes : undefined,
    quantity,
  };
}

export function CheckoutPage() {
  const t = useT();
  usePageTitle(t('common.pageTitle', { page: t('checkout.title') }));
  const navigate = useNavigate();
  const toast = useToast();
  const clearCart = useCartStore((state) => state.clear);
  const summary = useCartSummary();

  const available = summary.lines.filter((line) => line.product);
  const isLoaded = !summary.isPending && !summary.isError;
  const isEmpty = summary.lines.length === 0 || (isLoaded && available.length === 0);
  const hasUnavailable = isLoaded && available.length < summary.lines.length;

  const handleOrdered = (order: CreatedOrder) => {
    toast.show({ tone: 'success', message: t('checkout.placed', { number: order.number }) });
    void Promise.resolve(navigate('/')).then(clearCart);
  };

  return (
    <>
      <Link
        href="/menu"
        size="sm"
        label={t('checkout.backToMenu')}
        className="self-start"
      />
      <h1 className="mt-16 font-heading text-h1 text-primary sm:mt-12">{t('checkout.heading')}</h1>
      <div className="mt-16 flex flex-col gap-16 sm:mt-24">
        {summary.isError && (
          <Alert
            tone="danger"
            text={t('common.loadFailed')}
            action={{ label: t('common.retry'), onClick: summary.retry }}
          />
        )}
        {isEmpty && !summary.isError && (
          <EmptyState
            size="md"
            headingLevel="h2"
            title={t('cart.empty.title')}
            description={t('cart.empty.description')}
            action={
              <Button
                variant="secondary"
                iconRight={ArrowRightIcon}
                label={t('cart.empty.action')}
                href="/menu"
              />
            }
            className="self-center"
          />
        )}
        {!isEmpty && !summary.isError && (
          <>
            {hasUnavailable && (
              <Alert
                tone="info"
                text={t('checkout.unavailable')}
              />
            )}
            <CheckoutForm
              items={isLoaded ? available.map((line) => toOrderItem(line.item)) : undefined}
              onOrdered={handleOrdered}
            />
          </>
        )}
      </div>
    </>
  );
}
