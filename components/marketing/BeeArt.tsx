import Image from 'next/image';
import { cn } from '@/lib/utils';

/** Brand mascot illustration. Uses the supplied mascot artwork. */
export function BeeArt({ className, size = 420, priority = false }: { className?: string; size?: number; priority?: boolean }) {
  return (
    <Image
      src="/assets/bee-mascot.jpg"
      alt="Maskot lebah LearnyBee sedang membaca buku"
      width={size}
      height={size}
      priority={priority}
      className={cn('h-auto w-full select-none object-contain mix-blend-multiply', className)}
    />
  );
}

export function HoneyUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 18" className={cn('h-3 w-full max-w-[240px]', className)} aria-hidden preserveAspectRatio="none">
      <path d="M3 13C55 5 140 3 237 9" stroke="#FFD75E" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn('h-5 w-5', className)} aria-hidden>
      <path d="M12 2l2.2 6.1L20 10l-5.8 1.9L12 18l-2.2-6.1L4 10l5.8-1.9L12 2z" fill="#FFD75E" />
    </svg>
  );
}
