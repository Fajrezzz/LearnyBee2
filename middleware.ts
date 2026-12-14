import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

/**
 * Refreshes the Supabase auth session on every navigation.
 *
 * Server Components cannot write cookies during render, so without this
 * middleware an expired access token (1 hour) is never refreshed and the user
 * is silently logged out on the next page load. The middleware runs before
 * rendering, refreshes the token, and passes the updated cookies both to the
 * response and to the downstream request.
 *
 * It also honours the "Ingat sesi login" preference: when the user chose not
 * to be remembered, a marker cookie (`lb_session_only=1`) is present and auth
 * cookies are written without an expiry so the browser clears them on close.
 */
export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Keep public pages working when Supabase is not configured (local preview).
  if (!url || !anonKey) {
    return NextResponse.next({ request });
  }

  const sessionOnly = request.cookies.get('lb_session_only')?.value === '1';
  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          if (sessionOnly && name.startsWith('sb-')) {
            const sessionOptions = { ...options };
            delete sessionOptions.maxAge;
            delete sessionOptions.expires;
            response.cookies.set(name, value, sessionOptions);
          } else {
            response.cookies.set(name, value, options);
          }
        });
      },
    },
  });

  // IMPORTANT: do not run code between createServerClient and getUser() —
  // getUser() validates the token with Supabase Auth and triggers the refresh.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Gate the authenticated area at the edge so unauthenticated requests do not
  // hit the database at all. Fine-grained mode checks stay server-side.
  const path = request.nextUrl.pathname;
  if (!user && path.startsWith('/app')) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.search = `?next=${encodeURIComponent(path)}`;
    const redirect = NextResponse.redirect(loginUrl);
    // Preserve refreshed/cleared auth cookies on the redirect.
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Run on everything except static assets and image optimization files.
     * Auth pages and public pages are included because the session must be
     * refreshed there too (the header shows "Dashboard" for signed-in users).
     */
    '/((?!_next/static|_next/image|favicon.ico|assets/|icon.svg|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)',
  ],
};
