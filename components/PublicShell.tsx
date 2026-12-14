import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { getSessionUser } from '@/lib/supabase/server';

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const { user } = await getSessionUser();
  return (
    <>
      <SiteHeader signedIn={Boolean(user)} />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: React.ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-gradient-to-b from-lavender/40 to-cream">
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-honey/20 blur-3xl" />
      <div className="container-page relative py-10 sm:py-14">
        {eyebrow && <div className="mb-3">{eyebrow}</div>}
        <h1 className="h-serif-lg max-w-3xl text-balance">{title}</h1>
        {description && <p className="lead mt-3 max-w-2xl">{description}</p>}
      </div>
    </section>
  );
}
