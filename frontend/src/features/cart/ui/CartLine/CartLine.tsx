import type { ComponentProps } from 'react';

import { TrashIcon } from '@/shared/assets/icons';
import { useLocale, useT } from '@/shared/i18n';
import { cn, formatPrice } from '@/shared/lib';
import { Button, ProductImage, QtyStepper, Skeleton } from '@/shared/ui';

import { MAX_QUANTITY } from '../../model/cart-item';

type CartLineState =
  | { loading: true }
  | {
      loading?: false;
      name: string;
      meta?: string;
      image?: string;
      quantity: number;
      total?: number;
      unavailable?: boolean;
      onInc: () => void;
      onDec: () => void;
      onRemove: () => void;
    };

export type CartLineProps = Omit<ComponentProps<'li'>, 'children'> & CartLineState;

export function CartLine({ className, ...props }: CartLineProps) {
  const t = useT();
  const { locale } = useLocale();
  const root = cn('flex gap-16 rounded-md bg-surface-2 p-12', className);

  if (props.loading) {
    const { loading: _, ...rest } = props;
    return (
      <li
        aria-hidden
        className={root}
        {...rest}
      >
        <Skeleton
          shape="rect"
          className="size-cart-thumb shrink-0 bg-placeholder-stripe"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <div className="flex items-center text-title-m">
            <Skeleton
              shape="text"
              width="55%"
              className="bg-placeholder-stripe"
            />{' '}
          </div>
          <div className="flex h-control-md items-center">
            <Skeleton
              shape="text"
              width="35%"
              className="bg-placeholder-stripe"
            />
          </div>
        </div>
      </li>
    );
  }

  const {
    name,
    meta,
    image,
    quantity,
    total,
    unavailable,
    onInc,
    onDec,
    onRemove,
    loading: _,
    ...rest
  } = props;

  return (
    <li
      className={root}
      {...rest}
    >
      <ProductImage
        src={image}
        alt=""
        ratio="1:1"
        hideCaption
        className="size-cart-thumb shrink-0 rounded-md"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-title-m text-primary">{name}</p>
          {meta && <p className="text-body-2xs text-muted">{meta}</p>}
        </div>
        <div className="flex items-center gap-12">
          {!unavailable && (
            <QtyStepper
              qty={quantity}
              size="sm"
              tone="plain"
              min={0}
              max={MAX_QUANTITY}
              onDec={onDec}
              onInc={onInc}
            />
          )}
          {total !== undefined && !unavailable && (
            <span className="flex-1 text-right text-label-m text-primary">
              {formatPrice(total, locale)}
            </span>
          )}
          <Button
            variant="ghost"
            size="md"
            icon={TrashIcon}
            label={t('cart.remove', { name })}
            hideLabel
            onClick={onRemove}
            className="ml-auto"
          />
        </div>
      </div>
    </li>
  );
}
