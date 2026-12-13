import preview from '#.storybook/preview';

import { StatusDot } from './StatusDot';

const TONES = ['success', 'danger', 'accent', 'neutral'] as const;

const meta = preview.meta({
  title: 'Atoms/StatusDot',
  component: StatusDot,
  args: { tone: 'success' },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <ul className="flex flex-col gap-12 text-body-s">
      {TONES.map((tone) => (
        <li
          key={tone}
          className="flex items-center gap-8"
        >
          <StatusDot tone={tone} />
          <span>{tone}</span>
        </li>
      ))}
    </ul>
  ),
});
