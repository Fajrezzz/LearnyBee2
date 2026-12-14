import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { callChat, aiEnabled } from '@/lib/ai/provider';

const bodySchema = z.object({
  goal: z.string().min(3).max(300),
  days: z.number().int().min(1).max(30).default(7),
  minutesPerDay: z.number().int().min(10).max(240).default(45),
  level: z.enum(['sd', 'smp', 'sma', 'utbk', 'kuliah', 'umum']).default('smp'),
  weak_subtests: z.array(z.string().max(80)).max(6).optional(),
  subjects: z.array(z.string().max(80)).max(10).optional(),
});

const planSchema = z.object({
  days: z.array(
    z.object({
      day: z.number().int().min(1).max(30),
      focus: z.string().min(2).max(120),
      tasks: z.array(
        z.object({
          title: z.string().min(2).max(160),
          minutes: z.number().int().min(5).max(240),
          type: z.enum(['materi', 'latihan', 'kuis', 'tryout', 'fokus', 'review']),
          hint: z.string().max(300).optional(),
        }),
      ).min(1).max(5),
    }),
  ).min(1).max(30),
});

const LEVEL_HINT: Record<string, string> = {
  sd: 'Siswa SD kelas 4–6. Tugas singkat dan konkret.',
  smp: 'Siswa SMP.',
  sma: 'Siswa SMA.',
  utbk: 'Persiapan UTBK SNBT. Utamakan subtes terlemah dan latihan timed.',
  kuliah: 'Mahasiswa.',
  umum: 'Pembelajar umum.',
};

/**
 * AI study planner: converts a goal into a day-by-day plan that the client can
 * save into the existing planner_tasks table.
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
  if (!aiEnabled()) {
    return NextResponse.json(
      { error: 'Fitur rencana belajar AI belum aktif di server ini (kunci API belum dikonfigurasi). Tambahkan jadwal secara manual.' },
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
  const { goal, days, minutesPerDay, level, weak_subtests, subjects } = parsed.data;

  const system = [
    'Kamu adalah perencana belajar LearnyBee. Susun rencana belajar harian yang realistis.',
    `Konteks pengguna: ${LEVEL_HINT[level] ?? LEVEL_HINT.umum}`,
    'Balas HANYA JSON valid dengan skema:',
    '{"days":[{"day":1,"focus":string,"tasks":[{"title":string,"minutes":number,"type":"materi|latihan|kuis|tryout|fokus|review","hint":string}]}]}',
    'Aturan:',
    `- Buat tepat ${days} hari, masing-masing 1–3 tugas.`,
    `- Total durasi tugas per hari harus sekitar ${minutesPerDay} menit.`,
    '- Tugas harus spesifik dan bisa langsung dikerjakan (mis. "Kerjakan 5 soal pecahan di Quiz Seru"), bukan "belajar matematika".',
    '- Sertakan setidaknya satu hari review dan satu latihan timed.',
    '- Jangan mengarang sumber atau janji nilai.',
  ].join('\n');

  const user = [
    `Tujuan belajar: ${goal}`,
    weak_subtests?.length ? `Subtes/subjek yang lemah: ${weak_subtests.join(', ')}` : '',
    subjects?.length ? `Mata pelajaran yang sedang dipelajari: ${subjects.join(', ')}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const ai = await callChat(
    [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    { json: true, temperature: 0.4, maxTokens: 2400, timeoutMs: 45000 },
  );
  if (!ai.ok) return NextResponse.json({ error: `AI tidak tersedia: ${ai.message}` }, { status: 502 });

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(ai.data);
  } catch {
    const match = ai.data.match(/\{[\s\S]*\}/);
    parsedJson = match ? JSON.parse(match[0]) : null;
  }
  const validated = planSchema.safeParse(parsedJson);
  if (!validated.success) {
    return NextResponse.json({ error: 'Format rencana dari AI tidak valid. Coba lagi.' }, { status: 502 });
  }

  return NextResponse.json({ plan: validated.data, model: ai.model });
}
