import type { CartItem } from '../model/cart-item';

export function getLineKey(item: Omit<CartItem, 'quantity'>) {
  return [
    item.productId,
    item.size ?? '',
    item.dough ?? '',
    item.toppingCodes.toSorted().join(','),
  ].join('|');
}
