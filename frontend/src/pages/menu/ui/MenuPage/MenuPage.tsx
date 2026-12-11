import { useCallback, useMemo } from 'react';

import { useLocation, useNavigate, useSearchParams } from 'react-router';

import { ProductCard, useProducts, type Product } from '@/entities/product';
import { applyMenuFilters, MenuToolbar, useMenuFilters } from '@/features/menu-filters';
import { RefreshIcon } from '@/shared/assets/icons';
import { useLocale, useT, type Locale } from '@/shared/i18n';
import { Alert, Button, EmptyState } from '@/shared/ui';
import { ProductDetail } from '@/widgets/product-detail';

const SKELETON_COUNT = 8;
const PRODUCT_PARAM = 'product';

function isOpenedInApp(state: unknown) {
  return typeof state === 'object' && state !== null && 'productOpenedInApp' in state;
}

function countForm(locale: Locale, count: number) {
  const form = new Intl.PluralRules(locale).select(count);
  return form === 'one' || form === 'few' || form === 'many' ? form : 'other';
}

export function MenuPage() {
  const t = useT();
  const { locale } = useLocale();
  const products = useProducts();
  const menu = useMenuFilters();
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const openedInApp = isOpenedInApp(location.state);

  const visible = useMemo(
    () => (products.data ? applyMenuFilters(products.data, menu.filters) : []),
    [products.data, menu.filters],
  );

  const openProduct = (product: Product) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set(PRODUCT_PARAM, product.id);
        return next;
      },
      { preventScrollReset: true, state: { productOpenedInApp: true } },
    );

  const closeProduct = useCallback(() => {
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

  const count = t(`menu.count.${countForm(locale, visible.length)}`, { count: visible.length });

  return (
    <>
      <title>{t('common.pageTitle', { page: t('menu.title') })}</title>
      <div className="flex flex-wrap items-baseline gap-x-12 sm:gap-x-16">
        <h1 className="font-heading text-h1 text-primary">{t('menu.title')}</h1>
        {products.isSuccess && (
          <output className="text-label-meta text-muted">
            {menu.isFiltered ? count : `${count} · ${t('menu.allAvailable')}`}
          </output>
        )}
      </div>
      <MenuToolbar
        filters={menu}
        className="mt-16 sm:mt-20"
      />
      <div className="mt-20 sm:mt-24">
        {products.isPending && (
          <ul
            aria-busy
            aria-label={t('common.loading')}
            className="grid grid-cols-products gap-grid"
          >
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li
                key={index}
                className="flex"
              >
                <ProductCard
                  loading
                  className="flex-1"
                />
              </li>
            ))}
          </ul>
        )}
        {products.isError && (
          <Alert
            tone="danger"
            text={t('common.loadFailed')}
            action={{ label: t('common.retry'), onClick: () => void products.refetch() }}
          />
        )}
        {products.isSuccess && visible.length === 0 && (
          <EmptyState
            size="md"
            title={t('menu.empty.title')}
            description={t('menu.empty.description')}
            action={
              menu.isFiltered && (
                <Button
                  variant="secondary"
                  icon={RefreshIcon}
                  label={t('menu.empty.reset')}
                  onClick={menu.reset}
                />
              )
            }
          />
        )}
        {visible.length > 0 && (
          <ul className="grid grid-cols-products gap-grid">
            {visible.map((product) => (
              <li
                key={product.id}
                className="flex"
              >
                <ProductCard
                  product={product}
                  onOpen={openProduct}
                  className="flex-1"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
      <ProductDetail
        productId={params.get(PRODUCT_PARAM)}
        onClose={closeProduct}
      />
    </>
  );
}
