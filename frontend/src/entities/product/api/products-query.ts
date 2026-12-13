import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';

import { api, unwrap, type components } from '@/shared/api';

export type Product = components['schemas']['ProductResponseDto'];
export type ProductCategory = components['schemas']['ProductCategory'];

export const productsQuery = queryOptions({
  queryKey: ['products'],
  queryFn: ({ signal }) => unwrap(api.GET('/api/v1/products', { signal })),
});

export function productQuery(id: string) {
  return queryOptions({
    queryKey: ['products', id],
    queryFn: ({ signal }) =>
      unwrap(api.GET('/api/v1/products/{id}', { params: { path: { id } }, signal })),
  });
}

export function useProducts() {
  return useQuery(productsQuery);
}

export function useProduct(id: string) {
  const queryClient = useQueryClient();
  return useQuery({
    ...productQuery(id),
    initialData: () =>
      queryClient.getQueryData(productsQuery.queryKey)?.find((product) => product.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(productsQuery.queryKey)?.dataUpdatedAt,
  });
}
