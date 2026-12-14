'use client';
import { useMemo } from 'react';
import type { LedgerEntry } from '@/lib/types';
import { formatIDR } from '@/lib/utils';

export function LedgerChart({ entries }: { entries: LedgerEntry[] }) {
  const series = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    for (let i = 29; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      map.set(d.toISOString().slice(0, 10), { income: 0, expense: 0 });
    }
    entries.forEach((entry) => {
      const bucket = map.get(entry.entry_date);
      if (!bucket) return;
      if (entry.kind === 'income') bucket.income += Number(entry.amount);
      else bucket.expense += Number(entry.amount);
    });
    return Array.from(map.entries());
  }, [entries]);

  const max = Math.max(1, ...series.flatMap(([, v]) => [v.income, v.expense]));

  return (
    <div>
      <div className="flex h-40 items-end gap-[3px]" role="img" aria-label="Grafik pemasukan dan pengeluaran 30 hari terakhir">
        {series.map(([date, value]) => (
          <div key={date} className="group relative flex flex-1 flex-col justify-end gap-[2px]">
            <span className="pointer-events-none absolute -top-10 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-purple-deep px-2 py-1 text-[0.6rem] font-semibold text-white group-hover:block">
              {date.slice(8)}/{date.slice(5, 7)} · masuk {formatIDR(value.income)} · keluar {formatIDR(value.expense)}
            </span>
            <div
              className="w-full rounded-t-sm bg-emerald-400"
              style={{ height: `${value.income === 0 ? 2 : Math.max(4, (value.income / max) * 100)}%` }}
            />
            <div
              className="w-full rounded-b-sm bg-rose-300"
              style={{ height: `${value.expense === 0 ? 2 : Math.max(4, (value.expense / max) * 100)}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-4 text-[0.65rem] font-semibold text-ink/60">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-emerald-400" aria-hidden /> Pemasukan
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-rose-300" aria-hidden /> Pengeluaran
        </span>
        <span className="ml-auto">30 hari terakhir</span>
      </div>
    </div>
  );
}
