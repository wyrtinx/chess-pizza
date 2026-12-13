import { QueryClient } from '@tanstack/react-query';

import { isApiError, type ApiError } from '@/shared/api';

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: ApiError;
  }
}

const MAX_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60_000,
      retry: (failureCount, error) =>
        failureCount < MAX_RETRIES && !(isApiError(error) && error.isClientError),
    },
  },
});
