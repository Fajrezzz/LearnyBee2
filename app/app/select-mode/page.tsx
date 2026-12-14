import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth';
import { ModeChooser } from '@/components/app/ModeChooser';
import { Logo } from '@/components/ui/Logo';

export const metadata: Metadata = { title: 'Pilih Programmu' };

export default async function SelectModePage({
  searchParams,
}: {
  searchParams: Promise<{ switch?: string; need?: string; pick?: string }>;
}) {
  const { profile } = await requireUser();
  const params = await searchParams;
  const p = profile!;
  // A user who already has an active mode is here to (re)confirm or switch it.
  const isSwitch = p.current_mode !== null;
  const need = params.need === 'student' || params.need === 'umkm' ? params.need : undefined;
  const pick = params.pick === 'student' || params.pick === 'umkm' ? params.pick : undefined;

  return (
    <div className="min-h-dvh bg-cream">
      <header className="border-b border-line/70 bg-cream/90">
        <div className="container-page flex h-[68px] items-center justify-between">
          <Logo />
          <p className="text-xs font-semibold text-ink/60">{p.email}</p>
        </div>
      </header>
      <div className="container-page py-10 lg:py-14">
        <ModeChooser lastMode={p.last_mode} currentMode={p.current_mode} isSwitch={isSwitch} need={need} pick={pick} />
      </div>
    </div>
  );
}
