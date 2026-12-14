import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { callChat, modeInfo } from '@/lib/ai/provider';
import { extractiveSummary, splitSentences, youtubeUrlToText } from '@/lib/ai/summarize';

const bodySchema = z.object({
  source_type: z.enum(['text', 'youtube', 'pdf']),
  text: z.string().max(60000).optional(),
  url: z.string().url().max(500).optional(),
  title: z.string().max(200).optional(),
  language: z.enum(['id', 'en', 'ja', 'ar', 'ms', 'ko']).default('id'),
  pdf_name: z.string().max(200).optional(),
});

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

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Body permintaan tidak valid.' }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Data tidak valid.', issues: parsed.error.issues }, { status: 422 });
  }
  const { source_type, text, url, title, language, pdf_name } = parsed.data;

  let sourceText = (text ?? '').trim();
  if (source_type === 'youtube') {
    if (!url) return NextResponse.json({ error: 'URL video YouTube wajib diisi.' }, { status: 422 });
    sourceText = sourceText ? `${sourceText}\n\n${url}` : youtubeUrlToText(url, title);
  }
  if (source_type === 'pdf') {
    if (!sourceText) {
      return NextResponse.json(
        {
          error:
            'Teks dari PDF belum tersedia di server. Ekstraksi PDF dilakukan di browser saat unggahan; jika hasilnya kosong (PDF hasil pindai), tempelkan teksnya secara manual.',
        },
        { status: 422 },
      );
    }
  }
  if (sourceText.length < 80) {
    return NextResponse.json({ error: 'Materi terlalu pendek. Minimal 80 karakter agar dapat diringkas.' }, { status: 422 });
  }
  if (sourceText.length > 60000) {
    return NextResponse.json({ error: 'Materi terlalu panjang. Maksimal 60.000 karakter.' }, { status: 422 });
  }

  const info = modeInfo();
  let result;

  if (info.mode === 'ai') {
    const prompt = `Ringkas materi belajar berikut untuk pelajar/mahasiswa Indonesia.
Balas HANYA dalam JSON valid dengan skema:
{"summary": string, "key_points": string[], "key_terms": [{"term": string, "meaning": string}], "practice_questions": [{"question": string, "answer": string}], "conclusion": string}
Aturan: gunakan bahasa ${language === 'id' ? 'Indonesia' : language}. Jangan menambahkan fakta yang tidak ada di materi. Jika materi tidak memadai, nyatakan keterbatasannya di "conclusion".

MATERI:
"""${sourceText.slice(0, 20000)}"""`;
    const ai = await callChat(
      [
        { role: 'system', content: 'Kamu adalah peringkas materi belajar yang akurat dan tidak mengarang sumber. Selalu membalas JSON valid.' },
        { role: 'user', content: prompt },
      ],
      { json: true, temperature: 0.2, maxTokens: 1800 },
    );
    if (ai.ok) {
      try {
        const parsedJson = JSON.parse(ai.data);
        result = {
          engine: 'ai' as const,
          model: ai.model,
          source_type,
          source_title: title ?? (url ? `Video: ${url}` : pdf_name) ?? 'Materi tempel',
          summary: String(parsedJson.summary ?? ''),
          key_points: Array.isArray(parsedJson.key_points) ? parsedJson.key_points.map(String) : [],
          key_terms: Array.isArray(parsedJson.key_terms) ? parsedJson.key_terms.map((t: any) => ({ term: String(t.term ?? ''), meaning: String(t.meaning ?? '') })) : [],
          practice_questions: Array.isArray(parsedJson.practice_questions)
            ? parsedJson.practice_questions.map((q: any) => ({ question: String(q.question ?? ''), answer: String(q.answer ?? '') }))
            : [],
          conclusion: String(parsedJson.conclusion ?? ''),
          word_count: sourceText.split(/\s+/).length,
        };
      } catch {
        const fallback = extractiveSummary(sourceText);
        result = {
          engine: 'extractive' as const,
          model: 'ringkas-ekstraktif-v1',
          source_type,
          source_title: title ?? pdf_name ?? 'Materi tempel',
          ...fallback,
          note: 'Respons AI tidak dapat diparse sebagai JSON sehingga digunakan ringkasan ekstraktif.',
        };
      }
    } else {
      const fallback = extractiveSummary(sourceText);
      result = {
        engine: 'extractive' as const,
        model: 'ringkas-ekstraktif-v1',
        source_type,
        source_title: title ?? pdf_name ?? 'Materi tempel',
        ...fallback,
        note: `AI tidak tersedia (${ai.message}). Hasil di bawah dibuat oleh peringkas ekstraktif otomatis, bukan model generatif.`,
      };
    }
  } else {
    const fallback = extractiveSummary(sourceText);
    result = {
      engine: 'extractive' as const,
      model: 'ringkas-ekstraktif-v1',
      source_type,
      source_title: title ?? (url ? `Video: ${url}` : pdf_name) ?? 'Materi tempel',
      ...fallback,
      note: 'AI belum aktif karena kunci API belum dikonfigurasi. Hasil di bawah dibuat oleh peringkas ekstraktif otomatis (mengambil kalimat utama dari sumber), bukan AI generatif.',
    };
  }

  const { data: saved, error: saveError } = await supabase
    .from('summaries')
    .insert({
      user_id: auth.user.id,
      source_type,
      source_title: result.source_title,
      engine: result.engine,
      content: result,
    })
    .select('id')
    .maybeSingle();

  return NextResponse.json({
    ...result,
    id: saved?.id ?? null,
    saved: Boolean(saved),
    save_error: saveError?.message ?? null,
    sentences_found: splitSentences(sourceText).length,
  });
}
