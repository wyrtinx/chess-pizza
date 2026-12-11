export type PluralForm = 'one' | 'few' | 'many' | 'other';

export function pluralForm(locale: string, count: number): PluralForm {
  const form = new Intl.PluralRules(locale).select(count);
  return form === 'one' || form === 'few' || form === 'many' ? form : 'other';
}
