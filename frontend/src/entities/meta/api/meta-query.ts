import { queryOptions, useQuery } from '@tanstack/react-query';

import { api, unwrap, type components } from '@/shared/api';

export type Meta = components['schemas']['MetaResponseDto'];
export type PizzaOptions = Meta['pizza'];
export type PizzaSize = components['schemas']['PizzaSize'];
export type Dough = components['schemas']['Dough'];
export type Topping = PizzaOptions['toppings'][number];

export const metaQuery = queryOptions({
  queryKey: ['meta'],
  queryFn: ({ signal }) => unwrap(api.GET('/api/v1/meta', { signal })),
  staleTime: Infinity,
});

export function useMeta() {
  return useQuery(metaQuery);
}
