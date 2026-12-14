import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth';
import { ModeChooser } from '@/components/app/ModeChooser';
import { AppShell } from '@/components/app/AppShell';
import { Logo } from '@/components/ui/Logo';

export const metadata: Metadata = { title: 'Pilih Programmu' };

export default async function SelectModePage({
  searchParams,
}: {
  searchParams: Promise<{ switch?: string }>;
}) {
  const { profile } = await requireUser();
  const params = await searchParams;
  const isSwitch = params.switch === '1';
  const p = profile!;

  return (
    <div className="min-h-dvh bg-cream">
      <header className="border-b border-line/70 bg-cream/90">
        <div className="container-page flex h-[68px] items-center justify-between">
          <Logo />
          <p className="text-xs font-semibold text-ink/60">{p.email}</p>
        </div>
      </header>
      <div className="container-page py-10 lg:py-14">
        <ModeChooser lastMode={p.last_mode} currentMode={p.current_mode} isSwitch={isSwitch} />
      </div>
    </div>
  );
}
