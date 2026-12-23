import type { APIRoute } from 'astro';

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export const POST: APIRoute = async ({ request, locals }) => {
  const supabase = locals.supabase!;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return new Response(JSON.stringify({ error: 'Form upload tidak valid.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const file = formData.get('file');
  const rawFolder = String(formData.get('folder') || 'uploads')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '');
  const folder = rawFolder || 'uploads';

  if (!(file instanceof File)) {
    return new Response(JSON.stringify({ error: 'Pilih file gambar terlebih dahulu.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return new Response(
      JSON.stringify({ error: 'Format gambar harus JPG, PNG, WebP, atau GIF.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (file.size > MAX_BYTES) {
    return new Response(JSON.stringify({ error: 'Ukuran gambar maksimal 5 MB.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = `${folder}/${uniqueName}`;
  const buffer = new Uint8Array(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage.from('media').upload(path, buffer, {
    contentType: file.type,
    cacheControl: '31536000',
    upsert: false,
  });

  if (uploadError) {
    return new Response(JSON.stringify({ error: `Gagal upload: ${uploadError.message}` }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data } = supabase.storage.from('media').getPublicUrl(path);
  return new Response(JSON.stringify({ ok: true, url: data.publicUrl, path }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
