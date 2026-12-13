import type { ComponentProps } from 'react';

import { CheckIcon, LeafIcon, SlidersIcon } from '@/shared/assets/icons';
import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib';
import { Button, SearchField, Segmented, SelectField } from '@/shared/ui';

import { menuCategories, menuSorts, type MenuSort } from '../../model/menu-filters';
import type { MenuFiltersApi } from '../../model/use-menu-filters';

export type MenuToolbarProps = Omit<ComponentProps<'div'>, 'children'> & {
  filters: MenuFiltersApi;
};

const sortKeys = {
  popular: ['menu.sort.popular', 'menu.sort.popularShort'],
  new: ['menu.sort.new', 'menu.sort.newShort'],
  'price-asc': ['menu.sort.priceAsc', 'menu.sort.priceAscShort'],
  'price-desc': ['menu.sort.priceDesc', 'menu.sort.priceDescShort'],
  spicy: ['menu.sort.spicy', 'menu.sort.spicyShort'],
} as const satisfies Record<MenuSort, readonly [string, string]>;

export function MenuToolbar({ filters, className, ...props }: MenuToolbarProps) {
  const t = useT();
  const { vegetarian, sort, category } = filters.filters;

  const sortOptions = menuSorts.map((value) => {
    const [label, shortLabel] = sortKeys[value];
    return { value, label: t(label), shortLabel: t(shortLabel) };
  });
  const categoryOptions = menuCategories.map((value) => ({
    value,
    label: t(`menu.categories.${value}`),
  }));

  return (
    <div
      className={cn('flex flex-col gap-12 sm:gap-16', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-8 sm:flex-nowrap sm:gap-12">
        <SearchField
          value={filters.search}
          onChange={filters.setSearch}
          onClear={filters.clearSearch}
          placeholder={t('menu.search')}
          aria-label={t('menu.search')}
          className="basis-full sm:min-w-0 sm:flex-1 sm:basis-0"
        />
        <Button
          variant={vegetarian ? 'sage' : 'outline'}
          icon={vegetarian ? CheckIcon : LeafIcon}
          label={t('menu.vegetarian')}
          aria-pressed={vegetarian}
          onClick={() => filters.setVegetarian(!vegetarian)}
        />
        <SelectField
          label={t('menu.sortLabel')}
          hideLabel
          icon={SlidersIcon}
          options={sortOptions}
          value={sort}
          onChange={filters.setSort}
          className="min-w-0 flex-1 sm:w-menu-sort sm:flex-initial"
        />
      </div>
      <Segmented
        options={categoryOptions}
        value={category}
        onChange={filters.setCategory}
        aria-label={t('menu.categoriesLabel')}
        size="md"
        className="self-start sm:hidden"
      />
      <Segmented
        options={categoryOptions}
        value={category}
        onChange={filters.setCategory}
        aria-label={t('menu.categoriesLabel')}
        size="lg"
        className="self-start max-sm:hidden"
      />
    </div>
  );
}
