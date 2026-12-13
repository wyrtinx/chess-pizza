import preview from '#.storybook/preview';

import { FlameIcon, LeafIcon, SparklesIcon, StarIcon } from '../../assets/icons';
import { Tag, type TagProps } from './Tag';

const TONES = ['hit', 'accent', 'sage', 'red', 'neutral', 'dark'] as const;
const SIZES = ['sm', 'md'] as const;
const ICONS = {
  none: undefined,
  flame: FlameIcon,
  sparkles: SparklesIcon,
  leaf: LeafIcon,
  star: StarIcon,
};

const SAMPLES: (Pick<TagProps, 'label' | 'icon'> & { id: string })[] = [
  { id: 'hit', label: 'Хіт', icon: FlameIcon },
  { id: 'new', label: 'Новинка', icon: SparklesIcon },
  { id: 'veg', label: 'Вегетаріанська', icon: LeafIcon },
  { id: 'plain', label: 'Хіт' },
];

const meta = preview.meta({
  title: 'Atoms/Tag',
  component: Tag,
  args: { label: 'Хіт', tone: 'hit', size: 'md' },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
    size: { control: 'inline-radio', options: SIZES },
    icon: { control: 'select', options: Object.keys(ICONS), mapping: ICONS },
  },
});

export const Default = meta.story({});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-16">
      {TONES.map((tone) => (
        <div
          key={tone}
          className="flex flex-wrap items-center gap-12"
        >
          {SIZES.map((size) =>
            SAMPLES.map(({ id, ...sample }) => (
              <Tag
                key={`${size}-${id}`}
                {...sample}
                tone={tone}
                size={size}
              />
            )),
          )}
        </div>
      ))}
    </div>
  ),
});
