import type { APIRoute } from 'astro';
import { createServerSupabaseClient } from '../../../lib/supabase';

export const POST: APIRoute = async ({ request, cookies }) => {
  const supabase = createServerSupabaseClient(request, cookies);
  if (!supabase) {
    return new Response(
      JSON.stringify({
        error: 'Supabase belum dikonfigurasi. Lengkapi .env terlebih dahulu.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body: { email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Format request tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const email = (body.email || '').trim();
  const password = body.password || '';

  if (!email || !password) {
    return new Response(JSON.stringify({ error: 'Email dan kata sandi wajib diisi.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    const code = (error as { code?: string } | null)?.code || '';
    const msg = error?.message || '';
    let friendly = 'Email atau kata sandi salah. Silakan coba lagi.';

    if (code === 'email_not_confirmed' || msg.toLowerCase().includes('email not confirmed')) {
      friendly =
        'Email belum dikonfirmasi di Supabase. Buka Authentication → Users, atau jalankan SQL konfirmasi email.';
    } else if (msg.toLowerCase().includes('invalid api key')) {
      friendly = 'PUBLIC_SUPABASE_ANON_KEY di file .env tidak valid. Periksa kembali di Supabase Project Settings → API.';
    } else if (msg.toLowerCase().includes('fetch failed')) {
      friendly = 'Tidak dapat menghubungi server Supabase. Periksa PUBLIC_SUPABASE_URL di file .env dan koneksi internet.';
    }

    return new Response(JSON.stringify({ error: friendly, code }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data: adminRow, error: adminError } = await supabase
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', data.user.id)
    .maybeSingle();

  if (adminError) {
    await supabase.auth.signOut();
    return new Response(
      JSON.stringify({
        error: `Gagal memverifikasi status admin: ${adminError.message}`,
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (!adminRow) {
    await supabase.auth.signOut();
    return new Response(
      JSON.stringify({
        error: `Akun ${data.user.email} (ID: ${data.user.id}) belum terdaftar di tabel public.admin_users.`,
      }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return new Response(JSON.stringify({ ok: true, email: data.user.email }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
