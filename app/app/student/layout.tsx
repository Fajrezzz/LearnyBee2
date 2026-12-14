import { requireMode } from '@/lib/auth';
import { AppShell } from '@/components/app/AppShell';

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireMode('student');
  return (
    <AppShell profile={profile} mode="student">
      {children}
    </AppShell>
  );
}
