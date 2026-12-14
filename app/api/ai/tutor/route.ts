import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { callChat, modeInfo } from '@/lib/ai/provider';

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(30),
  level: z.string().max(40).default('smp'),
  language: z.enum(['id', 'en', 'ja', 'ar', 'ms', 'ko']).default('id'),
  conversation_id: z.string().uuid().optional(),
});

const LANG_NAME: Record<string, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
  ja: '日本語 (Japanese)',
  ar: 'العربية (Arabic)',
  ms: 'Bahasa Melayu',
  ko: '한국어 (Korean)',
};

const LEVEL_HINT: Record<string, string> = {
  sd: 'Siswa sekolah dasar (kelas 4–6). Gunakan kalimat pendek dan analogi sederhana.',
  smp: 'Siswa sekolah menengah pertama. Gunakan langkah pengerjaan yang jelas.',
  sma: 'Siswa sekolah menengah atas. Boleh menggunakan notasi dan istilah teknis dengan penjelasan.',
  utbk: 'Peserta persiapan UTBK. Fokus pada strategi pengerjaan dan penalaran cepat.',
  kuliah: 'Mahasiswa. Gunakan kerangka akademik dan sebutkan asumsi secara eksplisit.',
  umkm: 'Pelaku UMKM. Fokus pada penerapan praktis, angka, dan contoh usaha nyata.',
};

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
  if (!parsed.success) return NextResponse.json({ error: 'Data tidak valid.', issues: parsed.error.issues }, { status: 422 });

  const { messages, level, language, conversation_id } = parsed.data;
  const info = modeInfo();
  const langName = LANG_NAME[language] ?? 'Bahasa Indonesia';
  const levelHint = LEVEL_HINT[level] ?? LEVEL_HINT.smp;

  let reply: string;
  let engine: 'ai' | 'guide' = 'ai';
  let note: string | null = null;

  if (info.mode === 'ai') {
    const system = [
      'Kamu adalah Bee, tutor LearnyBee. Tugasmu membantu pengguna BELAJAR, bukan sekadar memberi jawaban.',
      `Jawab dalam ${langName}.`,
      `Konteks pengguna: ${levelHint}`,
      'Aturan:',
      '1. Mulai dengan satu kalimat yang memetakan apa yang ditanyakan.',
      '2. Berikan langkah atau petunjuk bertahap. Untuk soal, beri petunjuk langkah pertama lalu dorong pengguna mencoba, atau sertakan pembahasan lengkap bila pengguna memintanya.',
      '3. Jangan mengarang sumber, kutipan, atau data. Jika tidak yakin, nyatakan ketidakpastian secara eksplisit.',
      '4. Gunakan bahasa yang sesuai jenjang pengguna.',
      '5. Akhiri dengan satu pertanyaan singkat untuk memeriksa pemahaman.',
      '6. Jangan pernah meminta data pribadi sensitif.',
    ].join('\n');
    const ai = await callChat(
      [{ role: 'system', content: system }, ...messages.map((m) => ({ role: m.role, content: m.content }))],
      { temperature: 0.5, maxTokens: 1100 },
    );
    if (ai.ok) {
      reply = ai.data.trim();
    } else {
      engine = 'guide';
      const lastUser = messages.filter((m) => m.role === 'user').at(-1)?.content ?? '';
      reply = buildGuidedReply(lastUser, langName, level);
      note = `AI belum dapat dihubungi (${ai.message}). Balasan ini dibuat oleh panduan belajar otomatis LearnyBee, bukan model AI.`;
    }
  } else {
    engine = 'guide';
    const lastUser = messages.filter((m) => m.role === 'user').at(-1)?.content ?? '';
    reply = buildGuidedReply(lastUser, langName, level);
    note = 'Tutor AI Bee belum aktif karena kunci API belum dikonfigurasi di server. Balasan di bawah dibuat oleh panduan belajar otomatis, bukan model AI. Administrator dapat mengaktifkan GEMINI_API_KEY (gratis) atau AI_API_KEY.';
  }

  // persist conversation for the user
  let conversationId = conversation_id ?? null;
  const now = new Date().toISOString();
  if (conversationId) {
    const { data: existing } = await supabase
      .from('ai_conversations')
      .select('messages, user_id')
      .eq('id', conversationId)
      .maybeSingle();
    if (existing && existing.user_id === auth.user.id) {
      const history = Array.isArray(existing.messages) ? existing.messages : [];
      await supabase
        .from('ai_conversations')
        .update({
          messages: [...history, { role: 'user', content: messages.at(-1)?.content, at: now }, { role: 'assistant', content: reply, at: now }],
          updated_at: now,
        })
        .eq('id', conversationId)
        .eq('user_id', auth.user.id);
    } else {
      conversationId = null;
    }
  }
  if (!conversationId) {
    const { data: created } = await supabase
      .from('ai_conversations')
      .insert({
        user_id: auth.user.id,
        title: (messages.at(-1)?.content ?? 'Percakapan baru').slice(0, 60),
        messages: [
          ...messages.map((m) => ({ role: m.role, content: m.content, at: now })),
          { role: 'assistant', content: reply, at: now },
        ],
      })
      .select('id')
      .maybeSingle();
    conversationId = created?.id ?? null;
  }

  return NextResponse.json({ reply, engine, model: info.mode === 'ai' ? info.model : 'panduan-belajar-v1', note, conversation_id: conversationId });
}

