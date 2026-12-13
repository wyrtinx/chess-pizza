import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { Radio } from './Radio';

const STATES = [
  { id: 'default', label: 'Готівкою', disabled: false },
  { id: 'disabled', label: 'Карткою онлайн', disabled: true },
] as const;

const PAYMENT = ['Готівкою', 'Карткою курʼєру', 'Карткою онлайн'] as const;

const LABEL = 'inline-flex items-center gap-8 text-body-s text-primary';

const meta = preview.meta({
  title: 'Atoms/Radio',
  component: Radio,
  args: { checked: false, disabled: false, onChange: fn() },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
});

export const Default = meta.story({
  args: { 'aria-label': 'Готівкою' },
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-24">
      {[false, true].map((checked) => (
        <div
          key={String(checked)}
          className="flex items-center gap-24"
        >
          {STATES.map(({ id, label, disabled }) => (
            <label
              key={id}
              className={LABEL}
            >
              <Radio
                defaultChecked={checked}
                disabled={disabled}
              />
              {label}
            </label>
          ))}
        </div>
      ))}
    </div>
  ),
});

export const Group = meta.story({
  render: () => (
    <fieldset className="flex flex-col gap-12">
      <legend className="mb-8 text-label-m text-primary">Оплата</legend>
      {PAYMENT.map((label, index) => (
        <label
          key={label}
          className={LABEL}
        >
          <Radio
            name="payment"
            value={label}
            defaultChecked={index === 0}
            disabled={index === PAYMENT.length - 1}
          />
          {label}
        </label>
      ))}
    </fieldset>
  ),
});
