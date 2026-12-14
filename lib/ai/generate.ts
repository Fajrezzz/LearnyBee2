import { callChat, aiConfigured } from '@/lib/ai/provider';
import { z } from 'zod';
import type { QuizQuestion } from '@/lib/types';
import type { TryoutPackage } from '@/lib/content/tryout';
import { UTBK_SUBTESTS } from '@/lib/content/tryout';

const questionSchema = z.object({
  question: z.string().min(3).max(1200),
  options: z.array(z.string().min(1).max(400)).length(4),
  answer: z.number().int().min(0).max(3),
  explanation: z.string().min(1).max(1200),
  subtopic: z.string().max(80).optional(),
});

const quizSchema = z.object({
  questions: z.array(questionSchema).min(1).max(10),
});

const tryoutQuestionSchema = questionSchema.extend({
  section: z.string().min(1).max(8),
});

const tryoutSchema = z.object({
  questions: z.array(tryoutQuestionSchema).min(6).max(30),
});

export type QuizGenResult =
  | { ok: true; questions: QuizQuestion[]; model: string }
  | { ok: false; reason: string };

export type TryoutGenResult =
  | { ok: true; pkg: TryoutPackage; model: string }
  | { ok: false; reason: string };

const LEVEL_HINT: Record<string, string> = {
  sd: 'Siswa SD kelas 4–6. Bahasa sederhana, angka kecil, soal 1–2 langkah.',
  smp: 'Siswa SMP. Bahasa jelas, konsep inti, soal 2–3 langkah.',
  sma: 'Siswa SMA. Boleh notasi dan istilah teknis dengan penjelasan, soal 3–4 langkah.',
  utbk: 'Persiapan UTBK SNBT. Gaya soal penalaran, literasi, dan kuantitatif seperti SNBT.',
  kuliah: 'Mahasiswa. Tingkat akademik, sebutkan asumsi bila perlu.',
  umum: 'Pembelajar umum. Bahasa jelas dan aplikatif.',
};

const DIFFICULTY_HINT: Record<string, string> = {
  mudah: 'tingkat kesulitan mudah',
  sedang: 'tingkat kesulitan sedang',
  sulit: 'tingkat kesulitan sulit',
  campur: 'campuran mudah, sedang, dan sulit',
};

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
        return null;
      }
    }
    return null;
  }
}

/**
 * Generates multiple-choice questions with AI (Gemini or OpenAI-compatible).
 * Returns an empty/failed result when no key is configured so callers can
 * fall back to the curated bank without showing fake output.
 */
