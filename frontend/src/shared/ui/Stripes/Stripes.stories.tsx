import preview from '#.storybook/preview';

import { Stripes } from './Stripes';

const meta = preview.meta({
  title: 'Atoms/Stripes',
  component: Stripes,
  args: { className: 'rounded-lg' },
  parameters: { layout: 'padded' },
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <div className="relative aspect-square w-full sm:w-1/2 lg:w-1/3">
        <Story />
      </div>
    ),
  ],
});

export const ProductImage = meta.story({
  decorators: [
    (Story) => (
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg sm:w-1/2 lg:w-1/3">
        <Story />
      </div>
    ),
  ],
});

export const Avatar = meta.story({
  args: { className: 'rounded-full' },
  decorators: [
    (Story) => (
      <div className="relative size-48 overflow-hidden rounded-full">
        <Story />
      </div>
    ),
  ],
});
