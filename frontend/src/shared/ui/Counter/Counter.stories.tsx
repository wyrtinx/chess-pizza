import preview from '#.storybook/preview';

import { cn } from '../../lib';
import { Counter } from './Counter';

const TONES = ['onAccent', 'neutral'] as const;
const SIZES = ['sm', 'md'] as const;
const VALUES = [3, 12, 120] as const;

const meta = preview.meta({
  title: 'Atoms/Counter',
  component: Counter,
  args: { value: 3, max: 99, tone: 'neutral', size: 'md' },
  argTypes: {
    value: { control: { type: 'number', min: 0 } },
    max: { control: { type: 'number', min: 1 } },
    tone: { control: 'inline-radio', options: TONES },
    size: { control: 'inline-radio', options: SIZES },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <div className="flex gap-24">
      {TONES.map((tone) => (
        <div
          key={tone}
          className={cn('flex flex-col gap-16 rounded-md p-16', tone === 'onAccent' && 'bg-accent')}
        >
          {SIZES.map((size) => (
            <div
              key={size}
              className="flex items-center gap-12"
            >
              {VALUES.map((value) => (
                <Counter
                  key={value}
                  value={value}
                  tone={tone}
                  size={size}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
});
