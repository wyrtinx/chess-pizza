import type { Dough, PizzaSize } from '@/entities/meta';

export interface CartItem {
  productId: string;
  size?: PizzaSize;
  dough?: Dough;
  toppingCodes: string[];
  quantity: number;
}

export type CartSelection = Omit<CartItem, 'productId' | 'quantity'>;

export const MAX_QUANTITY = 99;
export const MAX_LINES = 30;
