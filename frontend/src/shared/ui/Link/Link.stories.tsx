import preview from '#.storybook/preview';
import { MemoryRouter } from 'react-router';

import { Link } from './Link';

const SIZES = ['sm', 'md'] as const;

const LINKS = [
  { label: 'усе меню →', href: '/menu' },
  { label: 'умови сервісу', href: 'https://example.com/terms' },
] as const;

const meta = preview.meta({
  title: 'Atoms/Link',
  component: Link,
  args: { label: 'усе меню →', href: '/menu', size: 'md' },
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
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
  parameters: {
    docs: {
      description: {
        story:
          'Internal (`/menu`) and external (`https://…`) links in both sizes. Hover a link for `text/link-hover` + underline; press Tab for the focus ring.',
      },
    },
  },
  render: () => (
    <div className="flex gap-48">
      {SIZES.map((size) => (
        <div
          key={size}
          className="flex flex-col items-start gap-24"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              size={size}
              {...link}
            />
          ))}
        </div>
      ))}
    </div>
  ),
});
