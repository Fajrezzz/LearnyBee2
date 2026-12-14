import { cn } from '@/lib/utils';

export function StreakCalendar({ activeDates, weeks = 12 }: { activeDates: string[]; weeks?: number }) {
  const set = new Set(activeDates);
  const cells: { date: string; active: boolean }[] = [];
  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - (weeks * 7 - 1));
  for (let i = 0; i < weeks * 7; i += 1) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    cells.push({ date: iso, active: set.has(iso) });
  }
  const columns = Array.from({ length: weeks }, (_, w) => cells.slice(w * 7, w * 7 + 7));

  return (
    <div className="overflow-x-auto scroll-thin">
      <div className="flex gap-1" role="img" aria-label="Kalender aktivitas 12 minggu terakhir">
        {columns.map((col, i) => (
          <div key={i} className="flex flex-col gap-1">
            {col.map((cell) => (
              <span
                key={cell.date}
                title={`${cell.date}${cell.active ? ' · ada aktivitas' : ''}`}
                className={cn('h-3 w-3 rounded-[3px] sm:h-3.5 sm:w-3.5', cell.active ? 'bg-purple' : 'bg-lavender')}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
