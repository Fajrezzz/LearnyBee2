'use client';
import { createBrowserClient } from '@supabase/ssr';

let cached: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (!cached) {
    cached = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }
  return cached;
}

export function isSupabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

const SESSION_ONLY_COOKIE = 'lb_session_only';

/**
 * Applies the "Ingat sesi login" preference. When the user does not want to be
 * remembered, Supabase auth cookies are rewritten as session cookies (no
 * expiry) so closing the browser ends the session, and a marker cookie tells
 * the middleware to keep writing refreshed cookies as session cookies too.
 */
export function applySessionPreference(remember: boolean) {
  if (typeof document === 'undefined') return;
  if (remember) {
    document.cookie = `${SESSION_ONLY_COOKIE}=; path=/; max-age=0; samesite=lax`;
    return;
  }
  document.cookie = `${SESSION_ONLY_COOKIE}=1; path=/; samesite=lax`;
  document.cookie.split('; ').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx === -1) return;
    const name = pair.slice(0, idx);
    if (!name.startsWith('sb-')) return;
    // Re-set without max-age/expires -> session cookie.
    document.cookie = `${name}=${pair.slice(idx + 1)}; path=/; samesite=lax`;
  });
}

/** Clears the session-only marker so the next login uses the default behaviour. */
export function clearSessionPreference() {
  if (typeof document === 'undefined') return;
  document.cookie = `${SESSION_ONLY_COOKIE}=; path=/; max-age=0; samesite=lax`;
}
