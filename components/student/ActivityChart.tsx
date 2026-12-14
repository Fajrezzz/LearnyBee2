'use client';
import { useMemo } from 'react';
import { last14Days } from '@/lib/progress';

export function ActivityChart({ dates, label }: { dates: string[]; label?: string }) {
  const days = useMemo(() => last14Days(), []);
  const counts = days.map((d) => dates.filter((x) => x === d).length);
  const max = Math.max(1, ...counts);

  return (
    <div>
      <div className="flex h-36 items-end gap-1.5 sm:gap-2" role="img" aria-label={label ?? 'Aktivitas belajar 14 hari terakhir'}>
        {days.map((day, i) => {
          const count = counts[i];
          const height = count === 0 ? 6 : Math.max(12, (count / max) * 100);
          return (
            <div key={day} className="group relative flex flex-1 flex-col items-center justify-end gap-1">
              <span className="pointer-events-none absolute -top-7 hidden whitespace-nowrap rounded-lg bg-purple-deep px-2 py-1 text-[0.6rem] font-semibold text-white group-hover:block">
                {day.slice(8)}/{day.slice(5, 7)} · {count} aktivitas
              </span>
              <div
                className={count > 0 ? 'w-full rounded-t-lg bg-purple transition-all' : 'w-full rounded-t-lg bg-lavender'}
                style={{ height: `${height}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between text-[0.6rem] font-semibold uppercase tracking-wider text-ink/45">
        <span>{days[0].slice(8)}/{days[0].slice(5, 7)}</span>
        <span>Hari ini</span>
      </div>
    </div>
  );
}
