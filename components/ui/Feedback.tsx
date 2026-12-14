'use client';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export function Alert({
  tone = 'info',
  title,
  children,
  className,
}: {
  tone?: 'info' | 'success' | 'warning' | 'error';
  title?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  const tones = {
    info: 'bg-lavender/70 text-purple-deep ring-purple/20',
    success: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    warning: 'bg-honey/20 text-[#6b4f00] ring-honey/60',
    error: 'bg-rose-50 text-rose-700 ring-rose-200',
  } as const;
  const Icon = { info: Info, success: CheckCircle2, warning: AlertTriangle, error: AlertTriangle }[tone];
  return (
    <div role="status" className={cn('flex gap-3 rounded-2xl p-4 text-sm ring-1', tones[tone], className)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cn('break-words leading-relaxed', title ? 'mt-1' : '')}>{children}</div>}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line bg-white/60 px-6 py-12 text-center">
      {icon && <div className="text-purple/70">{icon}</div>}
      <p className="font-serif text-lg font-semibold text-purple-deep">{title}</p>
      {description && <p className="max-w-md text-sm text-ink/75">{description}</p>}
      {action}
    </div>
  );
}

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-ink/70" role="status">
      <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-purple border-t-transparent" />
      {label}
    </div>
  );
}

export function Toast({ message, tone = 'success', onClose }: { message: string; tone?: 'success' | 'error'; onClose?: () => void }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, 4200);
    return () => clearTimeout(timer);
  }, [onClose]);
  if (!visible) return null;
  return (
    <div
      role="status"
      className={cn(
        'fixed bottom-5 left-1/2 z-[70] flex w-[min(92vw,26rem)] -translate-x-1/2 items-start gap-3 rounded-2xl px-4 py-3 text-sm shadow-lift animate-pop',
        tone === 'success' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white',
      )}
    >
      <span className="flex-1">{message}</span>
      <button
        onClick={() => {
          setVisible(false);
          onClose?.();
        }}
        aria-label="Tutup"
        className="rounded-full p-1 hover:bg-white/20"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
