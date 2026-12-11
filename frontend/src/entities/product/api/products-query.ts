import { queryOptions, useQuery } from '@tanstack/react-query';

import { api, unwrap, type components } from '@/shared/api';

export type Product = components['schemas']['ProductResponseDto'];
export type ProductCategory = components['schemas']['ProductCategory'];

export const productsQuery = queryOptions({
  queryKey: ['products'],
  queryFn: ({ signal }) => unwrap(api.GET('/api/v1/products', { signal })),
});

export function useProducts() {
  return useQuery(productsQuery);
}
