import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { getLineKey } from '../lib/line-key';
import { MAX_LINES, MAX_QUANTITY, type CartItem } from './cart-item';

export type AddToCartResult = 'added' | 'quantity-limit' | 'lines-limit';

interface CartState {
  items: CartItem[];
  add: (item: CartItem) => AddToCartResult;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) => {
        const { items } = get();
        const key = getLineKey(item);
        const existing = items.find((line) => getLineKey(line) === key);
        if (existing) {
          if (existing.quantity + item.quantity > MAX_QUANTITY) return 'quantity-limit';
          set({
            items: items.map((line) =>
              line === existing ? { ...line, quantity: line.quantity + item.quantity } : line,
            ),
          });
          return 'added';
        }
        if (items.length >= MAX_LINES) return 'lines-limit';
        set({ items: [...items, { ...item, toppingCodes: item.toppingCodes.toSorted() }] });
        return 'added';
      },
      setQuantity: (key, quantity) =>
        set(({ items }) => ({
          items: items.map((line) =>
            getLineKey(line) === key ?
              { ...line, quantity: Math.min(Math.max(quantity, 1), MAX_QUANTITY) }
            : line,
          ),
        })),
      remove: (key) =>
        set(({ items }) => ({ items: items.filter((line) => getLineKey(line) !== key) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'chess-pizza:cart',
      version: 1,
      partialize: ({ items }) => ({ items }),
    },
  ),
);
