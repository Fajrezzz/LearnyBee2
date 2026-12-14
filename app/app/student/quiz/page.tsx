import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { QuizClient } from '@/components/student/QuizClient';
import type { QuizAttempt } from '@/lib/types';
import { aiConfigured } from '@/lib/ai/provider';

export const metadata: Metadata = { title: 'Quiz Seru' };

export default async function QuizPage({ searchParams }: { searchParams: Promise<{ topic?: string; material?: string }> }) {
  const { topic, material } = await searchParams;
  const { supabase, user, profile } = await requireMode('student');
  const { data } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(8);
  return (
    <QuizClient
      history={(data as QuizAttempt[]) ?? []}
      levelDefault={profile.education_level ?? 'smp'}
      aiEnabled={aiConfigured()}
      initialTopic={(topic ?? '').slice(0, 120)}
      initialMaterial={(material ?? '').slice(0, 6000)}
    />
  );
}
