import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { UtbkClient } from '@/components/student/UtbkClient';
import type { TryoutResult } from '@/lib/types';

export const metadata: Metadata = { title: 'Perkembangan UTBK' };

export default async function UtbkPage() {
  const { supabase, user, profile } = await requireMode('student');
  const { data } = await supabase
    .from('tryout_attempts')
    .select('*')
    .eq('user_id', user.id)
    .order('submitted_at', { ascending: true })
    .limit(30);
  return <UtbkClient attempts={(data as TryoutResult[]) ?? []} target={profile.utbk_target} />;
}
