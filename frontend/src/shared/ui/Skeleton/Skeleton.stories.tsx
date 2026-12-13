import preview from '#.storybook/preview';

import { Skeleton } from './Skeleton';

const SHAPES = ['text', 'rect', 'circle'] as const;
const RADII = ['sm', 'md', 'lg', 'full'] as const;

const meta = preview.meta({
  title: 'Atoms/Skeleton',
  component: Skeleton,
  args: { shape: 'rect', width: 160, height: 96 },
  argTypes: {
    shape: { control: 'inline-radio', options: SHAPES },
    width: { control: 'number' },
    height: { control: 'number' },
    radius: { control: 'inline-radio', options: RADII },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap items-start gap-32">
      <Skeleton
        shape="text"
        width={220}
      />
      <Skeleton
        shape="rect"
        width={160}
        height={96}
      />
      <Skeleton
        shape="circle"
        width={48}
      />
      <div className="flex flex-col gap-8 rounded-lg bg-surface p-16">
        <Skeleton
          shape="rect"
          width={160}
          height={96}
        />
        <Skeleton
          shape="text"
          width={160}
        />
        <Skeleton
          shape="text"
          width={96}
        />
      </div>
    </div>
  ),
});
