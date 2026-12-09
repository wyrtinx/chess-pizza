import preview from '#.storybook/preview';

import { Divider } from './Divider';

const ORIENTATIONS = ['horizontal', 'vertical'] as const;

const meta = preview.meta({
  title: 'Atoms/Divider',
  component: Divider,
  args: { orientation: 'horizontal' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ORIENTATIONS },
  },
});

export const Default = meta.story({
  // A centred layout shrinks the wrapper to its content, so the horizontal line had no width
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="flex h-touch items-center">
        <Story />
      </div>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-32 text-body-m">
      <div className="flex flex-col gap-16">
        <p>Margherita · 30 cm</p>
        <Divider />
        <p>Pepperoni · 35 cm</p>
      </div>
      <div className="flex items-center gap-16">
        <span>12:00–23:30</span>
        <Divider orientation="vertical" />
        <span>+380 67 000 11 22</span>
      </div>
    </div>
  ),
});
