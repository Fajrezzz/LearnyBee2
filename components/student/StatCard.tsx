import { cn } from '@/lib/utils';

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = 'lavender',
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: React.ReactNode;
  tone?: 'lavender' | 'honey' | 'white' | 'purple';
}) {
  const tones = {
    lavender: 'bg-lavender/70',
    honey: 'bg-honey/25',
    white: 'bg-white',
    purple: 'bg-purple text-white',
  } as const;
  return (
    <div className={cn('rounded-3xl border border-line/60 p-4 shadow-soft sm:p-5', tones[tone])}>
      <div className="flex items-start justify-between gap-2">
        <p className={cn('text-[0.68rem] font-bold uppercase tracking-wider', tone === 'purple' ? 'text-white/75' : 'text-ink/60')}>{label}</p>
        {icon}
      </div>
      <p className={cn('mt-2 font-serif text-2xl font-semibold leading-none sm:text-3xl', tone === 'purple' ? 'text-white' : 'text-purple-deep')}>
        {value}
      </p>
      {hint && <p className={cn('mt-1.5 text-xs', tone === 'purple' ? 'text-white/75' : 'text-ink/65')}>{hint}</p>}
    </div>
  );
}
