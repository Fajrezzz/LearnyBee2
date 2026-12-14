'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, Flag, ListChecks, ArrowLeft, ArrowRight, CheckCircle2, XCircle, Circle, Printer } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Badges';
import { Alert } from '@/components/ui/Feedback';
import { Modal } from '@/components/ui/Modal';
import { ProgressBar } from '@/components/ui/Progress';
import { TRYOUT_PACKAGES, UTBK_SUBTESTS, type TryoutPackage } from '@/lib/content/tryout';
import { createClient } from '@/lib/supabase/client';
import { recordActivity } from '@/lib/activity';
import type { TryoutResult } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ExplainButton } from '@/components/student/ExplainButton';

type Stage = 'list' | 'instructions' | 'playing' | 'result';

export function TryoutClient({ history, aiEnabled = false }: { history: TryoutResult[]; aiEnabled?: boolean }) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>('list');
  const [pkg, setPkg] = useState<TryoutPackage | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState<{ answers: (number | null)[]; duration: number; scores: Record<string, { correct: number; total: number }> } | null>(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [printed, setPrinted] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiCounts, setAiCounts] = useState<Record<string, number>>({ PU: 2, PBM: 1, PK: 1, LBI: 1, LBE: 1, PM: 0 });
  const [aiPkg, setAiPkg] = useState<TryoutPackage | null>(null);
  const aiTotal = useMemo(() => Object.values(aiCounts).reduce((a, b) => a + b, 0), [aiCounts]);

  async function generateAiTryout() {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/tryout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sections: UTBK_SUBTESTS.map((s) => ({ code: s.code, count: Math.min(10, aiCounts[s.code] ?? 0) })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error ?? 'Gagal membuat try out AI.');
        return;
      }
      setAiPkg(data.pkg as TryoutPackage);
      setAiOpen(false);
    } catch {
      setAiError('Tidak dapat menghubungi server. Periksa koneksi internetmu.');
    } finally {
      setAiLoading(false);
    }
  }

  useEffect(() => {
    if (stage !== 'playing' || !pkg) return;
    if (timeLeft <= 0) {
      void submit(true);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, timeLeft, pkg]);

  function begin(selected: TryoutPackage) {
    setPkg(selected);
    setAnswers(new Array(selected.questions.length).fill(null));
    setIndex(0);
    setTimeLeft(selected.durationMinutes * 60);
    setStartedAt(Date.now());
    setResult(null);
    setSaved(false);
    setStage('instructions');
  }

  async function submit(auto = false) {
    if (!pkg) return;
    const duration = Math.floor((Date.now() - startedAt) / 1000);
    const scores: Record<string, { correct: number; total: number }> = {};
    pkg.questions.forEach((q, i) => {
      if (!scores[q.section]) scores[q.section] = { correct: 0, total: 0 };
      scores[q.section].total += 1;
      if (answers[i] === q.answer) scores[q.section].correct += 1;
    });
    setResult({ answers: [...answers], duration, scores });
    setStage('result');
    setConfirmOpen(false);

    const correctCount = pkg.questions.filter((q, i) => answers[i] === q.answer).length;
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Sesi berakhir. Hasil tidak dapat disimpan.');
      return;
    }
    const { error: err } = await supabase.from('tryout_attempts').insert({
      user_id: userData.user.id,
      package_slug: pkg.slug,
      answers,
      scores,
      correct_count: correctCount,
      total_questions: pkg.questions.length,
      duration_seconds: duration,
    });
    if (err) {
      setError(`Hasil tidak tersimpan: ${err.message}`);
      return;
    }
    await recordActivity(supabase, userData.user.id, {
      kind: 'tryout',
      title: `Try Out: ${pkg.title}`,
      detail: `${correctCount}/${pkg.questions.length} benar${auto ? ' · waktu habis' : ''}`,
      xp: 60,
    });
    setSaved(true);
    router.refresh();
  }

  function downloadPdf() {
    if (!pkg) return;
    setPrinted(true);
    const win = window.open('', '_blank', 'width=900,height=1200');
    if (!win) {
      setError('Popup diblokir browser. Izinkan popup untuk mengunduh versi PDF.');
      return;
    }
    const html = buildPrintableHtml(pkg);
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 600);
  }

  const answeredCount = answers.filter((a) => a !== null).length;

  if (stage === 'list') {
    return (
      <div className="space-y-5">
        <div>
          <Pill tone="lavender">
            <ListChecks className="h-3.5 w-3.5" aria-hidden /> Try Out
          </Pill>
          <h1 className="mt-3 h-serif-lg">Simulasi ujian dengan enam subtes</h1>
          <p className="lead mt-2 max-w-2xl">
            Paket contoh berisi soal orisinal dengan timer, navigasi soal, konfirmasi pengiriman, dan pembahasan lengkap. Hasil try out
            bukan prediksi nilai UTBK sebenarnya.
          </p>
        </div>

        <Card className="card-pad">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <Pill tone="honey">Baru · AI</Pill>
              <h2 className="mt-2 font-serif text-lg font-semibold text-purple-deep">Buat try out sendiri dengan AI</h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink/75">
                Pilih jumlah soal per subtes, lalu AI menyusun paket try out baru lengkap dengan pembahasan. Cocok untuk latihan
                tambahan setelah paket contoh selesai.
              </p>
            </div>
            <Button onClick={() => setAiOpen((v) => !v)} variant={aiOpen ? 'outline' : 'primary'}>
              {aiOpen ? 'Tutup' : 'Atur paket AI'}
            </Button>
          </div>
          {aiOpen && (
            <div className="mt-4 space-y-3 border-t border-line pt-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {UTBK_SUBTESTS.map((s) => (
                  <label key={s.code} className="rounded-2xl bg-lavender/40 p-3 text-sm">
                    <span className="block text-[0.7rem] font-bold uppercase tracking-wider text-purple">{s.code}</span>
                    <span className="mt-0.5 block text-xs font-semibold text-purple-deep">{s.name}</span>
                    <input
                      type="number"
                      min={0}
                      max={6}
                      value={aiCounts[s.code] ?? 0}
                      onChange={(e) => setAiCounts((prev) => ({ ...prev, [s.code]: Math.max(0, Math.min(6, Number(e.target.value) || 0)) }))}
                      className="mt-2 w-full rounded-xl border border-line bg-white px-2 py-1.5 text-sm font-semibold text-purple-deep focus:border-purple focus:outline-none"
                      aria-label={`Jumlah soal ${s.name}`}
                    />
                  </label>
                ))}
              </div>
              <p className="text-xs text-ink/60">Total {aiTotal} soal. Pilih 6–30 soal agar paket layak dikerjakan.</p>
              {aiError && <Alert tone="error">{aiError}</Alert>}
              <Button onClick={generateAiTryout} disabled={aiLoading || aiTotal < 6 || aiTotal > 30}>
                {aiLoading ? 'Menyusun soal… (bisa 10–30 detik)' : 'Buat paket try out AI'}
              </Button>
            </div>
          )}
        </Card>

        {aiPkg && (
          <Card className="card-pad border-2 border-purple/40">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <Pill tone="honey">Paket AI · siap dipakai</Pill>
                <h2 className="mt-2 font-serif text-lg font-semibold text-purple-deep">{aiPkg.title}</h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink/75">{aiPkg.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {aiPkg.sections.map((section) => (
                    <span key={section.code} className="rounded-full bg-honey/30 px-2.5 py-1 text-[0.65rem] font-semibold text-[#6b4f00]">
                      {section.code} · {section.name} ({section.count})
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink/60">
                  {aiPkg.questions.length} soal · {aiPkg.durationMinutes} menit · pembahasan tersedia setelah pengiriman
                </p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => begin(aiPkg)}>Mulai try out AI</Button>
                <Button variant="outline" onClick={() => setAiPkg(null)}>
                  Hapus
                </Button>
              </div>
            </div>
          </Card>
        )}

        {TRYOUT_PACKAGES.map((item) => (
          <Card key={item.slug} className="card-pad">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-serif text-lg font-semibold text-purple-deep">{item.title}</h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink/75">{item.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.sections.map((section) => (
                    <span key={section.code} className="rounded-full bg-lavender/70 px-2.5 py-1 text-[0.65rem] font-semibold text-purple-deep">
                      {section.code} · {section.name} ({section.count})
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink/60">
                  {item.questions.length} soal · {item.durationMinutes} menit · pembahasan tersedia setelah pengiriman
                </p>
              </div>
              <Button onClick={() => begin(item)}>Mulai try out</Button>
            </div>
          </Card>
        ))}

        {history.length > 0 && (
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Riwayat try out</h2>
            <ul className="mt-3 divide-y divide-line">
              {history.map((attempt) => {
                const pkgData = TRYOUT_PACKAGES.find((p) => p.slug === attempt.package_slug);
                return (
                  <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <div>
                      <p className="text-sm font-semibold text-purple-deep">{pkgData?.title ?? attempt.package_slug}</p>
                      <p className="text-xs text-ink/60">
                        {new Date(attempt.submitted_at).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} ·{' '}
                        {Math.floor(attempt.duration_seconds / 60)} menit
                      </p>
                    </div>
                    <span className="rounded-full bg-lavender px-3 py-1 text-xs font-bold text-purple-deep">
                      {attempt.correct_count}/{attempt.total_questions}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        )}
      </div>
    );
  }

  if (stage === 'instructions' && pkg) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Card className="card-pad">
          <Pill tone="honey">Instruksi</Pill>
          <h1 className="mt-3 font-serif text-xl font-semibold text-purple-deep">{pkg.title}</h1>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink/80">
            <li>Ujian berlangsung {pkg.durationMinutes} menit dan berjalan otomatis saat kamu menekan Mulai.</li>
            <li>Total {pkg.questions.length} soal dari enam subtes. Gunakan navigasi nomor untuk berpindah soal.</li>
            <li>Jawaban dapat diubah sebelum dikirim. Pastikan kamu telah memeriksa seluruh soal.</li>
            <li>Setelah dikirim, jawaban tidak dapat diubah. Pembahasan akan ditampilkan.</li>
            <li>Jika waktu habis, jawaban yang sudah dipilih akan otomatis dikirim.</li>
          </ol>
          <Alert tone="warning" className="mt-4">
            Hasil try out adalah alat latihan, bukan prediksi nilai UTBK sebenarnya. Skor resmi hanya dikeluarkan oleh penyelenggara ujian.
          </Alert>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button onClick={() => setStage('playing')}>Mulai sekarang</Button>
            <Button variant="outline" onClick={() => setStage('list')}>
              Kembali
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (stage === 'playing' && pkg) {
    const question = pkg.questions[index];
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Pill tone="lavender">
            {question.section} · {question.sectionName}
          </Pill>
          <div className={cn('pill', timeLeft < 120 ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200' : 'bg-white text-purple-deep ring-1 ring-line')}>
            <Clock className="h-3.5 w-3.5" aria-hidden /> {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
        <ProgressBar value={(answeredCount / pkg.questions.length) * 100} label="Soal terjawab" />

        <div className="grid gap-4 lg:grid-cols-[1fr_200px]">
          <Card className="card-pad">
            <p className="text-[0.65rem] font-bold uppercase tracking-wider text-purple">
              Soal {index + 1} dari {pkg.questions.length}
            </p>
            <h2 className="mt-2 font-serif text-lg font-semibold leading-snug text-purple-deep">{question.question}</h2>
            <div className="mt-4 space-y-2" role="radiogroup" aria-label="Pilihan jawaban">
              {question.options.map((option, i) => {
                const active = answers[index] === i;
                return (
                  <button
                    key={option}
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      const next = [...answers];
                      next[index] = i;
                      setAnswers(next);
                    }}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition',
                      active ? 'border-purple bg-lavender/60 text-purple-deep' : 'border-line bg-white hover:border-purple/40 hover:bg-lavender/25',
                    )}
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current text-xs font-bold">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <Button variant="outline" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
                <ArrowLeft className="h-4 w-4 flip" aria-hidden /> Sebelumnya
              </Button>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={() => setAnswers((prev) => { const next = [...prev]; next[index] = null; return next; })}>
                  Kosongkan
                </Button>
                {index + 1 < pkg.questions.length ? (
                  <Button onClick={() => setIndex((i) => i + 1)}>
                    Berikutnya <ArrowRight className="h-4 w-4 flip" aria-hidden />
                  </Button>
                ) : (
                  <Button variant="honey" onClick={() => setConfirmOpen(true)}>
                    <Flag className="h-4 w-4" aria-hidden /> Kirim jawaban
                  </Button>
                )}
              </div>
            </div>
          </Card>

          <Card className="card-pad">
            <h3 className="text-[0.65rem] font-bold uppercase tracking-wider text-ink/50">Navigasi soal</h3>
            <div className="mt-2 grid grid-cols-5 gap-1.5 lg:grid-cols-4">
              {pkg.questions.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => setIndex(i)}
                  className={cn(
                    'grid h-8 place-items-center rounded-lg border text-xs font-bold transition',
                    i === index
                      ? 'border-purple bg-purple text-white'
                      : answers[i] !== null
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                        : 'border-line bg-white text-ink/60 hover:border-purple/40',
                  )}
                  aria-label={`Soal ${i + 1}${answers[i] !== null ? ', sudah dijawab' : ', belum dijawab'}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink/60">
              Terjawab {answeredCount}/{pkg.questions.length}
            </p>
            <Button className="mt-3 w-full" variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
              Kirim jawaban
            </Button>
          </Card>
        </div>

        <Modal
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          title="Kirim jawaban try out?"
          footer={
            <>
              <Button variant="outline" onClick={() => setConfirmOpen(false)}>
                Periksa lagi
              </Button>
              <Button onClick={() => submit()}>Ya, kirim jawaban</Button>
            </>
          }
        >
          <p className="text-sm leading-relaxed text-ink/80">
            Kamu telah menjawab <strong>{answeredCount}</strong> dari <strong>{pkg.questions.length}</strong> soal. Jawaban yang kosong
            dihitung salah. Setelah dikirim, jawaban tidak dapat diubah.
          </p>
          {error && <Alert tone="error" className="mt-3">{error}</Alert>}
        </Modal>
      </div>
    );
  }

  if (stage === 'result' && pkg && result) {
    const correctCount = pkg.questions.filter((q, i) => result.answers[i] === q.answer).length;
    return (
      <div className="space-y-5">
        <Card className="card-pad">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <Pill tone="green">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Jawaban terkirim
              </Pill>
              <h1 className="mt-3 font-serif text-xl font-semibold text-purple-deep">{pkg.title}</h1>
              <p className="mt-1 text-sm text-ink/70">
                {correctCount} dari {pkg.questions.length} benar · durasi {Math.floor(result.duration / 60)} menit {result.duration % 60} detik
              </p>
              {saved && <p className="mt-1 text-xs text-emerald-600">Hasil tersimpan di akunmu dan masuk ke analisis UTBK.</p>}
              {error && <Alert tone="error" className="mt-2">{error}</Alert>}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={downloadPdf}>
                <Printer className="h-4 w-4" aria-hidden /> Unduh soal (PDF)
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setStage('list');
                  setPkg(null);
                  setResult(null);
                }}
              >
                Selesai
              </Button>
            </div>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {UTBK_SUBTESTS.map((subtest) => {
              const data = result.scores[subtest.code];
              if (!data) return null;
              const percent = data.total ? Math.round((data.correct / data.total) * 100) : 0;
              return (
                <div key={subtest.code} className="rounded-2xl border border-line p-3">
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">{subtest.code}</p>
                  <p className="mt-0.5 text-sm font-semibold text-purple-deep">{subtest.name}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <ProgressBar value={percent} tone={percent >= 70 ? 'green' : percent >= 40 ? 'honey' : 'purple'} />
                    <span className="shrink-0 text-xs font-bold text-purple-deep">
                      {data.correct}/{data.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 rounded-2xl bg-honey/20 p-3 text-xs leading-relaxed text-[#6b4f00]">
            Catatan: hasil ini merupakan latihan mandiri, bukan prediksi nilai UTBK sebenarnya.
          </p>
        </Card>

        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Pembahasan jawaban</h2>
          <ol className="mt-3 space-y-3">
            {pkg.questions.map((q, i) => {
              const userAnswer = result.answers[i];
              const isCorrect = userAnswer === q.answer;
              const isEmpty = userAnswer === null;
              return (
                <li key={q.id} className="rounded-2xl border border-line p-3.5">
                  <div className="flex items-start gap-2">
                    {isEmpty ? (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" aria-label="Kosong" />
                    ) : isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-label="Benar" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-label="Salah" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/45">
                        {i + 1} · {q.sectionName}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold leading-relaxed text-purple-deep">{q.question}</p>
                      <p className="mt-1.5 text-xs text-ink/70">
                        Jawabanmu:{' '}
                        {isEmpty ? (
                          <span className="font-semibold text-ink/50">kosong</span>
                        ) : (
                          <span className={isCorrect ? 'font-semibold text-emerald-600' : 'font-semibold text-rose-600'}>
                            {String.fromCharCode(65 + (userAnswer as number))}. {q.options[userAnswer as number]}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-ink/70">
                        Jawaban benar: <strong className="text-emerald-700">{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</strong>
                      </p>
                      <p className="mt-1.5 rounded-xl bg-lavender/40 p-2.5 text-xs leading-relaxed text-purple-deep">{q.explanation}</p>
                      <ExplainButton
                        className="mt-2"
                        aiEnabled={aiEnabled}
                        question={q.question}
                        options={q.options}
                        correctIndex={q.answer}
                        userIndex={userAnswer}
                        explanation={q.explanation}
                        context={`Try Out SNBT — ${q.sectionName}`}
                        level="utbk"
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>
        <p className="text-[0.68rem] text-ink/55">
          {printed ? 'Versi cetak telah dibuka di jendela baru. Pilih “Simpan sebagai PDF” pada dialog cetak untuk mengunduh.' : 'Tombol unduh membuka dialog cetak browser; pilih “Simpan sebagai PDF”.'}
        </p>
      </div>
    );
  }

  return null;
}

function buildPrintableHtml(pkg: TryoutPackage) {
  const questions = pkg.questions
    .map(
      (q, i) => `<section class="q">
        <p class="meta">${q.section} · ${q.sectionName}</p>
        <p class="question">${i + 1}. ${escapeHtml(q.question)}</p>
        <ol type="A">${q.options.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ol>
      </section>`,
    )
    .join('');
  return `<!doctype html><html lang="id"><head><meta charset="utf-8" /><title>${escapeHtml(pkg.title)}</title>
  <style>
    body{font-family:Georgia,'Times New Roman',serif;margin:36px;color:#2c2338}
    h1{font-size:22px;margin-bottom:4px}
    .sub{font-family:Arial,sans-serif;font-size:12px;color:#5c5468;margin-bottom:18px}
    .q{margin-bottom:16px;page-break-inside:avoid}
    .meta{font-family:Arial,sans-serif;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#8B5CC7;margin:0}
    .question{font-size:14px;margin:4px 0 6px;line-height:1.5}
    ol{margin:0 0 0 18px;padding:0;font-size:13px;line-height:1.6;font-family:Arial,sans-serif}
    header{border-bottom:2px solid #FFD75E;padding-bottom:10px;margin-bottom:18px}
    footer{margin-top:24px;border-top:1px solid #ddd;padding-top:8px;font-family:Arial,sans-serif;font-size:10px;color:#777}
  </style></head><body>
  <header><h1>LearnyBee — ${escapeHtml(pkg.title)}</h1>
  <p class="sub">${pkg.questions.length} soal · ${pkg.durationMinutes} menit · From learning to doing.</p></header>
  ${questions}
  <footer>Dokumen latihan LearnyBee. Hasil try out bukan prediksi nilai UTBK sebenarnya. Kunci jawaban tidak disertakan pada versi cetak.</footer>
  </body></html>`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}
