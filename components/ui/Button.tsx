import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'honey' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary:
    'bg-purple text-white shadow-soft hover:bg-purple-dark active:translate-y-px disabled:bg-purple/50',
  secondary:
    'bg-lavender text-purple-deep hover:bg-lavender-deep active:translate-y-px disabled:opacity-60',
  ghost: 'bg-transparent text-purple-deep hover:bg-lavender/70 disabled:opacity-60',
  honey: 'bg-honey text-purple-deep shadow-soft hover:bg-honey-deep active:translate-y-px disabled:opacity-60',
  outline:
    'border border-line bg-white text-purple-deep hover:border-purple/40 hover:bg-lavender/40 disabled:opacity-60',
  danger: 'bg-rose-500 text-white hover:bg-rose-600 disabled:opacity-60',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3.5 text-[0.95rem] gap-2.5 sm:px-8',
};

const base =
  'inline-flex select-none items-center justify-center rounded-full font-semibold transition-all duration-200 disabled:cursor-not-allowed';

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  loading,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={props.disabled || loading}
      {...props}
    >
      {loading && (
        <span
          aria-hidden
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}
