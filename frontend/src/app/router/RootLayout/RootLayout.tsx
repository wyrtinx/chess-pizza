import { Outlet, ScrollRestoration } from 'react-router';

import { useT } from '@/shared/i18n';
import { CartPanel } from '@/widgets/cart-panel';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

export function RootLayout() {
  const t = useT();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only rounded-sm bg-page px-16 py-8 text-label-m text-primary shadow-focus-ring focus-visible:not-sr-only focus-visible:fixed focus-visible:top-8 focus-visible:left-8 focus-visible:z-50"
      >
        {t('common.skipToContent')}
      </a>
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-content flex-1 flex-col px-gutter pt-24 pb-section outline-none sm:pt-section"
      >
        <Outlet />
      </main>
      <Footer />
      <CartPanel />
      <ScrollRestoration />
    </div>
  );
}
