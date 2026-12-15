import { useMeta } from '@/entities/meta';
import { ProductCard, useProducts, type Product } from '@/entities/product';
import { ArrowRightIcon } from '@/shared/assets/icons';
import { useLocale, useLocalize, useT } from '@/shared/i18n';
import { formatPrice, usePageTitle } from '@/shared/lib';
import { Alert, Button, Link, ProductImage, Skeleton, Stat, StepCard } from '@/shared/ui';
import { ProductDetail, useProductParam } from '@/widgets/product-detail';

const POPULAR_COUNT = 4;
const STEPS = ['order', 'bake', 'deliver'] as const;
const STAT_SKELETON_CAPTIONS = { eta: '14ch', freeDelivery: '22ch' };
const statsClasses = 'mt-24 flex flex-wrap gap-x-24 gap-y-16 lg:mt-40 lg:gap-x-32';

export function HomePage() {
  const t = useT();
  usePageTitle(t('common.siteName'));
  const { locale } = useLocale();
  const meta = useMeta();
  const products = useProducts();
  const productParam = useProductParam();
  const localize = useLocalize();

  const delivery = meta.data?.delivery;
  const popular = products.data?.slice(0, POPULAR_COUNT) ?? [];
  const heroProduct = products.data?.find((product) => product.category === 'PIZZA');
  const openProduct = (product: Product) => productParam.open(product.id);

  return (
    <>
      <div className="flex flex-col gap-section">
        <section className="grid gap-24 sm:grid-cols-2 sm:items-center sm:gap-32 lg:gap-48">
          <div className="flex flex-col">
            <h1 className="font-heading text-display text-primary">{t('home.hero.title')}</h1>
            <p className="mt-16 text-body-m text-body lg:mt-20 lg:text-body-l">
              {t('home.hero.lead')}
            </p>
            {delivery ?
              <dl className={statsClasses}>
                <Stat
                  value={t('home.hero.etaValue', { minutes: delivery.etaMinutes })}
                  caption={t('home.hero.etaCaption')}
                />
                <Stat
                  value={formatPrice(delivery.freeFrom, locale)}
                  caption={t('home.hero.freeDeliveryCaption')}
                />
              </dl>
            : <div className={statsClasses}>
                {[STAT_SKELETON_CAPTIONS.eta, STAT_SKELETON_CAPTIONS.freeDelivery].map((width) => (
                  <div
                    key={width}
                    className="flex flex-col gap-4"
                  >
                    <Skeleton
                      shape="text"
                      width="4ch"
                      height="1em"
                      className="text-stat"
                    />
                    <Skeleton
                      shape="text"
                      width={width}
                    />
                  </div>
                ))}
              </div>
            }
            <Button
              href="/menu"
              label={t('home.hero.cta')}
              iconRight={ArrowRightIcon}
              size="lg"
              full
              className="mt-24 sm:hidden"
            />
            <Button
              href="/menu"
              label={t('home.hero.cta')}
              iconRight={ArrowRightIcon}
              className="mt-24 self-start max-sm:hidden lg:mt-32"
            />
          </div>
          <ProductImage
            src={heroProduct?.image?.card}
            alt={heroProduct ? t('home.hero.imageAlt', { name: localize(heroProduct.name) }) : ''}
            hideCaption
            className="aspect-auto h-hero-image shadow-m"
          />
        </section>

        <section
          aria-labelledby="home-popular"
          className="flex flex-col gap-16 sm:gap-20 lg:gap-24"
        >
          <div className="flex items-baseline justify-between gap-12 sm:justify-start sm:gap-16">
            <h2
              id="home-popular"
              className="font-heading text-h2 text-primary"
            >
              {t('home.popular.title')}
            </h2>
            <Link
              href="/menu"
              label={t('home.popular.allMenu')}
              size="sm"
              className="whitespace-nowrap sm:text-body-s"
            />
          </div>
          {products.isError ?
            <Alert
              tone="danger"
              text={t('common.loadFailed')}
              action={{ label: t('common.retry'), onClick: () => void products.refetch() }}
            />
          : <ul
              aria-busy={products.isPending || undefined}
              className="grid grid-cols-products gap-grid"
            >
              {products.isPending ?
                Array.from({ length: POPULAR_COUNT }, (_, index) => (
                  <li
                    key={index}
                    className="flex"
                  >
                    <ProductCard
                      loading
                      className="flex-1"
                    />
                  </li>
                ))
              : popular.map((product) => (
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
                ))
              }
            </ul>
          }
        </section>

        <section aria-labelledby="home-steps">
          <h2
            id="home-steps"
            className="sr-only"
          >
            {t('home.steps.title')}
          </h2>
          <ol className="grid gap-16 sm:grid-cols-3 lg:gap-24">
            {STEPS.map((step, index) => (
              <StepCard
                key={step}
                number={index + 1}
                title={t(`home.steps.${step}.title`)}
                text={t(`home.steps.${step}.text`)}
              />
            ))}
          </ol>
        </section>
      </div>
      <ProductDetail
        productId={productParam.productId}
        onClose={productParam.close}
      />
    </>
  );
}
