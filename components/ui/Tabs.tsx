'use client';
import { cn } from '@/lib/utils';

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  className,
  ariaLabel,
}: {
  items: { value: T; label: React.ReactNode; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn('no-scrollbar flex gap-1.5 overflow-x-auto rounded-full bg-white p-1.5 shadow-soft ring-1 ring-line', className)}
    >
      {items.map((item) => (
        <button
          key={item.value}
          role="tab"
          aria-selected={value === item.value}
          onClick={() => onChange(item.value)}
          className={cn(
            'shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition',
            value === item.value ? 'bg-purple text-white shadow-soft' : 'text-purple-deep/75 hover:bg-lavender',
          )}
        >
          {item.label}
          {typeof item.count === 'number' && (
            <span className={cn('ml-2 text-xs', value === item.value ? 'text-white/80' : 'text-ink/50')}>{item.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}
