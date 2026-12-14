import Link from 'next/link';
import { cn } from '@/lib/utils';

export function BeeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('h-9 w-9', className)} role="img" aria-label="LearnyBee">
      <defs>
        <linearGradient id="beeBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE391" />
          <stop offset="100%" stopColor="#FFD75E" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="37" rx="15" ry="17" fill="url(#beeBody)" />
      <path d="M18.5 31.5c4 3 23 3 27 0" stroke="#8B5CC7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M17.5 40c4.5 3.2 24.5 3.2 29 0" stroke="#8B5CC7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <ellipse cx="16" cy="26" rx="7" ry="11" fill="#EDE4FF" opacity="0.95" transform="rotate(-24 16 26)" />
      <ellipse cx="48" cy="26" rx="7" ry="11" fill="#EDE4FF" opacity="0.95" transform="rotate(24 48 26)" />
      <circle cx="32" cy="15" r="8.5" fill="#38235D" />
      <path d="M25 25.5h14" stroke="#FFD75E" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="27" cy="17" r="1.9" fill="#FFF9F0" />
      <circle cx="37" cy="17" r="1.9" fill="#FFF9F0" />
    </svg>
  );
}

export function Logo({
  href = '/',
  compact = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn('group flex items-center gap-2.5', className)} aria-label="LearnyBee — From learning to doing.">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white shadow-soft ring-1 ring-line transition group-hover:-translate-y-0.5">
        <BeeMark className="h-8 w-8" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-serif text-[1.35rem] font-semibold tracking-tight text-purple-deep">
            Learny<span className="text-purple">Bee</span>
          </span>
          <span className="mt-0.5 block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink/60">
            From learning to doing.
          </span>
        </span>
      )}
    </Link>
  );
}
