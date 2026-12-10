import preview from '#.storybook/preview';

import { cn } from '../../lib';
import { Divider } from '../Divider/Divider';
import { SummaryRow } from './SummaryRow';

const KINDS = ['default', 'discount', 'total', 'totalSm'] as const;

const PANEL = 'w-full rounded-lg bg-field p-24 sm:w-1/2 lg:w-1/3';

const meta = preview.meta({
  title: 'Molecules/SummaryRow',
  component: SummaryRow,
  args: { label: 'Страви', value: '540 ₴', kind: 'default' },
  argTypes: {
    kind: { control: 'inline-radio', options: KINDS },
  },
  parameters: { layout: 'padded' },
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <dl className={PANEL}>
        <Story />
      </dl>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-24">
      <dl className={cn('flex flex-col gap-12', PANEL)}>
        {KINDS.map((kind) => (
          <SummaryRow
            key={kind}
            kind={kind}
            label="Страви"
            value="540 ₴"
          />
        ))}
      </dl>

      <div className={cn('flex flex-col gap-12', PANEL)}>
        <dl className="flex flex-col gap-12">
          <SummaryRow
            label="Страви"
            value="540 ₴"
          />
          <SummaryRow
            label="Доставка"
            value="0 ₴"
          />
          <SummaryRow
            kind="discount"
            label="Знижка самовивозу −5 %"
            value="−27 ₴"
          />
        </dl>
        <Divider />
        <dl className="pt-8">
          <SummaryRow
            kind="total"
            label="Разом"
            value="513 ₴"
          />
        </dl>
      </div>

      <div className={cn('flex flex-col gap-12', PANEL)}>
        <dl className="flex flex-col gap-12">
          <SummaryRow
            label="Страви"
            value="540 ₴"
          />
          <SummaryRow
            label="Доставка"
            value="79 ₴"
          />
        </dl>
        <Divider />
        <dl className="pt-8">
          <SummaryRow
            kind="totalSm"
            label="Разом"
            value="619 ₴"
          />
        </dl>
      </div>
    </div>
  ),
});
