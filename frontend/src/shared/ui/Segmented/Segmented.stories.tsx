import { useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { CakeIcon, CupIcon, GridIcon, PizzaIcon } from '../../assets/icons';
import { Segmented, type SegmentedOption, type SegmentedProps } from './Segmented';

const SIZES = ['sm', 'md', 'lg'] as const;
const TONES = ['light', 'dark'] as const;
const VARIANTS = ['accent', 'subtle'] as const;

const CATEGORIES: SegmentedOption[] = [
  { value: 'all', label: 'Усі' },
  { value: 'pizza', label: 'Піца' },
  { value: 'drinks', label: 'Напої' },
  { value: 'desserts', label: 'Десерти' },
];

const CATEGORIES_WITH_ICONS: SegmentedOption[] = [
  { value: 'all', label: 'Усі', icon: GridIcon },
  { value: 'pizza', label: 'Піца', icon: PizzaIcon },
  { value: 'drinks', label: 'Напої', icon: CupIcon },
  { value: 'desserts', label: 'Десерти', icon: CakeIcon },
];

const PIZZA_SIZES: SegmentedOption[] = [
  { value: '25', label: '25 см' },
  { value: '30', label: '30 см' },
  { value: '35', label: '35 см' },
];

const DOUGH: SegmentedOption[] = [
  { value: 'traditional', label: 'традиційне' },
  { value: 'thin', label: 'тонке' },
];

const DELIVERY: SegmentedOption[] = [
  { value: 'courier', label: 'Курʼєром' },
  { value: 'pickup', label: 'Самовивіз · −5 %' },
];

const LANGUAGES: SegmentedOption[] = [
  { value: 'uk', label: 'УКР' },
  { value: 'en', label: 'EN' },
];

const OPTION_SETS = {
  categories: CATEGORIES,
  categoriesWithIcons: CATEGORIES_WITH_ICONS,
  pizzaSizes: PIZZA_SIZES,
  delivery: DELIVERY,
};

function Interactive({ value: initialValue, onChange, ...props }: SegmentedProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <Segmented
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

const meta = preview.meta({
  title: 'Molecules/Segmented',
  component: Segmented,
  args: {
    options: CATEGORIES,
    value: 'all',
    onChange: fn(),
    'aria-label': 'Категорії',
    size: 'md',
    tone: 'light',
    variant: 'accent',
    full: false,
  },
  argTypes: {
    options: { control: 'select', options: Object.keys(OPTION_SETS), mapping: OPTION_SETS },
    size: { control: 'inline-radio', options: SIZES },
    tone: { control: 'inline-radio', options: TONES },
    variant: { control: 'inline-radio', options: VARIANTS },
  },
  render: (args) => (
    <Interactive
      key={`${args.options.map((option) => option.value).join()}:${args.value}`}
      {...args}
    />
  ),
});

export const Default = meta.story({});

export const Variants = meta.story({
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex flex-col gap-24">
      {SIZES.map((size) => (
        <div
          key={size}
          className="flex flex-wrap items-center gap-16"
        >
          {TONES.map((tone) => (
            <Interactive
              key={tone}
              options={CATEGORIES}
              value="all"
              onChange={fn()}
              aria-label="Категорії"
              size={size}
              tone={tone}
            />
          ))}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-16">
        <Interactive
          options={PIZZA_SIZES}
          value="30"
          onChange={fn()}
          aria-label="Розмір"
          tone="dark"
          variant="subtle"
        />
        <Interactive
          options={DOUGH}
          value="traditional"
          onChange={fn()}
          aria-label="Тісто"
          tone="dark"
          variant="subtle"
        />
        <Interactive
          options={LANGUAGES}
          value="uk"
          onChange={fn()}
          aria-label="Мова"
          size="sm"
          tone="dark"
        />
      </div>
      <div className="flex flex-wrap items-center gap-16">
        {SIZES.map((size) => (
          <Interactive
            key={size}
            options={CATEGORIES_WITH_ICONS}
            value="pizza"
            onChange={fn()}
            aria-label="Категорії"
            size={size}
          />
        ))}
      </div>
      <Interactive
        options={PIZZA_SIZES}
        value="30"
        onChange={fn()}
        aria-label="Розмір"
        tone="dark"
        variant="subtle"
        full
      />
      <Interactive
        options={DELIVERY}
        value="courier"
        onChange={fn()}
        aria-label="Спосіб отримання"
        full
      />
    </div>
  ),
});
