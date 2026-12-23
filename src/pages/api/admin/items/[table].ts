import type { APIRoute } from 'astro';
import { isManagedTable, TABLE_SCHEMAS } from '../../../../lib/validation';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ params, locals }) => {
  const table = params.table || '';
  if (!isManagedTable(table)) {
    return json({ error: 'Tabel tidak ditemukan.' }, 404);
  }

  const { data, error } = await locals
    .supabase!.from(table)
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) return json({ error: error.message }, 500);
  return json({ data });
};

export const POST: APIRoute = async ({ params, request, locals }) => {
  const table = params.table || '';
  if (!isManagedTable(table)) {
    return json({ error: 'Tabel tidak ditemukan.' }, 404);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Format JSON tidak valid.' }, 400);
  }

  const parsed = TABLE_SCHEMAS[table].safeParse(body);
  if (!parsed.success) {
    return json(
      { error: parsed.error.issues[0]?.message || 'Data tidak valid.', issues: parsed.error.issues },
      400
    );
  }

  const { data, error } = await locals.supabase!.from(table).insert(parsed.data).select().single();
  if (error) {
    const friendly =
      error.code === '23505'
        ? 'Slug URL sudah digunakan. Gunakan slug yang berbeda.'
        : error.message;
    return json({ error: friendly }, error.code === '23505' ? 409 : 500);
  }

  return json({ ok: true, data }, 201);
};

export const PUT: APIRoute = async ({ params, request, locals }) => {
  const table = params.table || '';
  if (!isManagedTable(table)) {
    return json({ error: 'Tabel tidak ditemukan.' }, 404);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: 'Format JSON tidak valid.' }, 400);
  }

  const id = typeof body.id === 'string' ? body.id.trim() : '';
  if (!id) {
    return json({ error: 'ID data wajib disertakan.' }, 400);
  }

  const parsed = TABLE_SCHEMAS[table].safeParse(body);
  if (!parsed.success) {
    return json(
      { error: parsed.error.issues[0]?.message || 'Data tidak valid.', issues: parsed.error.issues },
      400
    );
  }

  const { data, error } = await locals
    .supabase!.from(table)
    .update(parsed.data)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    const friendly =
      error.code === '23505'
        ? 'Slug URL sudah digunakan. Gunakan slug yang berbeda.'
        : error.message;
    return json({ error: friendly }, error.code === '23505' ? 409 : 500);
  }

  return json({ ok: true, data });
};

export const DELETE: APIRoute = async ({ params, url, locals }) => {
  const table = params.table || '';
  if (!isManagedTable(table)) {
    return json({ error: 'Tabel tidak ditemukan.' }, 404);
  }

  const id = url.searchParams.get('id')?.trim();
  if (!id) {
    return json({ error: 'Parameter id wajib diisi.' }, 400);
  }

  const { error } = await locals.supabase!.from(table).delete().eq('id', id);
  if (error) return json({ error: error.message }, 500);

  return json({ ok: true });
};
