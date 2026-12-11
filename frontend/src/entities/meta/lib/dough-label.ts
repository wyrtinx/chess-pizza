import type { Dough } from '../api/meta-query';

export const doughLabelKeys = {
  TRADITIONAL: 'productOptions.doughs.traditional',
  THIN: 'productOptions.doughs.thin',
} as const satisfies Record<Dough, string>;
