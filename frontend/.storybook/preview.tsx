import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/react-vite';

import { I18nProvider, isLocale } from '@/shared/i18n';

import '../src/app/styles/index.css';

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
      const locale: unknown = globals['locale'];
      return (
        <I18nProvider locale={isLocale(locale) ? locale : 'uk'}>
          <Story />
        </I18nProvider>
      );
    },
  ],
  parameters: {
    layout: 'centered',
    backgrounds: {
      options: {
        page: { name: 'bg/page', value: 'var(--color-bg-page)' },
        surface: { name: 'bg/surface', value: 'var(--color-bg-surface)' },
        inverse: { name: 'bg/inverse', value: 'var(--color-bg-inverse)' },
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
