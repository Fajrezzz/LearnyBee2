import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { generateQuizQuestions } from '@/lib/ai/generate';
import { aiConfigured } from '@/lib/ai/provider';

const bodySchema = z.object({
  topic: z.string().max(200).optional(),
  level: z.enum(['sd', 'smp', 'sma', 'utbk', 'kuliah', 'umum']).default('smp'),
  difficulty: z.enum(['mudah', 'sedang', 'sulit', 'campur']).default('campur'),
  count: z.number().int().min(1).max(10).default(5),
  material: z.string().max(12000).optional(),
});

/** In-memory soft throttle per user (best-effort; per serverless instance). */
const lastCall = new Map<string, number>();
const MIN_INTERVAL_MS = 4000;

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
      { error: 'Fitur buat soal AI belum aktif di server ini (kunci API belum dikonfigurasi). Gunakan bank soal LearnyBee.' },
      { status: 503 },
    );
  }

  const previous = lastCall.get(auth.user.id) ?? 0;
  if (Date.now() - previous < MIN_INTERVAL_MS) {
    return NextResponse.json({ error: 'Tunggu beberapa detik sebelum membuat soal lagi.' }, { status: 429 });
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

  const result = await generateQuizQuestions({ ...parsed.data, topic: parsed.data.topic ?? '' });
  if (!result.ok) {
    return NextResponse.json({ error: `Gagal membuat soal dengan AI: ${result.reason}` }, { status: 502 });
  }

  return NextResponse.json({ questions: result.questions, model: result.model });
}
