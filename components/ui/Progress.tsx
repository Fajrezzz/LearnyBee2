import { cn } from '@/lib/utils';

export function ProgressBar({
  value,
  className,
  tone = 'purple',
  label,
}: {
  value: number;
  className?: string;
  tone?: 'purple' | 'honey' | 'green';
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const tones = { purple: 'bg-purple', honey: 'bg-honey-deep', green: 'bg-emerald-500' } as const;
  return (
    <div className={cn('w-full', className)}>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-lavender"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
      >
        <div className={cn('h-full rounded-full transition-all duration-500', tones[tone])} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function RingProgress({
  value,
  size = 96,
  stroke = 9,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: React.ReactNode;
}) {
  const pct = Math.max(0, Math.min(100, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#F0E5FF" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#8B5CC7"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center text-purple-deep">
        {label ?? <span className="text-lg font-bold">{Math.round(pct)}%</span>}
      </div>
    </div>
  );
}
