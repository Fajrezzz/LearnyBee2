import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { getSessionUser } from '@/lib/supabase/server';

export const metadata: Metadata = { title: 'Daftar' };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const { user } = await getSessionUser();
  if (user) redirect('/app/select-mode');
  const { mode } = await searchParams;
  const initialMode = mode === 'student' || mode === 'umkm' ? mode : undefined;
  return <RegisterForm initialMode={initialMode} />;
}
