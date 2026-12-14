import { redirect } from 'next/navigation';
import { getProfile } from '@/lib/auth';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const ctx = await getProfile();
  if (!ctx) redirect('/login?next=/app/select-mode');
  return <>{children}</>;
}
