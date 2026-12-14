'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Lang } from './config';
import { dirFor } from './config';
import { translate, type TKey } from './index';

type Ctx = {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  showOriginal: boolean;
  t: (key: TKey | string, fallback?: string) => string;
  setLang: (lang: Lang) => void;
  toggleOriginal: () => void;
};

const LanguageContext = createContext<Ctx | null>(null);

function cookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

export function LanguageProvider({
  initialLang,
  initialShowOriginal,
  children,
}: {
  initialLang: Lang;
  initialShowOriginal: boolean;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [showOriginal, setShowOriginal] = useState(initialShowOriginal);

  const dir = dirFor(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = showOriginal ? 'ltr' : dir;
  }, [lang, dir, showOriginal]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    cookie('lb_lang', next);
    if (next !== 'ar') {
      setShowOriginal(false);
      cookie('lb_original', '0');
    }
  }, []);

  const toggleOriginal = useCallback(() => {
    setShowOriginal((prev) => {
      const next = !prev;
      cookie('lb_original', next ? '1' : '0');
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      dir: showOriginal ? 'ltr' : dir,
      showOriginal,
      t: (key, fallback) => translate(lang, key, fallback),
      setLang,
      toggleOriginal,
    }),
    [lang, dir, showOriginal, setLang, toggleOriginal],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
