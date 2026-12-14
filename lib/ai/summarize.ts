const STOPWORDS = new Set(
  `yang dan di ke dari untuk pada dengan adalah ini itu akan tidak juga dalam sebagai oleh karena agar atau tetapi bila jika saat setelah sebelum lebih sangat dapat bisa harus sudah belum hanya masih para kami kita anda kamu mereka dia ia nya pun lah kah per an se secara serta antara bagi terhadap melalui merupakan yaitu yakni seperti misalnya contohnya namun sedangkan adapun bahwa sehingga maka ketika tanpa adanya menjadi ada tak bukan satu dua tiga banyak sedikit semua setiap beberapa hal cara proses hasil tujuan fungsi manfaat jenis unsur faktor contoh pengertian menurut dasar utama penting perlu dilakukan digunakan membuat memiliki secara`.split(
    /\s+/,
  ),
);

export function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?…])\s+(?=[A-Z0-9"“"'(])/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
}

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOPWORDS.has(w));
}

function freq(text: string) {
  const map = new Map<string, number>();
  for (const w of words(text)) map.set(w, (map.get(w) ?? 0) + 1);
  return map;
}

/**
 * Deterministic extractive summariser. Used when no AI key is configured.
 * It never invents content: every sentence is taken from the source text.
 */
export function extractiveSummary(text: string) {
  const clean = text.trim();
  const sentences = splitSentences(clean);
  const sourceSentences = sentences.length ? sentences : [clean.slice(0, 600)];
  const counts = freq(clean);
  const scored = sourceSentences.map((sentence, index) => {
    const ws = words(sentence);
    const positional = index === 0 ? 1.35 : index === sourceSentences.length - 1 ? 1.1 : 1;
    const score = ws.reduce((sum, w) => sum + (counts.get(w) ?? 0), 0) / Math.sqrt(ws.length || 1);
    return { sentence, score: score * positional, index };
  });

  const top = [...scored].sort((a, b) => b.score - a.score).slice(0, 5).sort((a, b) => a.index - b.index);
  const key_point_indices = [...scored].sort((a, b) => b.score - a.score).slice(0, 4).sort((a, b) => a.index - b.index);

  const termCounts = [...counts.entries()].filter(([, c]) => c > 1).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const keyTerms = termCounts.map(([term]) => {
    const sentence = sourceSentences.find((s) => s.toLowerCase().includes(term));
    return {
      term,
      meaning: sentence ? truncate(sentence, 140) : 'Istilah muncul berulang pada teks sumber.',
    };
  });

  const practiceQuestions = key_term_questions(key_point_indices.map((s) => s.sentence));

  return {
    summary: top.map((s) => s.sentence).join(' '),
    key_points: key_point_indices.map((s) => s.sentence),
    key_terms: keyTerms,
    practice_questions: practiceQuestions,
    conclusion:
      top.length > 0
        ? `Inti teks sumber: ${truncate(top[top.length - 1].sentence, 220)}`
        : 'Teks terlalu pendek untuk diringkas. Tambahkan materi yang lebih lengkap.',
    word_count: clean.split(/\s+/).length,
  };
}

function truncate(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

function key_term_questions(sentences: string[]) {
  return sentences.slice(0, 3).map((sentence, index) => ({
    question: `Jelaskan dengan kata-katamu sendiri: ${truncate(sentence, 110)}`,
    answer: `Jawaban dapat diverifikasi pada teks sumber bagian ${index + 1}. Bandingkan jawabanmu dengan kalimat: "${truncate(sentence, 160)}".`,
  }));
}

export function youtubeUrlToText(url: string, title?: string) {
  return [
    `Materi ringkas dari video pembelajaran${title ? ` berjudul "${title}"` : ''}: ${url}`,
    'Catatan keterbatasan: LearnyBee tidak mengunduh transkrip video secara otomatis pada konfigurasi saat ini. Untuk ringkasan berbasis isi video, tempelkan transkrip atau catatanmu pada input teks.',
    'Gunakan ringkasan di bawah sebagai kerangka mencatat, lalu tuliskan tiga poin utama yang kamu dengar dari video.',
  ].join(' ');
}
