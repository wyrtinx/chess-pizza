import { createBrowserRouter } from 'react-router';

import { CheckoutPage } from '@/pages/checkout';
import { HomePage } from '@/pages/home';
import { MenuPage } from '@/pages/menu';
import { NotFoundPage } from '@/pages/not-found';
import { TermsPage } from '@/pages/terms';

import { RootLayout } from './RootLayout/RootLayout';

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'menu', Component: MenuPage },
      { path: 'checkout', Component: CheckoutPage },
      { path: 'terms', Component: TermsPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
