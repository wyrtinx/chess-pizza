import { useState } from 'react';

import type { Dough, PizzaOptions, PizzaSize } from '@/entities/meta';

export function useProductOptions(pizza: PizzaOptions) {
  const [size, setSize] = useState<PizzaSize>(pizza.defaultSize);
  const [dough, setDough] = useState<Dough>(pizza.doughs[0]?.dough ?? 'TRADITIONAL');
  const [toppingCodes, setToppingCodes] = useState<string[]>([]);

  return {
    pizza,
    selection: { size, dough, toppingCodes },
    setSize,
    setDough,
    toggleTopping: (code: string) =>
      setToppingCodes((codes) =>
        codes.includes(code) ? codes.filter((item) => item !== code) : [...codes, code],
      ),
  };
}

export type ProductOptionsApi = ReturnType<typeof useProductOptions>;
