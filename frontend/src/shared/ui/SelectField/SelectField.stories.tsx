import { useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { ClockIcon, PinIcon, SlidersIcon } from '../../assets/icons';
import { SelectField, type SelectFieldOption, type SelectFieldProps } from './SelectField';

const SIZES = ['md', 'sm'] as const;
const STATES = ['default', 'filled', 'error', 'disabled'] as const;
const ICONS = {
  none: undefined,
  pin: PinIcon,
  clock: ClockIcon,
  sliders: SlidersIcon,
};

const LABEL = 'назва поля';
const PLACEHOLDER = 'Оберіть варіант';
const HELPER = 'Допоміжний текст';
const ERROR = 'Текст помилки';

const PIZZERIAS: SelectFieldOption[] = [
  { value: 'khreshchatyk', label: 'Хрещатик, 20' },
  { value: 'sahaidachnoho', label: 'Сагайдачного, 12' },
  { value: 'lesi-ukrainky', label: 'Лесі Українки, 8' },
];

const TIMES: SelectFieldOption[] = [
  { value: 'asap', label: 'Якнайшвидше' },
  ...Array.from({ length: 11 }, (_, index) => {
    const hour = 13 + index;
    return { value: `${hour}:00`, label: `До ${hour}:00` };
  }),
];

const SORT_ORDERS: SelectFieldOption[] = [
  { value: 'popular', label: 'Спочатку популярні', shortLabel: 'Популярні' },
  { value: 'new', label: 'Спочатку новинки', shortLabel: 'Новинки' },
  { value: 'price-asc', label: 'Ціна: за зростанням', shortLabel: 'Дешевші' },
  { value: 'price-desc', label: 'Ціна: за спаданням', shortLabel: 'Дорожчі' },
  { value: 'spicy', label: 'Спочатку гострі', shortLabel: 'Гострі' },
];

const OPTION_SETS = { pizzerias: PIZZERIAS, times: TIMES, sortOrders: SORT_ORDERS };

function Interactive({ value: initialValue, onChange, ...props }: SelectFieldProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <SelectField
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
  title: 'Molecules/SelectField',
  component: SelectField,
  parameters: { layout: 'padded' },
  args: {
    label: 'піцерія',
    options: PIZZERIAS,
    onChange: fn(),
    placeholder: PLACEHOLDER,
    size: 'md',
    disabled: false,
    hideLabel: false,
  },
  argTypes: {
    label: { control: 'text' },
    options: { control: 'select', options: Object.keys(OPTION_SETS), mapping: OPTION_SETS },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    helper: { control: 'text' },
    error: { control: 'text' },
    icon: { control: 'select', options: Object.keys(ICONS), mapping: ICONS },
    size: { control: 'inline-radio', options: SIZES },
    disabled: { control: 'boolean' },
    hideLabel: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
  },
  render: (args) => (
    <Interactive
      key={`${args.options.map((option) => option.value).join()}:${args.value}:${args.defaultOpen}`}
      {...args}
    />
  ),
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-32">
      {SIZES.map((size) => (
        <div
          key={size}
          className="grid grid-cols-4 items-start gap-24"
        >
          {STATES.map((state) => (
            <Interactive
              key={state}
              label={LABEL}
              options={PIZZERIAS}
              value={state === 'filled' || state === 'error' ? 'khreshchatyk' : undefined}
              onChange={fn()}
              placeholder={PLACEHOLDER}
              error={state === 'error' ? ERROR : undefined}
              disabled={state === 'disabled'}
              size={size}
            />
          ))}
        </div>
      ))}
      <div className="grid grid-cols-4 items-start gap-24">
        <Interactive
          label="піцерія"
          options={PIZZERIAS}
          value="khreshchatyk"
          onChange={fn()}
          icon={PinIcon}
        />
        <Interactive
          label="коли"
          options={TIMES}
          value="asap"
          onChange={fn()}
          icon={ClockIcon}
        />
        <Interactive
          label="категорія"
          options={PIZZERIAS}
          onChange={fn()}
          placeholder="Оберіть категорію"
          helper={HELPER}
        />
        <Interactive
          label={LABEL}
          options={PIZZERIAS}
          onChange={fn()}
          placeholder={PLACEHOLDER}
          helper={HELPER}
          error={ERROR}
        />
      </div>
      <div className="grid grid-cols-4 items-start gap-24">
        {SIZES.map((size) => (
          <Interactive
            key={size}
            label={LABEL}
            options={SORT_ORDERS}
            value="popular"
            onChange={fn()}
            size={size}
            defaultOpen
          />
        ))}
      </div>
    </div>
  ),
});

export const Sort = meta.story({
  args: {
    label: 'Сортування',
    options: SORT_ORDERS,
    value: 'popular',
    icon: SlidersIcon,
    hideLabel: true,
    className: 'w-fit',
  },
});
