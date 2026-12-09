import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { I18nContext } from '../i18n-context';
import { detectLocale, saveLocale, type Locale } from '../locale';
import { en } from '../messages/en';
import { uk } from '../messages/uk';
import { createTranslate } from '../translate';

const translators = { uk: createTranslate(uk), en: createTranslate(en) };

interface I18nProviderProps {
  children: ReactNode;
  /** Forces the language, e.g. from the Storybook toolbar. */
  locale?: Locale;
}

export function I18nProvider({ children, locale: forcedLocale }: I18nProviderProps) {
  const [chosenLocale, setChosenLocale] = useState(detectLocale);
  const locale = forcedLocale ?? chosenLocale;

  const setLocale = useCallback((next: Locale) => {
    setChosenLocale(next);
    saveLocale(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t: translators[locale] }), [locale, setLocale]);

  return <I18nContext value={value}>{children}</I18nContext>;
}
