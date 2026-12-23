import { createServerClient, parseCookieHeader } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import type { AstroCookies } from 'astro';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY =
  import.meta.env.PUBLIC_SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY || '';

export function isSupabaseConfigured(): boolean {
  return Boolean(
    SUPABASE_URL &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_URL.includes('your-project-id') &&
      !SUPABASE_ANON_KEY.includes('your-anon-public-key')
  );
}

/**
 * Client publik read-only tanpa cookie untuk halaman SSR yang bisa di-cache CDN.
 */
export function createPublicSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Client SSR berbasis cookie HTTP untuk Admin Dashboard & API terproteksi.
 */
export function createServerSupabaseClient(request: Request, cookies: AstroCookies) {
  if (!isSupabaseConfigured()) return null;

  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get('Cookie') ?? '').map((c) => ({
          name: c.name,
          value: c.value ?? '',
        }));
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookies.set(name, value, {
            ...options,
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: import.meta.env.PROD,
          });
        });
      },
    },
  });
}

export async function getAuthenticatedAdmin(request: Request, cookies: AstroCookies) {
  const supabase = createServerSupabaseClient(request, cookies);
  if (!supabase) {
    return { supabase: null, user: null, isAdmin: false, configured: false };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { supabase, user: null, isAdmin: false, configured: true };
  }

  const { data: adminRow, error: adminError } = await supabase
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', user.id)
    .maybeSingle();

  if (adminError) {
    console.warn('Error checking admin_users:', adminError.message);
  }

  return {
    supabase,
    user,
    isAdmin: Boolean(adminRow),
    configured: true,
  };
}
