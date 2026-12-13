import { use, useCallback } from 'react';

import { I18nContext } from './i18n-context';
import type { LocalizedText } from './locale';

function useI18n() {
  const context = use(I18nContext);
  if (!context) throw new Error('i18n hooks must be used inside <I18nProvider>');
  return context;
}

export function useT() {
  return useI18n().t;
}

export function useLocale() {
  const { locale, setLocale } = useI18n();
  return { locale, setLocale };
}

/** Picks the current language from API text: `localize(product.name)`. */
export function useLocalize() {
  const { locale } = useI18n();
  return useCallback((text: LocalizedText) => text[locale] ?? text.uk, [locale]);
}
