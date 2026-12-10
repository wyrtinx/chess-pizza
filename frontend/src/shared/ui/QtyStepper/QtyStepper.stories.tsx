import { useState } from 'react';

import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { QtyStepper, type QtyStepperProps } from './QtyStepper';

const SIZES = ['sm', 'md'] as const;
const TONES = ['bordered', 'plain'] as const;
const STATES = [
  { state: 'default', qty: 1 },
  { state: 'min', qty: 1, min: 1 },
  { state: 'max', qty: 99, max: 99 },
] as const;

function Interactive({ qty: initialQty, onDec, onInc, ...props }: QtyStepperProps) {
  const [qty, setQty] = useState(initialQty);

  return (
    <QtyStepper
      {...props}
      qty={qty}
      onDec={() => {
        setQty((value) => value - 1);
        onDec();
      }}
      onInc={() => {
        setQty((value) => value + 1);
        onInc();
      }}
    />
  );
}

const meta = preview.meta({
  title: 'Molecules/QtyStepper',
  component: QtyStepper,
  args: { qty: 1, size: 'md', tone: 'bordered', min: 1, max: 99, onDec: fn(), onInc: fn() },
  argTypes: {
    qty: { control: { type: 'number', min: 0 } },
    size: { control: 'inline-radio', options: SIZES },
    tone: { control: 'inline-radio', options: TONES },
    min: { control: 'number' },
    max: { control: 'number' },
  },
});

export const Default = meta.story({
  render: (args) => (
    <Interactive
      key={args.qty}
      {...args}
    />
  ),
});

export const Variants = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-24">
      {SIZES.map((size) =>
        TONES.map((tone) => (
          <div
            key={`${size}-${tone}`}
            className="flex items-center gap-24"
          >
            {STATES.map(({ state, ...stateArgs }) => (
              <QtyStepper
                key={state}
                size={size}
                tone={tone}
                onDec={args.onDec}
                onInc={args.onInc}
                {...stateArgs}
              />
            ))}
          </div>
        )),
      )}
    </div>
  ),
});
