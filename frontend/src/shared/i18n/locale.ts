export const locales = ['uk', 'en'] as const;

export type Locale = (typeof locales)[number];

/** Text that comes from the API in both languages, e.g. product names. */
export type LocalizedText = Pick<Record<Locale, string>, 'uk'> & Partial<Record<Locale, string>>;

const STORAGE_KEY = 'chess-pizza:locale';
const UKRAINIAN_FALLBACK_LANGUAGES = new Set(['uk', 'ru', 'be']);

export function isLocale(value: unknown): value is Locale {
  return locales.some((locale) => locale === value);
}

function readSavedLocale() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLocale(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage may be unavailable (privacy mode); the choice then lasts for the session
  }
}

export function detectLocale(): Locale {
  const saved = readSavedLocale();
  if (saved) return saved;
  const language = navigator.language.toLowerCase().split('-')[0] ?? '';
  return UKRAINIAN_FALLBACK_LANGUAGES.has(language) ? 'uk' : 'en';
}
