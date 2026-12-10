import { useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { SearchField, type SearchFieldProps } from './SearchField';

const PLACEHOLDER = 'Пошук за назвою або складом';

const STATES = [
  { id: 'empty', value: '' },
  { id: 'filled', value: 'маргарита' },
] as const;

function Interactive({ value: initialValue, onChange, onClear, ...props }: SearchFieldProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <SearchField
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
      onClear={() => {
        setValue('');
        onClear();
      }}
    />
  );
}

const meta = preview.meta({
  title: 'Molecules/SearchField',
  component: SearchField,
  parameters: { layout: 'padded' },
  args: {
    value: '',
    placeholder: PLACEHOLDER,
    onChange: fn(),
    onClear: fn(),
  },
  argTypes: {
    value: { control: 'text' },
    placeholder: { control: 'text' },
  },
  render: (args) => (
    <Interactive
      key={args.value}
      {...args}
    />
  ),
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-24">
      {STATES.map(({ id, value }) => (
        <Interactive
          key={id}
          value={value}
          placeholder={PLACEHOLDER}
          onChange={fn()}
          onClear={fn()}
        />
      ))}
    </div>
  ),
});
