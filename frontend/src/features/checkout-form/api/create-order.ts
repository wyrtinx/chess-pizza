import { useRef } from 'react';

import { useMutation } from '@tanstack/react-query';

import { api, unwrap, type components } from '@/shared/api';

export type CreateOrderBody = components['schemas']['CreateOrderDto'];
export type CreatedOrder = components['schemas']['OrderResponseDto'];

export function useCreateOrder() {
  const attempt = useRef<{ body: string; key: string } | null>(null);

  return useMutation({
    mutationFn: (body: CreateOrderBody) => {
      const serialized = JSON.stringify(body);
      if (attempt.current?.body !== serialized) {
        attempt.current = { body: serialized, key: crypto.randomUUID() };
      }
      return unwrap(
        api.POST('/api/v1/orders', {
          body,
          params: { header: { 'Idempotency-Key': attempt.current.key } },
        }),
      );
    },
    onSuccess: () => {
      attempt.current = null;
    },
  });
}
