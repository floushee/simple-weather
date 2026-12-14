import { translations } from './language';
import type { de } from './locales/de';

// All dotted paths to a text, e.g. 'weather.hourlyTitle'.
type Paths<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : Paths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type TranslationKey = Paths<typeof de>;

export type TranslationParams = Record<string, string | number>;

/** Returns the text for a key, with {placeholders} filled from params. */
export function t(key: TranslationKey, params: TranslationParams = {}): string {
  const template = lookup(translations, key);
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    String(params[name] ?? placeholder),
  );
}

function lookup(tree: unknown, key: string): string {
  const value = key
    .split('.')
    .reduce<unknown>((node, part) => (isRecord(node) ? node[part] : undefined), tree);
  return typeof value === 'string' ? value : key;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
