import preview from '#.storybook/preview';

import { ArrowRightIcon, RefreshIcon } from '../../assets/icons';
import { Button } from '../Button/Button';
import { EmptyState, type EmptyStateProps } from './EmptyState';

const SIZES = ['sm', 'md', 'lg'] as const;

const ACTIONS = {
  none: undefined,
  toMenu: (
    <Button
      variant="secondary"
      label="До меню"
      iconRight={ArrowRightIcon}
    />
  ),
  resetFilters: (
    <Button
      variant="secondary"
      label="Скинути фільтри"
      icon={RefreshIcon}
    />
  ),
  viewMenu: (
    <Button
      label="Дивитися меню"
      iconRight={ArrowRightIcon}
    />
  ),
};

const SECONDARY_ACTIONS = {
  none: undefined,
  orderHistory: (
    <Button
      variant="outline"
      label="Історія замовлень"
    />
  ),
};

const TITLE = 'Тут поки порожньо';
const DESCRIPTION = 'Пояснення, що сталося і що робити далі.';

const SAMPLES: Omit<EmptyStateProps, 'title'>[] = [
  { size: 'sm', action: ACTIONS.toMenu },
  { size: 'md', action: ACTIONS.toMenu },
  { size: 'lg', action: ACTIONS.viewMenu },
];

const EXAMPLES: EmptyStateProps[] = [
  {
    size: 'sm',
    title: 'Поки порожньо',
    description: 'Піч чекає. Почніть з Маргарити.',
    action: ACTIONS.toMenu,
  },
  {
    size: 'md',
    title: 'Нічого не знайшлося',
    description: 'Спробуйте інший запит або скиньте фільтри.',
    action: ACTIONS.resetFilters,
  },
  {
    size: 'lg',
    title: 'Активних замовлень поки немає',
    description: 'Щойно оформите замовлення, тут зʼявиться статус: піч, курʼєр і час доставки.',
    action: ACTIONS.viewMenu,
    secondaryAction: SECONDARY_ACTIONS.orderHistory,
  },
];

const ROW = 'flex flex-col gap-24 lg:flex-row lg:items-start';

const meta = preview.meta({
  title: 'Molecules/EmptyState',
  component: EmptyState,
  args: {
    size: 'sm',
    title: TITLE,
    description: DESCRIPTION,
    action: 'toMenu',
    secondaryAction: 'none',
    illustration: true,
    headingLevel: 'h2',
  },
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
    title: { control: 'text' },
    description: { control: 'text' },
    action: { control: 'select', options: Object.keys(ACTIONS), mapping: ACTIONS },
    secondaryAction: {
      control: 'select',
      options: Object.keys(SECONDARY_ACTIONS),
      mapping: SECONDARY_ACTIONS,
    },
    illustration: { control: 'boolean' },
    headingLevel: { control: 'inline-radio', options: ['h1', 'h2', 'h3'] },
  },
  parameters: { layout: 'padded' },
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <div className="w-full sm:w-1/2">
        <Story />
      </div>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-col gap-48">
      <div className={ROW}>
        {SAMPLES.map((sample) => (
          <EmptyState
            key={sample.size}
            className="lg:flex-1"
            title={TITLE}
            description={DESCRIPTION}
            {...sample}
          />
        ))}
      </div>
      <div className={ROW}>
        {EXAMPLES.map((example) => (
          <EmptyState
            key={example.size}
            className="lg:flex-1"
            {...example}
          />
        ))}
      </div>
    </div>
  ),
});
