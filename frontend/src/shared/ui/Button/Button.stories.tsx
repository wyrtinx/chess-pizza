import preview from '#.storybook/preview';
import { MemoryRouter } from 'react-router';

import {
  ArrowRightIcon,
  BagIcon,
  ChevronDownIcon,
  MenuIcon,
  PlusIcon,
  TrashIcon,
  XIcon,
} from '../../assets/icons';
import { Button } from './Button';

const VARIANTS = [
  'primary',
  'secondary',
  'outline',
  'soft',
  'ghost',
  'sage',
  'sageSoft',
  'danger',
  'dangerSolid',
] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const ICONS = {
  none: undefined,
  bag: BagIcon,
  plus: PlusIcon,
  arrowRight: ArrowRightIcon,
  chevronDown: ChevronDownIcon,
  trash: TrashIcon,
};

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
  args: {
    label: 'До кошика',
    variant: 'primary',
    size: 'md',
    full: false,
    loading: false,
    hideLabel: false,
    disabled: false,
  },
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'inline-radio', options: SIZES },
    icon: { control: 'select', options: Object.keys(ICONS), mapping: ICONS },
    iconRight: { control: 'select', options: Object.keys(ICONS), mapping: ICONS },
    count: { control: 'number' },
    full: { control: 'boolean' },
    loading: { control: 'boolean' },
    hideLabel: { control: 'boolean' },
    disabled: { control: 'boolean' },
    href: { control: 'text' },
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
    <div className="flex flex-col gap-32">
      <div className="grid grid-cols-3 items-center justify-items-start gap-16">
        {VARIANTS.map((variant) => [
          <Button
            key={`${variant}-default`}
            label="До кошика"
            variant={variant}
          />,
          <Button
            key={`${variant}-disabled`}
            label="До кошика"
            variant={variant}
            disabled
          />,
          <Button
            key={`${variant}-loading`}
            label="До кошика"
            variant={variant}
            loading
          />,
        ])}
      </div>

      <div className="grid grid-cols-4 items-center justify-items-start gap-16">
        {SIZES.map((size) => [
          <Button
            key={`${size}-plain`}
            label="До кошика"
            size={size}
          />,
          <Button
            key={`${size}-icon`}
            label="До кошика"
            size={size}
            icon={BagIcon}
          />,
          <Button
            key={`${size}-count`}
            label="Кошик"
            size={size}
            variant="secondary"
            icon={BagIcon}
            count={3}
          />,
          <Button
            key={`${size}-right`}
            label="Перейти в меню"
            size={size}
            variant="soft"
            iconRight={ArrowRightIcon}
          />,
        ])}
      </div>

      <div className="flex items-center gap-16">
        {SIZES.map((size) => (
          <Button
            key={`menu-${size}`}
            label="Меню"
            size={size}
            variant="secondary"
            icon={MenuIcon}
            hideLabel
          />
        ))}
        {SIZES.map((size) => (
          <Button
            key={`close-${size}`}
            label="Закрити"
            size={size}
            variant="ghost"
            icon={XIcon}
            hideLabel
          />
        ))}
      </div>

      <Button
        label="Оформити замовлення"
        size="lg"
        full
      />

      <Button
        href="/menu"
        label="Перейти в меню"
        variant="outline"
        iconRight={ArrowRightIcon}
      />
    </div>
  ),
});
