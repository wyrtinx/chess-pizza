import preview from '#.storybook/preview';

import margheritaCard from '../../../../../backend/assets/products/margherita/card.webp';
import { ProductImage, type ProductImageProps } from './ProductImage';

const RATIOS = ['4:3', '1:1', '4:5'] as const;
const SOURCES = {
  none: undefined,
  photo: margheritaCard,
  broken: 'data:image/webp;base64,broken',
};

const SAMPLES: (Pick<ProductImageProps, 'src' | 'ratio' | 'hideCaption'> & { label: string })[] = [
  ...RATIOS.map((ratio) => ({ label: `Ratio=${ratio}`, ratio })),
  { label: 'Show caption=off', ratio: '1:1', hideCaption: true },
  { label: 'Photo', ratio: '4:3', src: margheritaCard },
  { label: 'Broken src', ratio: '4:3', src: SOURCES.broken },
];

const meta = preview.meta({
  title: 'Atoms/ProductImage',
  component: ProductImage,
  args: { alt: 'Маргарита', ratio: '4:3', hideCaption: false },
  argTypes: {
    src: { control: 'select', options: Object.keys(SOURCES), mapping: SOURCES },
    ratio: { control: 'inline-radio', options: RATIOS },
    caption: { control: 'text' },
    hideCaption: { control: 'boolean' },
  },
  parameters: { layout: 'padded' },
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <div className="w-full sm:w-1/2 lg:w-1/3">
        <Story />
      </div>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <div className="grid gap-24 sm:grid-cols-3">
      {SAMPLES.map(({ label, ...sample }) => (
        <figure
          key={label}
          className="flex flex-col gap-8"
        >
          <ProductImage
            {...sample}
            alt="Маргарита"
          />
          <figcaption className="text-label-meta text-muted">{label}</figcaption>
        </figure>
      ))}
    </div>
  ),
});
