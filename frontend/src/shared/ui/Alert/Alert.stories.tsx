import preview from '#.storybook/preview';
import { fn } from 'storybook/test';

import { Alert } from './Alert';

const TONES = ['info', 'success', 'danger', 'promo'] as const;

const TITLE = 'Заголовок повідомлення';
const TEXT = 'Короткий пояснювальний текст.';

const ACTION_LABELS = {
  info: 'Спробувати ще',
  success: 'Повторити',
  danger: 'Спробувати ще',
  promo: 'До меню',
} as const;

const STATES = [
  { id: 'default', title: true, icon: true, action: false, below: false, close: false },
  { id: 'no-title', title: false, icon: true, action: false, below: false, close: false },
  { id: 'no-icon', title: true, icon: false, action: false, below: false, close: false },
  { id: 'action', title: true, icon: true, action: true, below: false, close: false },
  { id: 'action-close', title: true, icon: true, action: true, below: false, close: true },
  { id: 'action-below-close', title: true, icon: true, action: true, below: true, close: true },
] as const;

const meta = preview.meta({
  title: 'Molecules/Alert',
  component: Alert,
  parameters: { layout: 'padded' },
  args: {
    tone: 'info',
    title: TITLE,
    text: TEXT,
    showIcon: true,
    action: { label: ACTION_LABELS.info, onClick: fn() },
    actionBelow: false,
    onClose: fn(),
  },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
    title: { control: 'text' },
    text: { control: 'text' },
    showIcon: { control: 'boolean' },
    action: { control: 'object' },
    actionBelow: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div className="rounded-lg bg-field p-24">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: (args) => (
    <div className="grid gap-24 lg:grid-cols-2">
      {TONES.map((tone) => (
        <div
          key={tone}
          className="flex flex-col gap-12"
        >
          {STATES.map((state) => (
            <Alert
              key={state.id}
              tone={tone}
              title={state.title ? TITLE : undefined}
              text={TEXT}
              showIcon={state.icon}
              action={state.action ? { label: ACTION_LABELS[tone], onClick: fn() } : undefined}
              actionBelow={state.below}
              onClose={state.close ? args.onClose : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  ),
});
