import { Outlet, ScrollRestoration } from 'react-router';

export function RootLayout() {
  return (
    <>
      <main
        id="main"
        className="mx-auto max-w-content px-gutter py-section"
      >
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  );
}
