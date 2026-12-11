import { useCallback } from 'react';

import { useLocation, useNavigate, useSearchParams } from 'react-router';

const PRODUCT_PARAM = 'product';

function isOpenedInApp(state: unknown) {
  return typeof state === 'object' && state !== null && 'productOpenedInApp' in state;
}

export function useProductParam() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const openedInApp = isOpenedInApp(location.state);

  const open = useCallback(
    (productId: string) =>
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          next.set(PRODUCT_PARAM, productId);
          return next;
        },
        { preventScrollReset: true, state: { productOpenedInApp: true } },
      ),
    [setParams],
  );

  const close = useCallback(() => {
    if (openedInApp) {
      void navigate(-1);
      return;
    }
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete(PRODUCT_PARAM);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }, [openedInApp, navigate, setParams]);

  return { productId: params.get(PRODUCT_PARAM), open, close };
}
