import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { TryoutClient } from '@/components/student/TryoutClient';
import type { TryoutResult } from '@/lib/types';
import { aiConfigured } from '@/lib/ai/provider';

export const metadata: Metadata = { title: 'Try Out' };

export default async function TryoutPage() {
  const { supabase, user } = await requireMode('student');
  const { data } = await supabase
    .from('tryout_attempts')
    .select('*')
    .eq('user_id', user.id)
    .order('submitted_at', { ascending: false })
    .limit(10);
  return <TryoutClient history={(data as TryoutResult[]) ?? []} aiEnabled={aiConfigured()} />;
}
