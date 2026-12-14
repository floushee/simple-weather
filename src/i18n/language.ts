import { de } from './locales/de';

// Every language has the same shape as German, with any strings as values.
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Translations = Widen<typeof de>;

// To add a language: create locales/<code>.ts typed as Translations and list it here.
const LANGUAGES = {
  de: { locale: 'de-AT', translations: de },
} satisfies Record<string, { locale: string; translations: Translations }>;

export type Language = keyof typeof LANGUAGES;

const FALLBACK_LANGUAGE: Language = 'de';

/** Picks the app language for a device locale like "en-US", falling back to German. */
export function resolveLanguage(deviceLocale: string): Language {
  const code = deviceLocale.split('-')[0] ?? '';
  return isLanguage(code) ? code : FALLBACK_LANGUAGE;
}

function isLanguage(code: string): code is Language {
  return code in LANGUAGES;
}

const language = resolveLanguage(Intl.DateTimeFormat().resolvedOptions().locale);

/** Locale used for all number and date formatting, e.g. "de-AT". */
export const locale: string = LANGUAGES[language].locale;

export const translations: Translations = LANGUAGES[language].translations;
