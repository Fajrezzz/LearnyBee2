import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { IdeasIndex } from '@/components/umkm/IdeasIndex';

export const metadata: Metadata = { title: 'Ide Bisnis' };

export default async function IdeasPage() {
  const { supabase, user } = await requireMode('umkm');
  const { data } = await supabase.from('idea_favorites').select('idea_slug').eq('user_id', user.id);
  return <IdeasIndex favorites={((data ?? []) as { idea_slug: string }[]).map((row) => row.idea_slug)} />;
}
