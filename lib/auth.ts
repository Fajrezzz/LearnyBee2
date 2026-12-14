import 'server-only';
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/supabase/server';
import type { Profile } from '@/lib/types';

export async function getProfile(): Promise<{ user: any; profile: Profile | null } | null> {
  const { supabase, user } = await getSessionUser();
  if (!user) return null;
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (data) return { user, profile: data as Profile };
  const { data: created } = await supabase
    .from('profiles')
    .insert({ id: user.id, full_name: (user.user_metadata?.full_name as string) ?? '', email: user.email })
    .select('*')
    .maybeSingle();
  return { user, profile: (created as Profile) ?? null };
}

export async function requireUser() {
  const ctx = await getProfile();
  if (!ctx) redirect('/login?next=/app/select-mode');
  return ctx;
}

/** Server-side mode gate. Redirects instead of merely hiding UI. */
export async function requireMode(mode: 'student' | 'umkm') {
  const { supabase, user } = await getSessionUser();
  if (!user) redirect('/login?next=/app/select-mode');
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const profile = (data as Profile | null) ?? null;
  if (!profile) redirect('/app/select-mode');
  if (profile.current_mode !== mode) redirect(`/app/select-mode?need=${mode}`);
  return { supabase, user, profile };
}

/** Used by pages shared by both modes (Business Academy). Never exposes mode-specific data. */
export async function requireAnyMode() {
  const { supabase, user } = await getSessionUser();
  if (!user) redirect('/login?next=/app/select-mode');
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const profile = (data as Profile | null) ?? null;
  if (!profile) redirect('/app/select-mode');
  if (!profile.current_mode) redirect('/app/select-mode');
  return { supabase, user, profile };
}
