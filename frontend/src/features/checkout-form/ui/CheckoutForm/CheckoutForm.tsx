import type { ComponentProps } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm, useWatch } from 'react-hook-form';

import { pizzeriasQuery } from '@/entities/pizzeria';
import { productsQuery } from '@/entities/product';
import { isApiError } from '@/shared/api';
import { useLocale, useT } from '@/shared/i18n';
import { cn, formatPrice, normalizePhone, usePendingIndicator } from '@/shared/lib';
import { useToast } from '@/shared/ui';

import { useCreateOrder, type CreatedOrder, type CreateOrderBody } from '../../api/create-order';
import { useOrderQuote, type OrderItemInput } from '../../api/order-quote';
import { checkoutDefaults, checkoutSchema, type CheckoutField } from '../../model/checkout-schema';
import { CheckoutBar } from '../CheckoutBar/CheckoutBar';
import { ContactsSection } from '../ContactsSection/ContactsSection';
import { DeliverySection } from '../DeliverySection/DeliverySection';
import { OrderSummary } from '../OrderSummary/OrderSummary';
import { PaymentSection } from '../PaymentSection/PaymentSection';

const serverFields: Partial<Record<string, CheckoutField>> = {
  name: 'name',
  phone: 'phone',
  address: 'address',
  pizzeriaId: 'pizzeriaId',
  courierComment: 'comment',
};

export interface CheckoutFormProps extends Omit<ComponentProps<'form'>, 'children' | 'onSubmit'> {
  items: OrderItemInput[] | undefined;
  onOrdered: (order: CreatedOrder) => void;
}

export function CheckoutForm({ items, onOrdered, className, ...props }: CheckoutFormProps) {
  const t = useT();
  const { locale } = useLocale();
  const toast = useToast();
  const queryClient = useQueryClient();
  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: checkoutDefaults,
  });
  const fulfillment = useWatch({ control: form.control, name: 'fulfillment' });
  const quote = useOrderQuote(items, fulfillment);
  const createOrder = useCreateOrder();
  const quoteStale = usePendingIndicator(quote.isPlaceholderData);

  const { isSubmitted, errors } = form.formState;
  const showError = isSubmitted && Object.keys(errors).length > 0;
  const submitting = createOrder.isPending;

  const showServerErrors = (error: unknown) => {
    if (!isApiError(error)) {
      toast.show({ tone: 'error', message: t('checkout.errors.submit') });
      return;
    }
    if (error.code === 'PIZZERIA_NOT_FOUND') {
      void queryClient.invalidateQueries({ queryKey: pizzeriasQuery.queryKey });
      form.setError('pizzeriaId', { type: 'server' }, { shouldFocus: true });
      return;
    }
    const fields = error.details.flatMap((detail) => {
      const field = serverFields[detail.field];
      return field ? [field] : [];
    });
    if (error.code === 'VALIDATION_FAILED' && fields.length > 0) {
      fields.forEach((field, index) =>
        form.setError(field, { type: 'server' }, { shouldFocus: index === 0 }),
      );
      return;
    }
    if (error.code.startsWith('CART_') || error.code === 'PRODUCT_OPTIONS_INVALID') {
      void queryClient.invalidateQueries({ queryKey: productsQuery.queryKey });
      toast.show({ tone: 'error', message: t('checkout.errors.cart') });
      return;
    }
    toast.show({ tone: 'error', message: t('checkout.errors.submit') });
  };

  const submit = form.handleSubmit(async (values) => {
    if (!items?.length || submitting) return;
    const body: CreateOrderBody = {
      fulfillment: values.fulfillment,
      items,
      name: values.name.trim(),
      phone: normalizePhone(values.phone) ?? values.phone,
      ...(values.fulfillment === 'DELIVERY' ?
        { address: values.address.trim(), courierComment: values.comment.trim() || undefined }
      : { pizzeriaId: values.pizzeriaId }),
    };
    try {
      onOrdered(await createOrder.mutateAsync(body));
    } catch (error) {
      showServerErrors(error);
    }
  });

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={(event) => void submit(event)}
        className={cn('flex flex-col gap-16 lg:flex-row lg:items-start lg:gap-24', className)}
        {...props}
      >
        <div className="flex min-w-0 flex-col gap-16 lg:flex-1">
          <ContactsSection />
          <DeliverySection />
          <PaymentSection />
        </div>
        <OrderSummary
          quote={quote.data}
          stale={quoteStale}
          fulfillment={fulfillment}
          isError={quote.isError}
          onRetry={() => void quote.refetch()}
          submitting={submitting}
          showError={showError}
          className="lg:sticky lg:top-below-header lg:w-checkout-summary lg:shrink-0"
        />
        <CheckoutBar
          total={quote.data && !quoteStale ? formatPrice(quote.data.total, locale) : undefined}
          submitting={submitting}
          showError={showError}
          className="-mx-gutter -mb-section sm:hidden"
        />
      </form>
    </FormProvider>
  );
}