export async function generateQuizQuestions(input: {
  topic: string;
  level: string;
  difficulty: string;
  count: number;
  material?: string;
}): Promise<QuizGenResult> {
  if (!aiConfigured()) return { ok: false, reason: 'no_key' };
  const topic = input.topic.trim() || 'Latihan umum';
  const material = (input.material ?? '').trim().slice(0, 8000);
  const count = Math.min(10, Math.max(1, Math.round(input.count)));

  const system = [
    'Kamu adalah pembuat soal latihan untuk platform belajar LearnyBee (Indonesia).',
    'Balas HANYA JSON valid tanpa teks lain dengan skema:',
    '{"questions":[{"question":string,"options":[string,string,string,string],"answer":0-3,"explanation":string,"subtopic":string}]}',
    'Aturan:',
    '- Setiap soal punya tepat 4 pilihan (options), satu jawaban benar (answer = indeks 0..3), dan pembahasan singkat yang menjelaskan MENGAPA jawaban itu benar.',
    '- Jangan mengarang fakta atau kutipan. Jika materi diberikan, soal harus grounded pada materi; jangan keluar dari isi materi.',
    '- Bahasa mengikuti bahasa materi/topik (default Bahasa Indonesia).',
    '- Variasikan subtopik dan posisi jawaban benar.',
    '- Jangan memakai penanda huruf (A/B/C/D) di dalam teks options.',
  ].join('\n');

  const user = [
    `Buat ${count} soal pilihan ganda tentang: ${topic}.`,
    `Jenjang: ${LEVEL_HINT[input.level] ?? LEVEL_HINT.umum}`,
    `Tingkat: ${DIFFICULTY_HINT[input.difficulty] ?? 'campur'}.`,
    material ? `Materi sumber:\n"""${material}"""` : 'Tidak ada materi sumber; gunakan konsep standar topik tersebut.',
  ].join('\n\n');

  const ai = await callChat(
    [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    { json: true, temperature: 0.6, maxTokens: 2200, timeoutMs: 45000 },
  );
  if (!ai.ok) return { ok: false, reason: ai.message };

  const parsed = quizSchema.safeParse(extractJson(ai.data));
  if (!parsed.success) return { ok: false, reason: 'Format soal dari AI tidak valid.' };

  const questions: QuizQuestion[] = parsed.data.questions.slice(0, count).map((q, i) => ({
    id: `ai-${Date.now()}-${i}`,
    question: q.question,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    subtopic: q.subtopic?.trim() || topic,
  }));
  return { ok: true, questions, model: ai.model };
}

/**
 * Generates a full tryout package with AI: questions spread across the six
 * UTBK subtests with the requested per-section counts.
 */
export async function generateTryoutPackage(input: {
  title?: string;
  sections: { code: string; name: string; count: number }[];
  difficulty?: string;
}): Promise<TryoutGenResult> {
  if (!aiConfigured()) return { ok: false, reason: 'no_key' };
  const sections = input.sections.filter((s) => s.count > 0);
  const total = sections.reduce((sum, s) => sum + s.count, 0);
  if (total === 0 || total > 30) return { ok: false, reason: 'Jumlah soal try out harus 1–30.' };

  const sectionList = sections.map((s) => `- ${s.code} (${s.name}): ${s.count} soal`).join('\n');
  const system = [
    'Kamu adalah pembuat soal Try Out SNBT (UTBK) untuk platform belajar LearnyBee (Indonesia).',
    'Balas HANYA JSON valid tanpa teks lain dengan skema:',
    '{"questions":[{"section":"PU|PBM|PK|LBI|LBE|PM","question":string,"options":[string,string,string,string],"answer":0-3,"explanation":string,"subtopic":string}]}',
    'Aturan:',
    '- Ikuti jumlah soal per subtes PERSIS seperti diminta.',
    '- Setiap subtes memakai gaya SNBT yang sesuai: PU penalaran logis/analitis, PBM ejaan & kalimat efektif & bacaan, PK hitungan/kuantitatif, LBI literasi teks Indonesia, LBE literasi teks Inggris (teks soal berbahasa Indonesia, bacaan Inggris), PM penalaran matematika.',
    '- Tepat 4 pilihan, satu jawaban benar (indeks 0..3), pembahasan singkat yang jelas.',
    '- Jangan mengarang data atau sumber; soal harus mandiri (self-contained).',
    '- Variasikan posisi jawaban benar.',
  ].join('\n');

  const user = [
    'Buat paket Try Out SNBT dengan soal berikut:',
    sectionList,
    `Total: ${total} soal. Susun berurutan sesuai urutan subtes di atas.`,
  ].join('\n');

  const ai = await callChat(
    [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    { json: true, temperature: 0.6, maxTokens: 4000, timeoutMs: 60000 },
  );
  if (!ai.ok) return { ok: false, reason: ai.message };

  const parsed = tryoutSchema.safeParse(extractJson(ai.data));
  if (!parsed.success) return { ok: false, reason: 'Format soal try out dari AI tidak valid.' };

  const nameByCode = new Map(UTBK_SUBTESTS.map((s) => [s.code, s.name]));
  // Keep only questions whose section is requested, and honour per-section counts.
  const remaining = new Map(sections.map((s) => [s.code, s.count]));
  const questions: TryoutPackage['questions'] = [];
  parsed.data.questions.forEach((q, i) => {
    const code = q.section.toUpperCase();
    const left = remaining.get(code) ?? 0;
    if (left <= 0) return;
    remaining.set(code, left - 1);
    questions.push({
      id: `ai-${Date.now()}-${i}`,
      section: code,
      sectionName: nameByCode.get(code) ?? q.subtopic ?? code,
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
      subtopic: q.subtopic,
    });
  });
  if (questions.length < 6) return { ok: false, reason: 'AI tidak menghasilkan cukup soal yang valid.' };

  const minutes = Math.max(10, Math.round(questions.length * 1.8));
  const pkg: TryoutPackage = {
    slug: `ai-${Date.now()}`,
    title: input.title?.trim() || 'Try Out SNBT — Buatan AI',
    description: `Paket ${questions.length} soal yang dibuat oleh model AI${ai.model ? ` (${ai.model})` : ''} sesuai pilihan subtesmu. Gunakan sebagai latihan tambahan; selalu verifikasi pembahasan.`,
    durationMinutes: minutes,
    sections: sections
      .map((s) => ({
        code: s.code,
        name: s.name,
        count: questions.filter((q) => q.section === s.code).length,
      }))
      .filter((s) => s.count > 0),
    questions,
  };
  return { ok: true, pkg, model: ai.model };
}
