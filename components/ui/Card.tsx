import { cn } from '@/lib/utils';

export function Card({
  className,
  children,
  as: Tag = 'div',
  ...rest
}: {
  className?: string;
  children: React.ReactNode;
  as?: 'div' | 'section' | 'article' | 'li';
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Tag className={cn('card', className)} {...(rest as any)}>
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'mx-auto max-w-2xl items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow}
      <h2 className="h-serif-lg text-balance">{title}</h2>
      {description && <p className="lead text-balance">{description}</p>}
    </div>
  );
}
