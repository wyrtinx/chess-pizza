import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router/dom';

import { I18nProvider } from '@/shared/i18n';
import { ToastProvider } from '@/shared/ui';

import { queryClient } from './providers/query-client';
import { router } from './router/router';

export function App() {
  return (
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </QueryClientProvider>
    </I18nProvider>
  );
}
