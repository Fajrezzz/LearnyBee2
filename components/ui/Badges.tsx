import { cn } from '@/lib/utils';

export function Pill({
  children,
  tone = 'lavender',
  className,
}: {
  children: React.ReactNode;
  tone?: 'lavender' | 'honey' | 'purple' | 'white' | 'green' | 'rose';
  className?: string;
}) {
  const tones = {
    lavender: 'bg-lavender text-purple-deep',
    honey: 'bg-honey/30 text-[#7a5a00] ring-1 ring-honey/60',
    purple: 'bg-purple text-white',
    white: 'bg-white/90 text-purple-deep ring-1 ring-line',
    green: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    rose: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  } as const;
  return <span className={cn('pill', tones[tone], className)}>{children}</span>;
}

export function SampleBadge({ label }: { label: string }) {
  return (
    <span className="pill bg-honey/25 text-[#7a5a00] ring-1 ring-honey/60">
      <span aria-hidden>●</span>
      {label}
    </span>
  );
}
