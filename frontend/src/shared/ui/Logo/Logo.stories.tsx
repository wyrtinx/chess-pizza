import preview from '#.storybook/preview';
import { MemoryRouter } from 'react-router';

import { Logo } from './Logo';

const SIZES = ['sm', 'lg'] as const;
const WORDMARKS = [true, false] as const;

const meta = preview.meta({
  title: 'Atoms/Logo',
  component: Logo,
  args: { size: 'sm', wordmark: true },
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
    wordmark: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <div className="grid grid-cols-2 items-center justify-items-start gap-48">
      {SIZES.map((size) =>
        WORDMARKS.map((wordmark) => (
          <Logo
            key={`${size}-${String(wordmark)}`}
            size={size}
            wordmark={wordmark}
          />
        )),
      )}
    </div>
  ),
});
