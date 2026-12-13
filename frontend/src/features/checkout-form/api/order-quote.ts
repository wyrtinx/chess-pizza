import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { api, unwrap, type components } from '@/shared/api';

import type { Fulfillment } from '../model/checkout-schema';

export type OrderItemInput = components['schemas']['OrderItemInputDto'];
export type OrderQuote = components['schemas']['QuoteResponseDto'];
export type OrderLine = OrderQuote['items'][number];

export function useOrderQuote(items: OrderItemInput[] | undefined, fulfillment: Fulfillment) {
  return useQuery({
    queryKey: ['orders', 'quote', fulfillment, items],
    queryFn: ({ signal }) =>
      unwrap(
        api.POST('/api/v1/orders/quote', {
          body: { fulfillment, items: items ?? [] },
          signal,
        }),
      ),
    enabled: items !== undefined && items.length > 0,
    placeholderData: keepPreviousData,
  });
}
