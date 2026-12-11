import { useMeta } from '@/entities/meta';
import { useProducts, type Product } from '@/entities/product';

import { getLineKey } from '../lib/line-key';
import { getUnitPrice } from '../lib/unit-price';
import type { CartItem } from './cart-item';
import { useCartStore } from './cart-store';

export interface CartLineView {
  key: string;
  item: CartItem;
  product: Product | undefined;
  total: number;
}

export function useCartCount() {
  return useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
}

export function useCartSummary() {
  const items = useCartStore((state) => state.items);
  const products = useProducts();
  const meta = useMeta();

  const lines: CartLineView[] = items.map((item) => {
    const product = products.data?.find((candidate) => candidate.id === item.productId);
    const total =
      product && meta.data ? getUnitPrice(product, item, meta.data.pizza) * item.quantity : 0;
    return { key: getLineKey(item), item, product, total };
  });

  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const delivery = meta.data?.delivery;
  const deliveryFee = !delivery || subtotal >= delivery.freeFrom ? 0 : delivery.fee;

  return {
    lines,
    isPending: items.length > 0 && (products.isPending || meta.isPending),
    isError: products.isError || meta.isError,
    retry: () => {
      if (products.isError) void products.refetch();
      if (meta.isError) void meta.refetch();
    },
    pizza: meta.data?.pizza,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    untilFreeDelivery: delivery && subtotal < delivery.freeFrom ? delivery.freeFrom - subtotal : 0,
  };
}
