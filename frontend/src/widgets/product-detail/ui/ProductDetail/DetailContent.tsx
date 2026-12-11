import { useState } from 'react';

import type { PizzaOptions } from '@/entities/meta';
import type { Product } from '@/entities/product';
import { getUnitPrice, MAX_QUANTITY, useCartPanel, useCartStore } from '@/features/cart';
import { ProductOptions, useProductOptions } from '@/features/product-options';
import { BagIcon } from '@/shared/assets/icons';
import { useLocale, useLocalize, useT } from '@/shared/i18n';
import { formatPrice } from '@/shared/lib';
import { Button, ProductImage, QtyStepper, useToast } from '@/shared/ui';

import { DetailLayout } from './DetailLayout';

interface DetailContentProps {
  product: Product;
  pizza: PizzaOptions;
  titleId: string;
  onClose: () => void;
}

export function DetailContent({ product, pizza, titleId, onClose }: DetailContentProps) {
  const t = useT();
  const { locale } = useLocale();
  const localize = useLocalize();
  const toast = useToast();
  const addToCart = useCartStore((state) => state.add);
  const showCart = useCartPanel((state) => state.show);
  const options = useProductOptions(pizza);
  const [quantity, setQuantity] = useState(1);

  const name = localize(product.name);
  const isPizza = product.category === 'PIZZA';
  const selection = isPizza ? options.selection : { toppingCodes: [] };
  const total = getUnitPrice(product, selection, pizza) * quantity;
  const caption = t('product.photo', { name });

  const handleAdd = () => {
    const result = addToCart({ productId: product.id, ...selection, quantity });
    if (result === 'added') {
      onClose();
      showCart();
      return;
    }
    toast.show({
      tone: 'error',
      message: t(
        result === 'quantity-limit' ? 'productDetail.quantityLimit' : 'productDetail.linesLimit',
      ),
    });
  };

  return (
    <DetailLayout
      desktopMedia={
        <ProductImage
          src={product.image?.detail}
          alt=""
          ratio="4:5"
          caption={caption}
          className="aspect-auto h-full rounded-none"
        />
      }
      mobileMedia={
        <ProductImage
          src={product.image?.card}
          alt=""
          caption={caption}
        />
      }
      info={
        <>
          <div className="sm:pr-40 flex flex-col gap-12">
            <h2
              id={titleId}
              className="font-heading text-h3 text-primary"
            >
              {name}
            </h2>
            {product.description && (
              <p className="text-body-s text-secondary">{localize(product.description)}</p>
            )}
          </div>
          {isPizza && <ProductOptions options={options} />}
        </>
      }
      footer={
        <>
          <QtyStepper
            qty={quantity}
            size="md"
            tone="bordered"
            min={1}
            max={MAX_QUANTITY}
            onDec={() => setQuantity((value) => Math.max(value - 1, 1))}
            onInc={() => setQuantity((value) => Math.min(value + 1, MAX_QUANTITY))}
          />
          <Button
            variant="primary"
            size="lg"
            icon={BagIcon}
            label={t('productDetail.addToCartTotal', { total: formatPrice(total, locale) })}
            onClick={handleAdd}
            className="flex-1"
          />
        </>
      }
    />
  );
}
