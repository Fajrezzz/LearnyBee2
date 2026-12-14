import { Suspense } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/auth/LoginForm';
import { getSessionUser } from '@/lib/supabase/server';

export const metadata: Metadata = { title: 'Masuk' };

export default async function LoginPage() {
  const { user } = await getSessionUser();
  if (user) redirect('/app/select-mode');
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-lavender/40" />}>
      <LoginForm />
    </Suspense>
  );
}
