import preview from '#.storybook/preview';

import { cn } from '../../lib';
import { Spinner } from './Spinner';

const SIZES = [16, 20, 24] as const;
const TONES = ['accent', 'onAccent'] as const;

const meta = preview.meta({
  title: 'Atoms/Spinner',
  component: Spinner,
  args: { size: 24, tone: 'accent' },
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
    tone: { control: 'inline-radio', options: TONES },
  },
});

export const Default = meta.story({});

export const OnAccent = meta.story({
  args: { tone: 'onAccent' },
  decorators: [
    (Story) => (
      <div className="rounded-md bg-accent p-16">
        <Story />
      </div>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <div className="flex gap-24">
      {TONES.map((tone) => (
        <div
          key={tone}
          className={cn(
            'flex items-center gap-16 rounded-md p-16',
            tone === 'onAccent' && 'bg-accent',
          )}
        >
          {SIZES.map((size) => (
            <Spinner
              key={size}
              size={size}
              tone={tone}
            />
          ))}
        </div>
      ))}
    </div>
  ),
});
