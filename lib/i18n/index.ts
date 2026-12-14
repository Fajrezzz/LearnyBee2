import id from './dict/id';
import en from './dict/en';
import ja from './dict/ja';
import ar from './dict/ar';
import ms from './dict/ms';
import ko from './dict/ko';
import type { Lang } from './config';

export type Dict = typeof id;
export type TKey = keyof Dict;

export const dictionaries: Record<Lang, Dict> = {
  id,
  en: { ...id, ...en },
  ja: { ...id, ...ja },
  ar: { ...id, ...ar },
  ms: { ...id, ...ms },
  ko: { ...id, ...ko },
};

export function translate(lang: Lang, key: TKey | string, fallback?: string): string {
  const dict = dictionaries[lang] as Record<string, string>;
  return dict[key] ?? (dictionaries.id as Record<string, string>)[key] ?? fallback ?? key;
}
