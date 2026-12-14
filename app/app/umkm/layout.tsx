import { requireMode } from '@/lib/auth';
import { AppShell } from '@/components/app/AppShell';

export default async function UmkmLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireMode('umkm');
  return (
    <AppShell profile={profile} mode="umkm">
      {children}
    </AppShell>
  );
}
