import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { FocusClient } from '@/components/student/FocusClient';

export const metadata: Metadata = { title: 'Focus Timer' };

export default async function FocusPage() {
  const { supabase, user } = await requireMode('student');
  const { data } = await supabase
    .from('focus_sessions')
    .select('id, minutes, label, completed_at')
    .eq('user_id', user.id)
    .order('completed_at', { ascending: false })
    .limit(20);
  return <FocusClient initialSessions={(data as any[]) ?? []} />;
}
