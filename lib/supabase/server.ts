import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/** True when server-side Supabase credentials are present. */
export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export async function createServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error('Supabase belum dikonfigurasi: isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local.');
  }
  const cookieStore = await cookies();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          /* called from a Server Component render: ignore */
        }
      },
    },
  });
}

/**
 * Returns the signed-in user, or `null` when there is no session.
 *
 * When Supabase is not configured at all (e.g. a fresh clone before `.env.local`
 * exists), this returns `{ supabase: null, user: null }` instead of throwing so
 * public pages still render and protected pages redirect to the login screen
 * with an explanation, rather than surfacing a 500 error.
 */
export async function getSessionUser() {
  if (!isSupabaseConfigured()) {
    return { supabase: null as unknown as Awaited<ReturnType<typeof createServerSupabase>>, user: null };
  }
  const supabase = await createServerSupabase();
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user ?? null };
}
