import { doughLabelKeys, useMeta } from '@/entities/meta';
import { useProducts } from '@/entities/product';
import { useLocalize, useT } from '@/shared/i18n';

import type { OrderLine } from '../api/order-quote';

export function useLineMeta() {
  const t = useT();
  const localize = useLocalize();
  const meta = useMeta();
  const products = useProducts();

  return (line: OrderLine) => {
    if (line.category !== 'PIZZA') {
      const product = products.data?.find((candidate) => candidate.id === line.productId);
      if (product?.weightGrams != null) return t('product.weight', { value: product.weightGrams });
      if (product?.volumeMl != null) return t('product.volume', { value: product.volumeMl });
      return undefined;
    }
    const size = meta.data?.pizza.sizes.find((option) => option.size === line.size);
    return [
      size && t('productOptions.sizeCm', { value: size.diameterCm }),
      line.dough && t(doughLabelKeys[line.dough]),
      ...line.toppings.map((topping) => localize(topping.name)),
    ]
      .filter(Boolean)
      .join(' · ');
  };
}
