import preview from '#.storybook/preview';

import * as icons from './index';
import { BagIcon } from './tsx/BagIcon';

const SIZES = [16, 20, 24] as const;
const COLORS = [
  'text-icon-default',
  'text-icon-muted',
  'text-icon-accent',
  'text-icon-success',
  'text-icon-danger',
];

const meta = preview.meta({
  title: 'Icons',
  component: BagIcon,
  args: { size: 24, className: 'text-icon-default' },
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
    className: { control: 'select', options: COLORS },
  },
});

export const Default = meta.story({});

export const Gallery = meta.story({
  parameters: { layout: 'padded' },
  render: (args) => (
    <ul className="grid grid-cols-3 gap-8 sm:grid-cols-6 lg:grid-cols-9">
      {Object.entries(icons).map(([name, Icon]) => (
        <li
          key={name}
          className="flex flex-col items-center gap-8 rounded-md bg-field p-12 text-center"
        >
          <Icon {...args} />
          <span className="text-label-2xs text-muted">{name.replace(/Icon$/, '')}</span>
        </li>
      ))}
    </ul>
  ),
});

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex items-end gap-24">
      {SIZES.map((size) => (
        <div
          key={size}
          className="flex flex-col items-center gap-8"
        >
          <BagIcon
            {...args}
            size={size}
          />
          <span className="text-label-2xs text-muted">{size}</span>
        </div>
      ))}
    </div>
  ),
});
