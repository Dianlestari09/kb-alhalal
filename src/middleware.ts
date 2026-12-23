import { defineMiddleware } from 'astro:middleware';
import { getAuthenticatedAdmin } from './lib/supabase';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLoginPage = pathname === '/admin/login' || pathname === '/admin/login/';
  const isAdminApi = pathname.startsWith('/api/admin/');

  if (!isAdminPage && !isAdminApi) {
    return next();
  }

  const { supabase, user, isAdmin, configured } = await getAuthenticatedAdmin(
    context.request,
    context.cookies
  );

  context.locals.supabase = supabase;
  context.locals.user = user;
  context.locals.isAdmin = isAdmin;
  context.locals.supabaseConfigured = configured;

  if (isLoginPage) {
    if (user && isAdmin) {
      return context.redirect('/admin');
    }
    return next();
  }

  if (isAdminApi) {
    if (!configured) {
      return new Response(
        JSON.stringify({
          error: 'Supabase belum dikonfigurasi. Isi PUBLIC_SUPABASE_URL dan PUBLIC_SUPABASE_ANON_KEY di .env.',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }
    if (!user) {
      return new Response(JSON.stringify({ error: 'Sesi habis. Silakan login kembali.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!isAdmin) {
      return new Response(
        JSON.stringify({ error: 'Akun ini belum terdaftar sebagai admin di tabel admin_users.' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }
    return next();
  }

  // Halaman /admin/* selain login
  if (isAdminPage && (!configured || !user || !isAdmin)) {
    const reason = !configured ? 'unconfigured' : user && !isAdmin ? 'forbidden' : '';
    return context.redirect(reason ? `/admin/login?error=${reason}` : '/admin/login');
  }

  return next();
});
