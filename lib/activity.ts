import type { Activity } from '@/lib/types';

export const ACTIVITY_XP: Record<Activity['kind'], number> = {
  material: 30,
  quiz: 40,
  game: 15,
  focus: 20,
  tryout: 60,
  academy: 35,
};

export const ACTIVITY_LABEL: Record<Activity['kind'], string> = {
  material: 'Materi selesai',
  quiz: 'Kuis selesai',
  game: 'Mini game',
  focus: 'Sesi fokus',
  tryout: 'Try out',
  academy: 'Business Academy',
};

export async function recordActivity(
  supabase: any,
  userId: string,
  input: { kind: Activity['kind']; title: string; detail?: string | null; xp?: number },
) {
  const xp = input.xp ?? ACTIVITY_XP[input.kind];
  const { data, error } = await supabase
    .from('study_activity')
    .insert({
      user_id: userId,
      kind: input.kind,
      title: input.title,
      detail: input.detail ?? null,
      xp,
    })
    .select('*')
    .maybeSingle();
  return { activity: data as Activity | null, error };
}
