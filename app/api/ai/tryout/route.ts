import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { generateTryoutPackage } from '@/lib/ai/generate';
import { aiConfigured } from '@/lib/ai/provider';
import { UTBK_SUBTESTS } from '@/lib/content/tryout';

const sectionSchema = z.object({
  code: z.enum(['PU', 'PBM', 'PK', 'LBI', 'LBE', 'PM']),
  count: z.number().int().min(0).max(10),
});

const bodySchema = z.object({
  title: z.string().max(120).optional(),
  sections: z.array(sectionSchema).min(1).max(6),
});

const lastCall = new Map<string, number>();
const MIN_INTERVAL_MS = 8000;

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Layanan belum dikonfigurasi di server ini (Supabase belum diatur). Coba lagi nanti.' },
      { status: 503 },
    );
  }
  const supabase = await createServerSupabase();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: 'Anda harus masuk terlebih dahulu.' }, { status: 401 });

  if (!aiConfigured()) {
    return NextResponse.json(
      { error: 'Fitur try out AI belum aktif di server ini (kunci API belum dikonfigurasi). Gunakan paket try out yang tersedia.' },
      { status: 503 },
    );
  }

  const previous = lastCall.get(auth.user.id) ?? 0;
  if (Date.now() - previous < MIN_INTERVAL_MS) {
    return NextResponse.json({ error: 'Tunggu beberapa detik sebelum membuat paket try out lagi.' }, { status: 429 });
  }
  lastCall.set(auth.user.id, Date.now());

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Body permintaan tidak valid.' }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: 'Data tidak valid.', issues: parsed.error.issues }, { status: 422 });

  const total = parsed.data.sections.reduce((sum, s) => sum + s.count, 0);
  if (total < 6 || total > 30) {
    return NextResponse.json({ error: 'Total soal harus antara 6 dan 30.' }, { status: 422 });
  }

  const nameByCode = new Map(UTBK_SUBTESTS.map((s) => [s.code, s.name]));
  const result = await generateTryoutPackage({
    title: parsed.data.title,
    sections: parsed.data.sections.map((s) => ({ code: s.code, name: nameByCode.get(s.code) ?? s.code, count: s.count })),
  });
  if (!result.ok) {
    return NextResponse.json({ error: `Gagal membuat try out dengan AI: ${result.reason}` }, { status: 502 });
  }

  return NextResponse.json({ pkg: result.pkg, model: result.model });
}
