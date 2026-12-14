import { requireAnyMode } from '@/lib/auth';
import { AppShell } from '@/components/app/AppShell';

export default async function AcademyLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireAnyMode();
  return (
    <AppShell profile={profile} mode={profile.current_mode ?? 'student'}>
      {children}
    </AppShell>
  );
}
