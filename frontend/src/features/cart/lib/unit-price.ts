import type { PizzaOptions } from '@/entities/meta';
import type { Product } from '@/entities/product';

import type { CartSelection } from '../model/cart-item';

export function getUnitPrice(product: Product, selection: CartSelection, pizza: PizzaOptions) {
  if (product.category !== 'PIZZA') return product.basePrice;
  const size = pizza.sizes.find((option) => option.size === selection.size)?.priceDelta ?? 0;
  const dough = pizza.doughs.find((option) => option.dough === selection.dough)?.priceDelta ?? 0;
  const toppings = selection.toppingCodes.reduce(
    (sum, code) => sum + (pizza.toppings.find((topping) => topping.code === code)?.price ?? 0),
    0,
  );
  return product.basePrice + size + dough + toppings;
}
