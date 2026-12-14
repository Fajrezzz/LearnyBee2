import { NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';
import { contactSchema, zodErrors } from '@/lib/validation';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Format permintaan tidak valid.' }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Periksa kembali isian formulir.', fields: zodErrors(parsed.error) }, { status: 422 });
  }
  const supabase = await createServerSupabase();
  const { error } = await supabase.from('contact_messages').insert({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
  });
  if (error) {
    return NextResponse.json(
      { error: 'Pesan belum dapat disimpan. Coba lagi beberapa saat atau kirim email langsung ke alamat resmi kami.' },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
