'use client';
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { LANGUAGES } from '@/lib/i18n/config';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, showOriginal, toggleOriginal, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.language')}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-2 text-xs font-semibold text-purple-deep transition hover:border-purple/40 hover:bg-lavender/40"
      >
        <Globe className="h-3.5 w-3.5" aria-hidden />
        {compact ? current.short : current.native}
        <ChevronDown className={cn('h-3 w-3 transition', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <div
          role="listbox"
          aria-label={t('common.language')}
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-lift"
        >
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              role="option"
              aria-selected={item.code === lang}
              onClick={() => {
                setLang(item.code);
                setOpen(false);
              }}
              className={cn(
                'flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-lavender/70',
                item.code === lang ? 'font-semibold text-purple' : 'text-purple-deep',
              )}
            >
              <span className="flex flex-col">
                <span>{item.native}</span>
                <span className="text-[0.68rem] font-normal text-ink/55">{item.label}</span>
              </span>
              {item.code === lang && <Check className="h-3.5 w-3.5" aria-hidden />}
            </button>
          ))}
          {lang !== 'id' && (
            <button
              type="button"
              onClick={() => {
                toggleOriginal();
                setOpen(false);
              }}
              aria-pressed={showOriginal}
              className="mt-1 w-full rounded-xl bg-lavender px-3 py-2 text-left text-xs font-semibold text-purple-deep hover:bg-lavender-deep"
            >
              {showOriginal ? 'Kembali ke terjemahan' : t('common.showOriginal')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
