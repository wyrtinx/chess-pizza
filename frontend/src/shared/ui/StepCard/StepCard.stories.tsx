import preview from '#.storybook/preview';

import { StepCard } from './StepCard';

const STEPS = [
  {
    title: 'Збираєте замовлення',
    text: 'Розмір, тісто, добавки — ціна перераховується миттєво.',
  },
  { title: 'Печемо 90 секунд', text: 'Дров’яна піч 480 °C, ні хвилиною раніше замовлення.' },
  { title: 'Курʼєр біля дверей', text: 'Термосумка, статус замовлення онлайн, оплата як зручно.' },
] as const;

const meta = preview.meta({
  title: 'Molecules/StepCard',
  component: StepCard,
  args: { number: 1, ...STEPS[0] },
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <ol className="max-w-checkout-summary">
        <Story />
      </ol>
    ),
  ],
});

export const Variants = meta.story({
  render: () => (
    <ol className="grid gap-grid sm:grid-cols-3">
      {STEPS.map((step, index) => (
        <StepCard
          key={step.title}
          number={index + 1}
          title={step.title}
          text={step.text}
        />
      ))}
    </ol>
  ),
});
