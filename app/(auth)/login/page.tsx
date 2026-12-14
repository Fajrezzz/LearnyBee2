import { Suspense } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/auth/LoginForm';
import { getSessionUser } from '@/lib/supabase/server';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Masuk', path: '/login', noIndex: true });

export default async function LoginPage() {
  const { user } = await getSessionUser();
  if (user) redirect('/app/select-mode');
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-lavender/40" />}>
      <LoginForm />
    </Suspense>
  );
}
