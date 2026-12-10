import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { PaymentOption } from './PaymentOption';

const STATES = [
  { id: 'default', checked: false, disabled: false },
  { id: 'selected', checked: true, disabled: false },
  { id: 'disabled', checked: false, disabled: true },
] as const;

const HINTS = ['Visa · Mastercard', undefined] as const;

const meta = preview.meta({
  title: 'Molecules/PaymentOption',
  component: PaymentOption,
  args: {
    title: 'Карткою онлайн',
    hint: 'Visa · Mastercard',
    checked: false,
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    title: { control: 'text' },
    hint: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div className="max-w-content">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({});

export const Variants = meta.story({
  parameters: {
    docs: {
      description: {
        story:
          'default, selected and disabled, with and without a hint. Hover an unselected option for `border/strong`; press Tab for the focus ring around the whole option.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-24">
      {HINTS.map((hint) => (
        <div
          key={hint ?? 'no-hint'}
          className="flex flex-wrap gap-24"
        >
          {STATES.map(({ id, checked, disabled }) => (
            <PaymentOption
              key={id}
              className="w-full sm:flex-1"
              title="Карткою онлайн"
              hint={hint}
              defaultChecked={checked}
              disabled={disabled}
            />
          ))}
        </div>
      ))}
    </div>
  ),
});

export const Group = meta.type<{ args: { legend: string } }>().story({
  args: { legend: 'Спосіб оплати' },
  render: ({ legend }) => (
    <fieldset className="flex flex-col gap-12">
      <legend className="sr-only">{legend}</legend>
      <PaymentOption
        name="payment"
        value="online"
        title="Карткою онлайн"
        hint="незабаром"
        disabled
      />
      <PaymentOption
        name="payment"
        value="on-delivery"
        title="При отриманні"
        hint="картка або готівка"
        defaultChecked
      />
    </fieldset>
  ),
});
