import { createBrowserRouter } from 'react-router';

import { HomePage } from '@/pages/home';

import { RootLayout } from './RootLayout/RootLayout';

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      {
        path: 'menu',
        lazy: { Component: async () => (await import('@/pages/menu')).MenuPage },
      },
      {
        path: 'checkout',
        lazy: { Component: async () => (await import('@/pages/checkout')).CheckoutPage },
      },
      {
        path: 'terms',
        lazy: { Component: async () => (await import('@/pages/terms')).TermsPage },
      },
      {
        path: '*',
        lazy: { Component: async () => (await import('@/pages/not-found')).NotFoundPage },
      },
    ],
  },
]);
