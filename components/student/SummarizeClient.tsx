'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { FileText, Upload, Sparkles, Copy, Check, Info } from 'lucide-react';
import { Tabs } from '@/components/ui/Tabs';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { Alert, Spinner } from '@/components/ui/Feedback';
import { Pill } from '@/components/ui/Badges';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import type { SummaryResult } from '@/lib/types';

type Source = 'text' | 'youtube' | 'pdf';

type PdfModule = { getDocument: (opts: { data: Uint8Array }) => { promise: Promise<any> } };

async function extractPdfText(file: File): Promise<string> {
  // Loaded on demand so the heavy parser never blocks the initial page.
  const url = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.min.mjs';
  const worker = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.worker.min.mjs';
  const mod = (await import(/* webpackIgnore: true */ url)) as { GlobalWorkerOptions: { workerSrc: string }; getDocument: PdfModule['getDocument'] };
  mod.GlobalWorkerOptions.workerSrc = worker;
  const buffer = new Uint8Array(await file.arrayBuffer());
  const doc = await mod.getDocument({ data: buffer }).promise;
  const pages: string[] = [];
  const limit = Math.min(doc.numPages, 40);
  for (let i = 1; i <= limit; i += 1) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((item: any) => item.str).join(' '));
  }
  return pages.join('\n\n');
}

