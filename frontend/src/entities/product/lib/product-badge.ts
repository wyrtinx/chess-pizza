import type { Product } from '../api/products-query';

export type ProductBadge = 'hit' | 'new' | 'spicy';

export function getProductBadge(product: Product): ProductBadge | null {
  if (product.isHit) return 'hit';
  if (product.isNew) return 'new';
  if (product.spicyLevel > 0) return 'spicy';
  return null;
}
