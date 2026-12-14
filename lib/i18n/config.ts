export type Lang = 'id' | 'en' | 'ja' | 'ar' | 'ms' | 'ko';

export const LANGUAGES: { code: Lang; label: string; native: string; dir: 'ltr' | 'rtl'; short: string }[] = [
  { code: 'id', label: 'Bahasa Indonesia', native: 'Bahasa Indonesia', dir: 'ltr', short: 'ID' },
  { code: 'en', label: 'English', native: 'English', dir: 'ltr', short: 'EN' },
  { code: 'ja', label: '日本語', native: '日本語', dir: 'ltr', short: 'JA' },
  { code: 'ar', label: 'العربية', native: 'العربية', dir: 'rtl', short: 'AR' },
  { code: 'ms', label: 'Bahasa Melayu', native: 'Bahasa Melayu', dir: 'ltr', short: 'MS' },
  { code: 'ko', label: '한국어', native: '한국어', dir: 'ltr', short: 'KO' },
];

export const DEFAULT_LANG: Lang = 'id';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && LANGUAGES.some((l) => l.code === value);
}

export function dirFor(lang: Lang): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/** Maps a LearnyBee language code to a BCP-47 locale for date/number formatting. */
export const LOCALES: Record<Lang, string> = {
  id: 'id-ID',
  en: 'en-US',
  ja: 'ja-JP',
  ar: 'ar-SA',
  ms: 'ms-MY',
  ko: 'ko-KR',
};

export function localeFor(lang: Lang): string {
  return LOCALES[lang] ?? 'id-ID';
}
