'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Clock, GraduationCap, Lightbulb, RotateCcw, Store, Target, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Badges';
import { ProgressBar } from '@/components/ui/Progress';
import { Alert } from '@/components/ui/Feedback';
import { createClient } from '@/lib/supabase/client';
import { recordActivity } from '@/lib/activity';
import { ACADEMY, type AcademyChapter } from '@/lib/content/academy';
import { cn } from '@/lib/utils';

export function AcademyChapterClient({
  chapter,
  completed,
  nextSlug,
  prevSlug,
}: {
  chapter: AcademyChapter;
  completed: boolean;
  nextSlug: string | null;
  prevSlug: string | null;
}) {
  const [isDone, setIsDone] = useState(completed);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<'material' | 'latihan' | 'kuis' | 'simulasi'>('material');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const score = useMemo(() => {
    return chapter.quiz.reduce((total, item, index) => (answers[index] === item.answer ? total + 1 : total), 0);
  }, [answers, chapter.quiz]);

  async function markComplete() {
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) {
      setBusy(false);
      setError('Sesi berakhir. Muat ulang halaman lalu masuk kembali.');
      return;
    }
    const { error: upsertError } = await supabase.from('academy_progress').upsert(
      {
        user_id: authUser.user.id,
        chapter_slug: chapter.slug,
        completed: true,
        quiz_score: submitted ? score : null,
        completed_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,chapter_slug' },
    );
    if (upsertError) {
      setBusy(false);
      setError(`Gagal menyimpan progres: ${upsertError.message}`);
      return;
    }
    await recordActivity(supabase, authUser.user.id, {
      kind: 'academy',
      title: `Menyelesaikan bab ${chapter.order}: ${chapter.title}`,
      detail: submitted ? `Kuis ${score}/${chapter.quiz.length}` : undefined,
    });
    setBusy(false);
    setIsDone(true);
  }

  const paragraphs = chapter.summary.split('\n\n');
  const tabs = [
    { id: 'material' as const, label: 'Materi' },
    { id: 'latihan' as const, label: 'Latihan' },
    { id: 'kuis' as const, label: 'Kuis' },
    { id: 'simulasi' as const, label: 'Simulasi' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Link href="/app/business-academy" className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline">
          <ArrowLeft className="h-3.5 w-3.5 flip" aria-hidden /> Semua bab
        </Link>
        <span className="text-[0.65rem] text-ink/40">·</span>
        <span className="text-[0.65rem] text-ink/55">
          Bab {chapter.order} dari {ACADEMY.length}
        </span>
      </div>

      <Card className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <Pill tone="lavender">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden /> {chapter.rps.course}
            </Pill>
            <h1 className="mt-2 h-serif-lg">{chapter.title}</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/75">{chapter.subtitle}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="pill bg-white text-ink/60">{chapter.rps.credits} SKS</span>
              <span className="pill bg-white text-ink/60">{chapter.rps.week}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[0.68rem] font-semibold text-ink/60">
                <Clock className="h-3 w-3" aria-hidden /> {chapter.minutes} menit
              </span>
            </div>
          </div>
          {isDone ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden /> Selesai
            </span>
          ) : (
            <Button onClick={markComplete} loading={busy}>
              {!busy && <Check className="h-4 w-4" aria-hidden />} Tandai selesai
            </Button>
          )}
        </div>
        <div className="mt-4 rounded-2xl bg-lavender/40 p-3">
          <p className="text-[0.6rem] font-bold uppercase tracking-wider text-purple/70">CPMK (RPS)</p>
          <p className="mt-1 text-xs leading-relaxed text-purple-deep">{chapter.rps.cpmk}</p>
        </div>
        {error && <div className="mt-3"><Alert tone="error">{error}</Alert></div>}
      </Card>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            aria-pressed={tab === item.id}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition',
              tab === item.id ? 'bg-purple text-white' : 'bg-white text-ink/70 hover:bg-lavender',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'material' && (
        <div className="space-y-4">
          <Card className="card-pad">
            <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
              <BookOpen className="h-4 w-4 text-purple" aria-hidden /> Ringkasan materi
            </h2>
            <div className="mt-2 space-y-2">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-sm leading-relaxed text-ink/80">
                  {paragraph}
                </p>
              ))}
            </div>
          </Card>

          <Card className="card-pad border-purple/20 bg-gradient-to-br from-lavender/50 to-white">
            <h2 className="font-serif text-base font-semibold text-purple-deep">Studi kasus LearnyBee</h2>
            <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-wider text-purple/60">{chapter.caseStudy.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">{chapter.caseStudy.body}</p>
            <div className="mt-3 rounded-2xl bg-white/80 p-3">
              <p className="flex items-start gap-1.5 text-xs leading-relaxed text-purple-deep">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-honey-deep" aria-hidden />
                {chapter.caseStudy.lesson}
              </p>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="card-pad">
              <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
                <GraduationCap className="h-4 w-4 text-purple" aria-hidden /> {chapter.forStudent.heading}
              </h2>
              <ul className="mt-2 space-y-1.5">
                {chapter.forStudent.points.map((point) => (
                  <li key={point} className="flex gap-2 text-xs leading-relaxed text-ink/75">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="card-pad">
              <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
                <Store className="h-4 w-4 text-purple" aria-hidden /> {chapter.forUmkm.heading}
              </h2>
              <ul className="mt-2 space-y-1.5">
                {chapter.forUmkm.points.map((point) => (
                  <li key={point} className="flex gap-2 text-xs leading-relaxed text-ink/75">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-honey-deep" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      )}

      {tab === 'latihan' && (
        <div className="space-y-3">
          {chapter.exercises.map((exercise, index) => (
            <Card key={exercise.prompt} className="card-pad">
              <div className="flex items-start gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple text-[0.68rem] font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-purple-deep">{exercise.prompt}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/65">
                    <strong>Panduan:</strong> {exercise.guidance}
                  </p>
                </div>
              </div>
            </Card>
          ))}
          <Card className="card-pad border-dashed">
            <p className="text-xs leading-relaxed text-ink/60">
              Latihan dikerjakan di buku catatan atau dokumenmu sendiri. LearnyBee tidak menyimpan jawaban latihan agar tidak ada data
              setengah jadi yang dianggap sebagai penilaian.
            </p>
          </Card>
        </div>
      )}

      {tab === 'kuis' && (
        <Card className="card-pad">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Kuis bab {chapter.order}</h2>
            {submitted && (
              <div className="flex items-center gap-2">
                <span className={cn('pill', score === chapter.quiz.length ? 'bg-emerald-50 text-emerald-700' : 'bg-honey/40 text-[#6b4f00]')}>
                  Skor {score}/{chapter.quiz.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden /> Ulangi
                </button>
              </div>
            )}
          </div>
          <ProgressBar value={(Object.keys(answers).length / chapter.quiz.length) * 100} className="mt-3" label="Progres menjawab" />

          <ol className="mt-4 space-y-4">
            {chapter.quiz.map((item, qIndex) => (
              <li key={item.q}>
                <p className="text-sm font-semibold text-purple-deep">
                  {qIndex + 1}. {item.q}
                </p>
                <div className="mt-2 grid gap-1.5">
                  {item.options.map((option, oIndex) => {
                    const chosen = answers[qIndex] === oIndex;
                    const correct = submitted && oIndex === item.answer;
                    const wrong = submitted && chosen && oIndex !== item.answer;
                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIndex]: oIndex }))}
                        className={cn(
                          'flex items-start gap-2 rounded-xl border px-3 py-2 text-left text-xs transition',
                          correct
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : wrong
                              ? 'border-rose-300 bg-rose-50 text-rose-700'
                              : chosen
                                ? 'border-purple bg-lavender text-purple-deep'
                                : 'border-line bg-white text-ink/75 hover:border-purple/30',
                        )}
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current text-[0.55rem] font-bold">
                          {String.fromCharCode(65 + oIndex)}
                        </span>
                        {option}
                        {correct && <CheckCircle2 className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />}
                        {wrong && <X className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-1.5 rounded-xl bg-lavender/40 p-2 text-[0.7rem] leading-relaxed text-purple-deep">
                    <strong>Pembahasan:</strong> {item.explanation}
                  </p>
                )}
              </li>
            ))}
          </ol>

          {!submitted ? (
            <Button
              className="mt-4"
              onClick={() => {
                setSubmitted(true);
                if (!isDone) void markComplete();
              }}
              disabled={Object.keys(answers).length < chapter.quiz.length}
            >
              <Target className="h-4 w-4" aria-hidden /> Periksa jawaban
            </Button>
          ) : (
            <Alert tone={score === chapter.quiz.length ? 'success' : 'info'}>
              {score === chapter.quiz.length
                ? 'Semua benar. Progres bab ini tersimpan bila kamu sudah menandainya selesai.'
                : 'Baca kembali pembahasan di atas, lalu ulangi kuis untuk memperkuat pemahaman.'}
            </Alert>
          )}
        </Card>
      )}

      {tab === 'simulasi' && (
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">{chapter.simulation.title}</h2>
          <ol className="mt-3 space-y-2">
            {chapter.simulation.steps.map((step, i) => (
              <li key={step} className="flex gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-honey text-[0.65rem] font-bold text-purple-deep">
                  {i + 1}
                </span>
                <p className="text-xs leading-relaxed text-ink/75">{step}</p>
              </li>
            ))}
            <li className="flex gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple text-[0.65rem] font-bold text-white">
                ✓
              </span>
              <p className="text-xs font-semibold leading-relaxed text-purple-deep">{chapter.simulation.takeaway}</p>
            </li>
          </ol>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/app/umkm/hpp" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-purple-deep hover:border-purple/40">
              Buka kalkulator HPP
            </Link>
            <Link href="/app/umkm/ledger" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-purple-deep hover:border-purple/40">
              Buka pembukuan
            </Link>
          </div>
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        {prevSlug ? (
          <Link href={`/app/business-academy/${prevSlug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline">
            <ArrowLeft className="h-3.5 w-3.5 flip" aria-hidden /> Bab sebelumnya
          </Link>
        ) : (
          <span />
        )}
        {nextSlug && (
          <Link href={`/app/business-academy/${nextSlug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline">
            Bab berikutnya <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}