function buildGuidedReply(question: string, langName: string, level: string) {
  const q = question.toLowerCase();
  const isMath = /(\d|x|y|=|persamaan|hitung|kali|bagi|tambah|kurang|pecahan|persen|luas|volume)/.test(q);
  const isBusiness = /(usaha|bisnis|harga|hpp|laba|modal|umkm|penjualan|pemasaran)/.test(q);

  const lines: string[] = [];
  if (langName.startsWith('Bahasa Indonesia')) {
    lines.push('Sebelum menjawab, mari pastikan arah pertanyaanmu.');
    lines.push(`Pertanyaanmu: "${question.slice(0, 180)}"`);
    lines.push('');
    if (isMath) {
      lines.push('**Langkah yang bisa kamu coba:**');
      lines.push('1. Tuliskan informasi yang diketahui dan yang ditanyakan.');
      lines.push('2. Tentukan rumus atau konsep yang menghubungkan keduanya.');
      lines.push('3. Substitusi angka, lalu hitung bertahap tanpa membulatkan terlalu dini.');
      lines.push('4. Periksa kembali apakah hasilnya masuk akal.');
      lines.push('');
      lines.push('Coba kerjakan langkah 1 dan 2 dulu, lalu kirim hasilnya. Aku akan memeriksa penalaranmu.');
    } else if (isBusiness) {
      lines.push('**Kerangka praktis:**');
      lines.push('1. Tentukan angka yang sudah kamu ketahui (harga jual, biaya bahan, biaya operasional).');
      lines.push('2. Hitung HPP per unit: (total biaya produksi) ÷ (jumlah unit).');
      lines.push('3. Tetapkan margin target, lalu hitung harga jual minimum.');
      lines.push('4. Uji dengan volume penjualan realistis dan periksa arus kas.');
      lines.push('');
      lines.push('Gunakan Kalkulator HPP di menu UMKM untuk memeriksa angka secara otomatis.');
    } else {
      lines.push('**Cara memulai:**');
      lines.push('1. Sebutkan konsep atau bab yang sedang kamu pelajari.');
      lines.push('2. Tuliskan bagian yang sudah kamu pahami.');
      lines.push('3. Tuliskan satu bagian yang masih membingungkan.');
      lines.push('');
      lines.push('Dengan begitu, penjelasan bisa diarahkan tepat pada bagian yang sulit.');
    }
    lines.push('');
    lines.push(`Catatan jenjang (${level}): sesuaikan kedalaman jawaban dengan tingkat pendidikanmu.`);
    lines.push('');
    lines.push('Sudahkah kamu mencoba langkah pertama? Ceritakan hasilnya agar kita bisa lanjut.');
  } else {
    lines.push('Bee AI Tutor is not active on this deployment yet (no API key configured).');
    lines.push('Here is a general study framework you can use right now:');
    lines.push('1. Write what you already know.');
    lines.push('2. Write the single question you want to answer.');
    lines.push('3. Try the first step and check it against the lesson material.');
    lines.push('');
    lines.push('Untuk penjelasan lengkap dalam bahasa Indonesia, gunakan mode panduan di atas.');
  }
  return lines.join('\n');
}
