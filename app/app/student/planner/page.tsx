import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { PlannerClient } from '@/components/student/PlannerClient';
import type { PlannerTask } from '@/lib/types';
import { aiConfigured } from '@/lib/ai/provider';

export const metadata: Metadata = { title: 'Study Planner' };

export default async function PlannerPage() {
  const { supabase, user } = await requireMode('student');
  const { data } = await supabase
    .from('planner_tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('due_date', { ascending: true });
  return <PlannerClient initialTasks={(data as PlannerTask[]) ?? []} aiEnabled={aiConfigured()} />;
}
