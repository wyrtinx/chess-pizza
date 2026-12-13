import { useCallback, useEffect, useMemo, useState } from 'react';

import { useSearchParams } from 'react-router';

import {
  DEFAULT_FILTERS,
  parseMenuFilters,
  writeMenuFilters,
  type MenuCategory,
  type MenuFilters,
  type MenuSort,
} from './menu-filters';

const SEARCH_DEBOUNCE_MS = 300;

export function useMenuFilters() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseMenuFilters(params), [params]);

  const [search, setSearch] = useState(filters.query);
  const [syncedQuery, setSyncedQuery] = useState(filters.query);
  if (syncedQuery !== filters.query) {
    setSyncedQuery(filters.query);
    if (search.trim() !== filters.query) setSearch(filters.query);
  }

  const update = useCallback(
    (patch: Partial<MenuFilters>, replace = false) => {
      setParams(
        (current) => writeMenuFilters(current, { ...parseMenuFilters(current), ...patch }),
        {
          replace,
          preventScrollReset: true,
        },
      );
    },
    [setParams],
  );

  useEffect(() => {
    if (search.trim() === filters.query) return undefined;
    const timer = window.setTimeout(() => update({ query: search }, true), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [search, filters.query, update]);

  return {
    filters,
    search,
    isFiltered:
      filters.query !== DEFAULT_FILTERS.query ||
      filters.category !== DEFAULT_FILTERS.category ||
      filters.vegetarian !== DEFAULT_FILTERS.vegetarian,
    setSearch,
    clearSearch: () => {
      setSearch('');
      update({ query: '' }, true);
    },
    setCategory: (category: MenuCategory) => update({ category }),
    setVegetarian: (vegetarian: boolean) => update({ vegetarian }),
    setSort: (sort: MenuSort) => update({ sort }),
    reset: () => {
      setSearch('');
      update({ query: '', category: 'all', vegetarian: false });
    },
  };
}

export type MenuFiltersApi = ReturnType<typeof useMenuFilters>;
