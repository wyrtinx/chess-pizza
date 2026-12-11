export const menuCategories = ['all', 'pizza', 'drink', 'dessert'] as const;
export const menuSorts = ['popular', 'new', 'price-asc', 'price-desc', 'spicy'] as const;

export type MenuCategory = (typeof menuCategories)[number];
export type MenuSort = (typeof menuSorts)[number];

export interface MenuFilters {
  query: string;
  category: MenuCategory;
  vegetarian: boolean;
  sort: MenuSort;
}

export const DEFAULT_FILTERS: MenuFilters = {
  query: '',
  category: 'all',
  vegetarian: false,
  sort: 'popular',
};

function pick<T extends string>(values: readonly T[], value: string | null, fallback: T): T {
  return values.find((item) => item === value) ?? fallback;
}

export function parseMenuFilters(params: URLSearchParams): MenuFilters {
  return {
    query: params.get('q')?.trim() ?? DEFAULT_FILTERS.query,
    category: pick(menuCategories, params.get('category'), DEFAULT_FILTERS.category),
    vegetarian: params.get('veg') === '1',
    sort: pick(menuSorts, params.get('sort'), DEFAULT_FILTERS.sort),
  };
}

export function writeMenuFilters(params: URLSearchParams, filters: MenuFilters) {
  const next = new URLSearchParams(params);
  const set = (key: string, value: string | null) => {
    if (value === null) next.delete(key);
    else next.set(key, value);
  };
  set('q', filters.query.trim() || null);
  set('category', filters.category === DEFAULT_FILTERS.category ? null : filters.category);
  set('veg', filters.vegetarian ? '1' : null);
  set('sort', filters.sort === DEFAULT_FILTERS.sort ? null : filters.sort);
  return next;
}
