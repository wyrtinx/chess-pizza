import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/react-vite';

import '../src/index.css';

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  globalTypes: {
    locale: {
      description: 'Interface language',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'uk', title: 'Українська' },
          { value: 'en', title: 'English' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    locale: 'uk',
    backgrounds: { value: 'page' },
  },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.lang = String(globals['locale'] ?? 'uk');
      return <Story />;
    },
  ],
  parameters: {
    layout: 'centered',
    backgrounds: {
      options: {
        page: { name: 'bg/page', value: '#f5ead8' },
        surface: { name: 'bg/surface', value: '#ebddc5' },
        inverse: { name: 'bg/inverse', value: '#201e1d' },
      },
    },
    viewport: {
      options: {
        mobile: { name: 'Mobile 375', styles: { width: '375px', height: '812px' }, type: 'mobile' },
        tablet: {
          name: 'Tablet 768',
          styles: { width: '768px', height: '1024px' },
          type: 'tablet',
        },
        desktop: {
          name: 'Desktop 1440',
          styles: { width: '1440px', height: '900px' },
          type: 'desktop',
        },
      },
    },
  },
});
