import preview from '#.storybook/preview';
import { MemoryRouter } from 'react-router';

import { NavLink } from './NavLink';

const HEADER_ITEMS = [
  { label: 'Меню', href: '/menu' },
  { label: 'Умови сервісу', href: '/terms' },
  { label: 'Головна', href: '/', end: true },
] as const;

const meta = preview.meta({
  title: 'Molecules/NavLink',
  component: NavLink,
  args: { label: 'Меню', href: '/menu', end: false },
  argTypes: {
    end: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/menu']}>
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
          'Header row at `/menu`: «Меню» is active, the others are default. Hover an item for `text/primary` + `border/subtle` underline; press Tab for the focus ring.',
      },
    },
  },
  render: () => (
    <nav className="flex gap-20">
      {HEADER_ITEMS.map((item) => (
        <NavLink
          key={item.href}
          {...item}
        />
      ))}
    </nav>
  ),
});