export function SummarizeClient({ history }: { history: { id: string; source_title: string | null; engine: string; created_at: string; content: any }[] }) {
  const { lang } = useLanguage();
  const [source, setSource] = useState<Source>('text');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfName, setPdfName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onPdf(file: File | undefined) {
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Berkas harus berformat PDF.');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setError('Ukuran PDF maksimal 12 MB.');
      return;
    }
    setPdfBusy(true);
    setError(null);
    setPdfName(file.name);
    try {
      const extracted = await extractPdfText(file);
      if (extracted.trim().length < 80) {
        setError(
          'Teks tidak dapat diekstraksi dari PDF ini (kemungkinan hasil pindai/gambar). Tempelkan teksnya secara manual pada tab Tempel teks.',
        );
        setText('');
      } else {
        setText(extracted);
      }
    } catch {
      setError(
        'Ekstraksi PDF di browser gagal karena perpustakaan pemroses tidak dapat dimuat. Alternatif: tempelkan teks PDF pada tab Tempel teks.',
      );
    }
    setPdfBusy(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (source === 'youtube' && !/^https?:\/\//.test(url)) {
      setError('Masukkan URL video YouTube yang valid (diawali https://).');
      return;
    }
    if (source !== 'youtube' && text.trim().length < 80) {
      setError('Materi terlalu pendek. Minimal 80 karakter.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source_type: source,
          text: text.trim() || undefined,
          url: source === 'youtube' ? url.trim() : undefined,
          title: title.trim() || undefined,
          language: lang,
          pdf_name: pdfName ?? undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? 'Gagal membuat ringkasan.');
        setLoading(false);
        return;
      }
      setResult(data as SummaryResult);
    } catch {
      setError('Terjadi kesalahan jaringan. Coba lagi.');
    }
    setLoading(false);
  }

  function copy() {
    if (!result) return;
    const body = [
      result.summary,
      '',
      'Poin penting:',
      ...result.key_points.map((point) => `- ${point}`),
      '',
      'Istilah penting:',
      ...result.key_terms.map((term) => `- ${term.term}: ${term.meaning}`),
      '',
      'Latihan:',
      ...result.practice_questions.map((q) => `- ${q.question}`),
      '',
      `Kesimpulan: ${result.conclusion}`,
    ].join('\n');
    navigator.clipboard.writeText(body).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="lavender">Ringkas Materi</Pill>
        <h1 className="mt-3 h-serif-lg">Ringkas materi dalam hitungan detik</h1>
        <p className="lead mt-2 max-w-2xl">
          Pilih sumber materi: tautan video YouTube, berkas PDF/TXT, atau tempel teks. Ringkasan, poin penting, istilah, latihan,
          dan kesimpulan akan dibuat dari materi yang benar-benar kamu masukkan.
        </p>
      </div>

      <Card className="card-pad">
        <Tabs
          ariaLabel="Sumber materi"
          value={source}
          onChange={(value) => setSource(value)}
          items={[
            { value: 'youtube', label: 'Video YouTube' },
            { value: 'pdf', label: 'File PDF/TXT' },
            { value: 'text', label: 'Tempel teks' },
          ]}
          className="max-w-lg"
        />

        <form onSubmit={submit} className="mt-5 space-y-4">
          {source === 'youtube' && (
            <>
              <Field label="URL video YouTube" htmlFor="url" required>
                <Input id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" inputMode="url" />
              </Field>
              <Field label="Judul materi (opsional)" htmlFor="yt-title">
                <Input id="yt-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misalnya: Persamaan Linear SMP" />
              </Field>
              <Field label="Catatan atau transkrip (disarankan)" htmlFor="yt-notes" hint="Tempelkan transkrip/catatan agar ringkasan berbasis isi nyata, bukan hanya judul video.">
                <Textarea id="yt-notes" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tempel transkrip atau poin catatanmu di sini…" />
              </Field>
            </>
          )}

          {source === 'pdf' && (
            <div className="space-y-3">
              <div
                onClick={() => fileRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') fileRef.current?.click();
                }}
                role="button"
                tabIndex={0}
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-line bg-lavender/20 px-6 py-10 text-center transition hover:border-purple/50 hover:bg-lavender/40"
              >
                <Upload className="h-7 w-7 text-purple" aria-hidden />
                <p className="text-sm font-semibold text-purple-deep">
                  {pdfBusy ? 'Mengekstrak teks…' : pdfName ? pdfName : 'Pilih berkas PDF atau TXT'}
                </p>
                <p className="text-xs text-ink/60">PDF diproses di browser kamu; isi berkas tidak diunggah ke server.</p>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.txt,text/plain,application/pdf"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file && file.name.endsWith('.txt')) {
                      setPdfBusy(true);
                      setPdfName(file.name);
                      const content = await file.text();
                      setText(content);
                      setPdfBusy(false);
                    } else {
                      await onPdf(file);
                    }
                  }}
                />
              </div>
              <Field label="Teks materi (dapat diedit)" htmlFor="pdf-text" hint="Periksa hasil ekstraksi; perbaiki bila ada karakter yang hilang.">
                <Textarea id="pdf-text" value={text} onChange={(e) => setText(e.target.value)} className="min-h-[160px]" placeholder="Teks hasil ekstraksi akan muncul di sini…" />
              </Field>
            </div>
          )}

          {source === 'text' && (
            <>
              <Field label="Judul materi (opsional)" htmlFor="text-title">
                <Input id="text-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misalnya: Rangkuman Bab 3 Ekonomi Mikro" />
              </Field>
              <Field label="Tempel materi" htmlFor="paste" hint={`${text.trim().length.toLocaleString('id-ID')} karakter · minimal 80 karakter`} required>
                <Textarea
                  id="paste"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="min-h-[220px]"
                  placeholder="Tempel teks materi, catatan kuliah, atau artikel di sini…"
                />
              </Field>
            </>
          )}

          {error && <Alert tone="error">{error}</Alert>}

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" size="lg" loading={loading} disabled={pdfBusy}>
              <Sparkles className="h-4 w-4" aria-hidden />
              {loading ? 'Meringkas…' : 'Ringkas Sekarang'}
            </Button>
            {loading && <Spinner label="Memproses materi…" />}
          </div>
        </form>
      </Card>

      {result && (
        <Card className="card-pad">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Pill tone={result.engine === 'ai' ? 'green' : 'honey'}>{result.engine === 'ai' ? 'Dibuat AI' : 'Ringkas ekstraktif'}</Pill>
              <h2 className="mt-2 font-serif text-xl font-semibold text-purple-deep">Hasil ringkasan</h2>
              <p className="text-xs text-ink/60">
                Sumber: {result.source_title || 'Materi tempel'} · Mesin: {result.model} · {result.word_count ?? 0} kata
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={copy}>
                {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                {copied ? 'Tersalin' : 'Salin hasil'}
              </Button>
              <Link
                href={`/app/student/quiz?topic=${encodeURIComponent((result.source_title || result.key_terms[0]?.term || 'materi').slice(0, 80))}&material=${encodeURIComponent(text.slice(0, 4000))}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-purple/30 bg-white px-3.5 py-1.5 text-xs font-bold text-purple transition hover:border-purple hover:bg-lavender/40"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden /> Buat kuis dari materi ini
              </Link>
            </div>
          </div>

          {result.note && (
            <Alert tone="warning" className="mt-4">
              <strong className="flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5" aria-hidden /> Keterbatasan
              </strong>
              <span className="mt-1 block">{result.note}</span>
            </Alert>
          )}

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl bg-lavender/40 p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-purple-deep">
                <FileText className="h-4 w-4 text-purple" aria-hidden /> Ringkasan materi
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/85">{result.summary}</p>
            </section>
            <section className="rounded-2xl bg-honey/20 p-4">
              <h3 className="text-sm font-bold text-purple-deep">Poin penting</h3>
              <ul className="mt-2 space-y-1.5">
                {result.key_points.map((point, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-honey-deep" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-line p-4">
              <h3 className="text-sm font-bold text-purple-deep">Istilah penting</h3>
              <dl className="mt-2 space-y-2">
                {result.key_terms.map((term, i) => (
                  <div key={i}>
                    <dt className="text-sm font-semibold text-purple">{term.term}</dt>
                    <dd className="text-xs leading-relaxed text-ink/75">{term.meaning}</dd>
                  </div>
                ))}
                {result.key_terms.length === 0 && <p className="text-xs text-ink/60">Tidak ada istilah berulang yang terdeteksi.</p>}
              </dl>
            </section>
            <section className="rounded-2xl border border-line p-4">
              <h3 className="text-sm font-bold text-purple-deep">Pertanyaan latihan</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-4">
                {result.practice_questions.map((q, i) => (
                  <li key={i} className="text-sm leading-relaxed text-ink/85">
                    {q.question}
                    <details className="mt-1">
                      <summary className="cursor-pointer text-xs font-semibold text-purple">Lihat petunjuk jawaban</summary>
                      <p className="mt-1 text-xs leading-relaxed text-ink/70">{q.answer}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </section>
            <section className="rounded-2xl bg-purple p-4 text-white lg:col-span-2">
              <h3 className="text-sm font-bold">Kesimpulan</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/90">{result.conclusion}</p>
            </section>
          </div>
        </Card>
      )}

      {history.length > 0 && (
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Ringkasan tersimpan</h2>
          <ul className="mt-3 divide-y divide-line">
            {history.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-purple-deep">{item.source_title || 'Materi tanpa judul'}</p>
                  <p className="text-xs text-ink/60">
                    {item.engine === 'ai' ? 'AI' : 'Ekstraktif'} · {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <Link href="/app/student/summarize" className="shrink-0 text-xs font-semibold text-purple hover:underline">
                  tersimpan
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
