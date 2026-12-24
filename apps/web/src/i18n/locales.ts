export const locales = ['ko', 'en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ko';

export const localeNames: Record<Locale, string> = {
  ko: '한국어',
  en: 'English',
  zh: '简体中文',
};

export const languageTags: Record<Locale, string> = {
  ko: 'ko',
  en: 'en',
  zh: 'zh-Hans',
};

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
