import { useState } from 'react';

import preview from '#.storybook/preview';

import { ChoiceChip, type ChoiceChipProps } from './ChoiceChip';

const ADD_ONS = [
  { id: 'burrata', label: 'Бурата', price: 7900 },
  { id: 'parmesan', label: 'Пармезан', price: 4900 },
  { id: 'jalapeno', label: 'Халапеньо', price: 2900 },
  { id: 'mushrooms', label: 'Печериці', price: 3900 },
  { id: 'olives', label: 'Оливки', price: 3500, disabled: true },
  { id: 'bacon', label: 'Бекон', price: 5900 },
  { id: 'mozzarella', label: 'Моцарела', price: 4500 },
  { id: 'onion', label: 'Червона цибуля', price: 1900 },
  { id: 'pepperoni', label: 'Пепероні', price: 5500 },
];

function ToggleChip({ selected: initial, onClick, ...props }: ChoiceChipProps) {
  const [selected, setSelected] = useState(initial);
  return (
    <ChoiceChip
      {...props}
      selected={selected}
      onClick={(event) => {
        setSelected((value) => !value);
        onClick?.(event);
      }}
    />
  );
}

function AddOnGroup() {
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set(['burrata']));
  const toggle = (id: string) =>
    setPicked((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <div className="flex max-w-content flex-wrap gap-8">
      {ADD_ONS.map(({ id, ...addOn }) => (
        <ChoiceChip
          key={id}
          {...addOn}
          selected={picked.has(id)}
          onClick={() => toggle(id)}
        />
      ))}
    </div>
  );
}

const meta = preview.meta({
  title: 'Molecules/ChoiceChip',
  component: ChoiceChip,
  args: { label: 'Бурата', price: 7900, selected: false, disabled: false },
  argTypes: {
    price: { control: 'number' },
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
});

export const Default = meta.story({
  render: (args) => (
    <ToggleChip
      key={String(args.selected)}
      {...args}
    />
  ),
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-24">
      {[false, true].map((selected) => (
        <div
          key={String(selected)}
          className="flex flex-wrap items-center gap-12"
        >
          <ChoiceChip
            label="Бурата"
            price={7900}
            selected={selected}
          />
          <ChoiceChip
            label="Бурата"
            selected={selected}
          />
          <ChoiceChip
            label="Бурата"
            price={7900}
            selected={selected}
            disabled
          />
        </div>
      ))}
      <AddOnGroup />
    </div>
  ),
});
