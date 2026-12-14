import type { Metadata } from 'next';
import { requireAnyMode } from '@/lib/auth';
import { AppShell } from '@/components/app/AppShell';
import { SettingsClient } from '@/components/app/SettingsClient';

export const metadata: Metadata = { title: 'Pengaturan' };

export default async function SettingsPage() {
  const { profile } = await requireAnyMode();
  return (
    <AppShell profile={profile} mode={profile.current_mode ?? 'student'}>
      <SettingsClient profile={profile} />
    </AppShell>
  );
}
