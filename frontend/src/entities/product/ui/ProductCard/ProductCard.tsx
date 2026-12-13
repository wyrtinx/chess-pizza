import type { ComponentProps } from 'react';

import { FlameIcon, PlusIcon, SparklesIcon, StarIcon } from '@/shared/assets/icons';
import { useLocale, useLocalize, useT } from '@/shared/i18n';
import { cn, formatPrice } from '@/shared/lib';
import { Button, ProductImage, Skeleton, Tag, type TagProps } from '@/shared/ui';

import type { Product } from '../../api/products-query';
import { getProductBadge, type ProductBadge } from '../../lib/product-badge';

type ProductCardState =
  | { loading: true; product?: never; onOpen?: never }
  | { loading?: false; product: Product; onOpen: (product: Product) => void };

export type ProductCardProps = Omit<ComponentProps<'article'>, 'children'> & ProductCardState;

const badgeProps = {
  hit: { tone: 'hit', icon: StarIcon },
  new: { tone: 'sage', icon: SparklesIcon },
  spicy: { tone: 'red', icon: FlameIcon },
} satisfies Record<ProductBadge, Pick<TagProps, 'tone' | 'icon'>>;

export function ProductCard({ loading, product, onOpen, className, ...props }: ProductCardProps) {
  const t = useT();
  const localize = useLocalize();
  const { locale } = useLocale();

  if (loading) {
    return (
      <article
        aria-hidden
        className={cn('flex flex-col overflow-hidden rounded-lg bg-surface-2 shadow-xs', className)}
        {...props}
      >
        <Skeleton
          shape="rect"
          className="aspect-4/3 rounded-none bg-placeholder-stripe"
        />
        <div className="flex flex-1 flex-col justify-between px-20 pt-16 pb-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center text-title-l">
              <Skeleton
                shape="text"
                width="65%"
                className="bg-placeholder-stripe"
              />
              {' '}
            </div>
            <div className="flex items-center text-body-xs">
              <Skeleton
                shape="text"
                width="100%"
                className="bg-placeholder-stripe"
              />
              {' '}
            </div>
          </div>
          <div className="flex items-center justify-between pt-8">
            <Skeleton
              shape="text"
              width="28%"
              className="bg-placeholder-stripe"
            />
            <Skeleton
              shape="rect"
              width="45%"
              className="h-control-sm bg-placeholder-stripe"
            />
          </div>
        </div>
      </article>
    );
  }

  const name = localize(product.name);
  const badge = getProductBadge(product);
  const amount =
    product.weightGrams !== null ? t('product.weight', { value: product.weightGrams })
    : product.volumeMl !== null ? t('product.volume', { value: product.volumeMl })
    : null;

  return (
    <article
      className={cn('flex flex-col overflow-hidden rounded-lg bg-surface-2 shadow-xs', className)}
      {...props}
    >
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the add button is the keyboard path */}
      <div
        className="relative cursor-pointer"
        onClick={() => onOpen(product)}
      >
        <ProductImage
          src={product.image?.card}
          alt=""
          caption={t('product.photo', { name })}
          className="rounded-none"
        />
        {badge && (
          <Tag
            size="md"
            label={t(`product.badges.${badge}`)}
            {...badgeProps[badge]}
            className="absolute top-12 left-12"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between px-20 pt-16 pb-20">
        <div className="flex flex-col gap-8">
          <div className="flex items-baseline gap-8">
            <h2 className="min-w-0 flex-1 text-title-l text-primary">{name}</h2>
            {amount && <span className="shrink-0 text-label-meta text-muted">{amount}</span>}
          </div>
          {product.description && (
            <p className="text-body-xs text-secondary">{localize(product.description)}</p>
          )}
        </div>
        <div className="flex items-center justify-between gap-12 pt-8">
          <span className="font-heading text-h4 text-primary">
            {formatPrice(product.basePrice, locale)}
          </span>
          <Button
            size="sm"
            icon={PlusIcon}
            label={t('product.addToCart')}
            aria-label={t('product.addToCartNamed', { name })}
            onClick={() => onOpen(product)}
          />
        </div>
      </div>
    </article>
  );
}
