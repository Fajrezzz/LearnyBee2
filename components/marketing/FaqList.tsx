'use client';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-2.5">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className="overflow-hidden rounded-2xl border border-line bg-white">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-start gap-3 px-4 py-3.5 text-left"
            >
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
              <span className="flex-1 text-sm font-semibold leading-snug text-purple-deep">{item.q}</span>
              <ChevronDown className={cn('mt-0.5 h-4 w-4 shrink-0 text-ink/40 transition', isOpen && 'rotate-180')} aria-hidden />
            </button>
            {isOpen && <div className="border-t border-line/70 px-4 pb-4 pt-3 pl-11 text-sm leading-relaxed text-ink/75">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
