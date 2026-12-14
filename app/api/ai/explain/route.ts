import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { callChat, modeInfo } from '@/lib/ai/provider';

const bodySchema = z.object({
  question: z.string().min(5).max(1500),
  options: z.array(z.string().min(1).max(400)).max(6).optional(),
  correctIndex: z.number().int().min(0).max(5).optional(),
  userIndex: z.number().int().min(0).max(5).nullable().optional(),
  explanation: z.string().max(1500).optional(),
  context: z.string().max(300).optional(),
  level: z.enum(['sd', 'smp', 'sma', 'utbk', 'kuliah', 'umum']).default('smp'),
});

const LEVEL_HINT: Record<string, string> = {
  sd: 'Siswa SD kelas 4–6. Kalimat pendek, analogi sederhana.',
  smp: 'Siswa SMP. Langkah pengerjaan jelas dan ringkas.',
  sma: 'Siswa SMA. Boleh notasi teknis dengan penjelasan.',
  utbk: 'Persiapan UTBK SNBT. Fokus strategi & penalaran cepat.',
  kuliah: 'Mahasiswa. Kerangka akademik, sebutkan asumsi.',
  umum: 'Pembelajar umum. Bahasa jelas dan aplikatif.',
};

/**
 * Generates a step-by-step explanation for a specific practice/quiz question.
 * Returns 503 when AI is not configured so the UI can simply hide the button.
 */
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

  if (modeInfo().mode !== 'ai') {
    return NextResponse.json(
      { error: 'Penjelasan AI belum aktif di server ini (kunci API belum dikonfigurasi).' },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Body permintaan tidak valid.' }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: 'Data tidak valid.', issues: parsed.error.issues }, { status: 422 });
  const { question, options, correctIndex, userIndex, explanation, context, level } = parsed.data;

  const optionLines = (options ?? []).map((opt, i) => `${String.fromCharCode(65 + i)}. ${opt}`).join('\n');
  const userLine =
    userIndex === undefined || userIndex === null || !options?.[userIndex]
      ? 'Pengguna belum menjawab.'
      : `Pengguna memilih ${String.fromCharCode(65 + userIndex)}. ${options[userIndex]}`;
  const correctLine =
    correctIndex !== undefined && options?.[correctIndex]
      ? `Jawaban benar: ${String.fromCharCode(65 + correctIndex)}. ${options[correctIndex]}`
      : '';

  const user = [
    context ? `Materi: ${context}` : '',
    `Soal:\n${question}`,
    optionLines ? `Pilihan:\n${optionLines}` : '',
    correctLine,
    userLine,
    explanation ? `Pembahasan singkat yang tersedia: ${explanation}` : '',
    'Jelaskan langkah demi langkah mengapa jawaban benar itu tepat, dan bila pengguna salah, tunjukkan di langkah mana kekeliruannya. Akhiri dengan satu tips singkat agar tidak terulang.',
  ]
    .filter(Boolean)
    .join('\n\n');

  const ai = await callChat(
    [
      {
        role: 'system',
        content: [
          'Kamu adalah Bee, tutor LearnyBee. Jelaskan soal latihan dengan langkah bertahap.',
          `Konteks pengguna: ${LEVEL_HINT[level] ?? LEVEL_HINT.smp}`,
          'Balas dalam Bahasa Indonesia, maksimal 180 kata, tanpa kalimat pembuka bertele-tele.',
          'Jangan mengarang fakta. Jika soal ambigu, sebutkan ambiguitasnya.',
        ].join('\n'),
      },
      { role: 'user', content: user },
    ],
    { temperature: 0.3, maxTokens: 500, timeoutMs: 45000 },
  );
  if (!ai.ok) return NextResponse.json({ error: `AI tidak tersedia: ${ai.message}` }, { status: 502 });

  return NextResponse.json({ explanation: ai.data, model: ai.model });
}
