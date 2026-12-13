import type { Messages } from './messages/en';

type Leaves<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : Leaves<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type MessageKey = Leaves<Messages>;
export type MessageParams = Record<string, string | number>;
export type Translate = (key: MessageKey, params?: MessageParams) => string;

const PLACEHOLDER = /\{(\w+)\}/g;

function flatten(tree: object, prefix = '', into = new Map<string, string>()) {
  for (const [key, value] of Object.entries(tree)) {
    if (typeof value === 'string') into.set(prefix + key, value);
    else if (typeof value === 'object' && value !== null) flatten(value, `${prefix}${key}.`, into);
  }
  return into;
}

export function createTranslate(messages: Messages): Translate {
  const table = flatten(messages);
  return (key, params) => {
    const template = table.get(key) ?? key;
    if (!params) return template;
    return template.replace(PLACEHOLDER, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  };
}
