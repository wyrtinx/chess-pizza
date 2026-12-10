import preview from '#.storybook/preview';

import { Stat } from './Stat';

const HERO_STATS = [
  { value: '25 хв', caption: 'середня доставка' },
  { value: '4,9', caption: '12 400 оцінок' },
  { value: '600 ₴', caption: 'безкоштовна доставка від' },
] as const;

const meta = preview.meta({
  title: 'Molecules/Stat',
  component: Stat,
  args: { value: '25 хв', caption: 'середня доставка' },
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <dl>
        <Story />
      </dl>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <dl className="flex flex-wrap gap-32">
      {HERO_STATS.map((stat) => (
        <Stat
          key={stat.caption}
          value={stat.value}
          caption={stat.caption}
        />
      ))}
    </dl>
  ),
});
