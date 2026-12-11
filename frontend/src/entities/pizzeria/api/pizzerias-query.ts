import { queryOptions, useQuery } from '@tanstack/react-query';

import { api, unwrap, type components } from '@/shared/api';

export type Pizzeria = components['schemas']['PizzeriaResponseDto'];

export const pizzeriasQuery = queryOptions({
  queryKey: ['pizzerias'],
  queryFn: ({ signal }) => unwrap(api.GET('/api/v1/pizzerias', { signal })),
  staleTime: Infinity,
});

export function usePizzerias() {
  return useQuery(pizzeriasQuery);
}
