import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { GamesClient } from '@/components/student/GamesClient';

export const metadata: Metadata = { title: 'Main & Belajar' };

export default async function GamesPage() {
  const { supabase, user } = await requireMode('student');
  const { data } = await supabase
    .from('game_scores')
    .select('game, score, xp, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(10);
  return <GamesClient bestScores={(data as any[]) ?? []} />;
}
