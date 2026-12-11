import type { Product, ProductCategory } from '@/entities/product';

import type { MenuCategory, MenuFilters, MenuSort } from '../model/menu-filters';

const categoryMap = {
  pizza: 'PIZZA',
  drink: 'DRINK',
  dessert: 'DESSERT',
} satisfies Record<Exclude<MenuCategory, 'all'>, ProductCategory>;

const comparators = {
  popular: (a, b) => b.popularity - a.popularity,
  new: (a, b) => Number(b.isNew) - Number(a.isNew) || b.createdAt.localeCompare(a.createdAt),
  'price-asc': (a, b) => a.basePrice - b.basePrice,
  'price-desc': (a, b) => b.basePrice - a.basePrice,
  spicy: (a, b) => b.spicyLevel - a.spicyLevel,
} satisfies Record<MenuSort, (a: Product, b: Product) => number>;

function normalize(text: string) {
  return text.toLocaleLowerCase('uk').replaceAll('ʼ', "'").replaceAll('’', "'");
}

function matchesQuery(product: Product, query: string) {
  const haystack = [
    product.name.uk,
    product.name.en,
    product.description?.uk,
    product.description?.en,
  ]
    .filter(Boolean)
    .join(' ');
  return normalize(haystack).includes(normalize(query));
}

export function applyMenuFilters(products: readonly Product[], filters: MenuFilters) {
  return products
    .filter(
      (product) =>
        (filters.category === 'all' || product.category === categoryMap[filters.category]) &&
        (!filters.vegetarian || product.isVegetarian) &&
        (filters.query === '' || matchesQuery(product, filters.query)),
    )
    .toSorted(comparators[filters.sort]);
}
