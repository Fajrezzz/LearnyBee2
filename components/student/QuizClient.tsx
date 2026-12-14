'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, Flame, Sparkles, Trophy, CheckCircle2, XCircle, RotateCcw, ArrowRight, Zap } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { Pill } from '@/components/ui/Badges';
import { ProgressBar } from '@/components/ui/Progress';
import { createClient } from '@/lib/supabase/client';
import { pickQuestions, type BankQuestion } from '@/lib/content/quiz-bank';
import type { QuizAttempt, QuizQuestion } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ExplainButton } from '@/components/student/ExplainButton';

type Stage = 'setup' | 'playing' | 'result';

const LEVELS = [
  { value: 'sd', label: 'SD' },
  { value: 'smp', label: 'SMP' },
  { value: 'sma', label: 'SMA' },
  { value: 'utbk', label: 'Persiapan UTBK' },
  { value: 'kuliah', label: 'Mahasiswa' },
];

const DIFFICULTIES = [
  { value: 'mudah', label: 'Mudah' },
  { value: 'sedang', label: 'Sedang' },
  { value: 'sulit', label: 'Sulit' },
  { value: 'campur', label: 'Campur' },
];

export function QuizClient({
  history,
  levelDefault,
  aiEnabled = false,
  initialTopic = '',
  initialMaterial = '',
}: {
  history: QuizAttempt[];
  levelDefault: string;
  aiEnabled?: boolean;
  initialTopic?: string;
  initialMaterial?: string;
}) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>('setup');
  const [topic, setTopic] = useState(initialTopic);
  const [material, setMaterial] = useState(initialMaterial);
  const [count, setCount] = useState(5);
  const [level, setLevel] = useState(LEVELS.some((l) => l.value === levelDefault) ? levelDefault : 'smp');
  const [difficulty, setDifficulty] = useState('campur');
  const [questions, setQuestions] = useState<BankQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [elapsed, setElapsed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [finalScore, setFinalScore] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [source, setSource] = useState<'bank' | 'ai'>('bank');
  const [generating, setGenerating] = useState(false);
  const [engine, setEngine] = useState<'bank' | 'ai' | null>(null);
  const [starter, setStarter] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (stage !== 'playing') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [stage, startedAt]);

  const current = questions[index];
  const progress = questions.length ? ((index + (revealed ? 1 : 0)) / questions.length) * 100 : 0;

  function beginWith(prepared: BankQuestion[], usedEngine: 'bank' | 'ai') {
    setQuestions(prepared);
    setAnswers(new Array(prepared.length).fill(null));
    setIndex(0);
    setStreak(0);
    setBestStreak(0);
    setElapsed(0);
    setRevealed(false);
    setLastCorrect(null);
    setSavedId(null);
    setEngine(usedEngine);
    setStartedAt(Date.now());
    setStage('playing');
  }

  async function start() {
    setError(null);
    setStarter(null);
    if (source === 'ai') {
      setGenerating(true);
      try {
        const res = await fetch('/api/ai/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: topic || 'Latihan umum',
            level: LEVELS.some((l) => l.value === level) ? level : 'smp',
            difficulty,
            count,
            material: material.trim() || undefined,
          }),
        });
        const data = await res.json();
        if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
          setError(
            `${data.error ?? 'AI gagal membuat soal.'} Kamu bisa mencoba lagi atau memakai bank soal LearnyBee.`,
          );
          return;
        }
        const prepared: BankQuestion[] = (data.questions as QuizQuestion[]).map((q, i) => ({
          ...q,
          id: q.id || `ai-${Date.now()}-${i}`,
          level,
          difficulty: (difficulty === 'campur' ? 'sedang' : difficulty) as BankQuestion['difficulty'],
          topic: topic || 'Latihan AI',
        }));
        beginWith(prepared, 'ai');
        return;
      } catch {
        setError('Tidak dapat menghubungi server. Periksa koneksi internetmu lalu coba lagi.');
        return;
      } finally {
        setGenerating(false);
      }
    }
    const pool = pickQuestions({ level, difficulty, count, topic });
    if (pool.length === 0) {
      setError('Bank soal untuk kombinasi ini belum tersedia. Coba jenjang atau tingkat kesulitan lain.');
      return;
    }
    const prepared = pool.map((q) => ({ ...q, question: q.question }));
    beginWith(prepared, 'bank');
    if (pool.length < count) {
      setStarter(`Bank soal untuk topik ini baru punya ${pool.length} soal. Aktifkan "Buat soal dengan AI" untuk jumlah soal sesuai pilihanmu.`);
    }
  }

  function choose(optionIndex: number) {
    if (revealed) return;
    const next = [...answers];
    next[index] = optionIndex;
    setAnswers(next);
    const correct = optionIndex === current.answer;
    setLastCorrect(correct);
    setRevealed(true);
    if (correct) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
    } else {
      setStreak(0);
    }
  }

  async function next() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setRevealed(false);
      setLastCorrect(null);
      return;
    }
    await finish();
  }

  async function finish() {
    setStage('result');
    const duration = Math.floor((Date.now() - startedAt) / 1000);
    const correctCount = questions.filter((q, i) => answers[i] === q.answer).length;
    const base = correctCount * 10;
    const speedBonus = Math.max(0, 60 - duration) * 0.5;
    const streakBonus = bestStreak * 3;
    const score = Math.round(base + speedBonus + streakBonus);
    setFinalScore(score);

    setSaving(true);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (userData.user) {
      const quizQuestions: QuizQuestion[] = questions.map((q) => ({
        id: q.id,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        subtopic: q.subtopic,
      }));
      const { data } = await supabase
        .from('quiz_attempts')
        .insert({
          user_id: userData.user.id,
          topic: topic || material.slice(0, 40) || 'Latihan umum',
          level,
          difficulty,
          source: engine === 'ai' ? 'ai' : material ? 'material+bank' : 'bank',
          question_count: questions.length,
          correct_count: correctCount,
          score,
          duration_seconds: duration,
          questions: quizQuestions,
          answers,
        })
        .select('id')
        .maybeSingle();
      setSavedId(data?.id ?? null);
      await supabase.from('study_activity').insert({
        user_id: userData.user.id,
        kind: 'quiz',
        title: `Kuis: ${topic || 'Latihan umum'}`,
        detail: `${correctCount}/${questions.length} benar · skor ${score}`,
        xp: 40,
      });
      router.refresh();
    }
    setSaving(false);
  }

  const result = useMemo(() => {
    const correctCount = questions.filter((q, i) => answers[i] === q.answer).length;
    return { correctCount, total: questions.length };
  }, [questions, answers]);

  if (stage === 'setup') {
    return (
      <div className="space-y-5">
        <div>
          <Pill tone="honey">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Quiz Seru
          </Pill>
          <h1 className="mt-3 h-serif-lg">Uji pemahamanmu, bukan tebak-tebakan</h1>
          <p className="lead mt-2 max-w-2xl">
            Pilih topik, jenjang, dan tingkat kesulitan. Soal diambil dari bank soal LearnyBee; jika kamu menempelkan materi, topik
            akan disesuaikan dengan kata kunci materi tersebut. Skor dihitung dari jawaban yang benar, bonus kecepatan, dan streak.
          </p>
        </div>

        <Card className="card-pad">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Topik" htmlFor="topic" hint="Contoh: Persamaan Linear, Pecahan, Silogisme">
              <Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topik yang ingin dilatih" />
            </Field>
            <Field label="Jenjang" htmlFor="level">
              <Select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
                {LEVELS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Jumlah soal" htmlFor="count">
              <Select id="count" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[3, 5, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} soal
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Tingkat kesulitan" htmlFor="difficulty">
              <Select id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                {DIFFICULTIES.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <Field label="Tempel materi (opsional)" htmlFor="material" className="mt-4" hint="Materi dipakai untuk menyesuaikan topik soal. Pada mode AI, soal dibuat berdasarkan isi materi ini.">
            <Textarea id="material" value={material} onChange={(e) => setMaterial(e.target.value)} placeholder="Tempel catatan materi di sini…" />
          </Field>
          <div className="mt-4">
            <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-wider text-ink/55">Sumber soal</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSource('bank')}
                aria-pressed={source === 'bank'}
                className={cn(
                  'rounded-2xl border px-4 py-3 text-left text-sm transition',
                  source === 'bank' ? 'border-purple bg-lavender/60' : 'border-line bg-white hover:border-purple/40',
                )}
              >
                <span className="block font-bold text-purple-deep">Bank soal LearnyBee</span>
                <span className="mt-0.5 block text-xs text-ink/65">Soal kurasi yang sudah diverifikasi. Instan, tanpa koneksi AI.</span>
              </button>
              <button
                type="button"
                onClick={() => setSource('ai')}
                aria-pressed={source === 'ai'}
                className={cn(
                  'rounded-2xl border px-4 py-3 text-left text-sm transition',
                  source === 'ai' ? 'border-purple bg-lavender/60' : 'border-line bg-white hover:border-purple/40',
                )}
              >
                <span className="flex items-center gap-1.5 font-bold text-purple-deep">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden /> Buat soal dengan AI
                </span>
                <span className="mt-0.5 block text-xs text-ink/65">Soal baru sesuai topik & jenjangmu, lengkap dengan pembahasan. Perlu AI aktif.</span>
              </button>
            </div>
          </div>
          {error && <Alert tone="error" className="mt-3">{error}</Alert>}
          {starter && <Alert tone="info" className="mt-3">{starter}</Alert>}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={start} disabled={generating}>
              {generating ? (
                'AI sedang menyusun soal…'
              ) : (
                <>
                  <Zap className="h-4 w-4" aria-hidden /> {source === 'ai' ? 'Buat Soal AI & Mulai' : 'Buat & Mulai Quiz'}
                </>
              )}
            </Button>
            <p className="text-xs text-ink/60">Timer berjalan otomatis. Bonus kecepatan diberikan bila selesai di bawah 60 detik.</p>
          </div>
        </Card>

        {history.length > 0 && (
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Riwayat nilai</h2>
            <div className="mt-3 overflow-x-auto scroll-thin">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead>
                  <tr className="text-[0.65rem] uppercase tracking-wider text-ink/50">
                    <th className="py-2 pr-3">Topik</th>
                    <th className="py-2 pr-3">Benar</th>
                    <th className="py-2 pr-3">Skor</th>
                    <th className="py-2 pr-3">Durasi</th>
                    <th className="py-2">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((attempt) => (
                    <tr key={attempt.id} className="border-t border-line">
                      <td className="max-w-[12rem] truncate py-2 pr-3 font-semibold text-purple-deep">{attempt.topic}</td>
                      <td className="py-2 pr-3">
                        {attempt.correct_count}/{attempt.question_count}
                      </td>
                      <td className="py-2 pr-3 font-bold text-purple">{attempt.score}</td>
                      <td className="py-2 pr-3">{attempt.duration_seconds}s</td>
                      <td className="py-2 text-ink/60">
                        {new Date(attempt.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    );
  }

  if (stage === 'playing' && current) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Pill tone="lavender">
              Soal {index + 1} dari {questions.length}
            </Pill>
            {engine === 'ai' && (
              <Pill tone="honey">
                <Sparkles className="h-3.5 w-3.5" aria-hidden /> Buatan AI
              </Pill>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Pill tone="white">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {elapsed}s
            </Pill>
            <Pill tone="honey">
              <Flame className="h-3.5 w-3.5" aria-hidden /> Streak {streak}
            </Pill>
          </div>
        </div>
        <ProgressBar value={progress} label="Progress kuis" />

        <Card className="card-pad">
          <p className="text-[0.65rem] font-bold uppercase tracking-wider text-purple">{current.subtopic} · {current.difficulty}</p>
          <h2 className="mt-2 font-serif text-xl font-semibold leading-snug text-purple-deep">{current.question}</h2>
          <div className="mt-4 grid gap-2" role="radiogroup" aria-label="Pilihan jawaban">
            {current.options.map((option, i) => {
              const selected = answers[index] === i;
              const isAnswer = i === current.answer;
              return (
                <button
                  key={option}
                  role="radio"
                  aria-checked={selected}
                  disabled={revealed}
                  onClick={() => choose(i)}
                  className={cn(
                    'flex items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition disabled:cursor-default',
                    revealed && isAnswer
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                      : revealed && selected && !isAnswer
                        ? 'border-rose-300 bg-rose-50 text-rose-800'
                        : selected
                          ? 'border-purple bg-lavender/60'
                          : 'border-line bg-white hover:border-purple/40 hover:bg-lavender/25',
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

          {revealed && (
            <div className="mt-4 space-y-3">
              <Alert tone={lastCorrect ? 'success' : 'warning'}>
                <strong className="flex items-center gap-1.5">
                  {lastCorrect ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> : <XCircle className="h-3.5 w-3.5" aria-hidden />}
                  {lastCorrect ? 'Jawaban benar' : `Belum tepat. Jawaban benar: ${String.fromCharCode(65 + current.answer)}`}
                </strong>
                <span className="mt-1 block">{current.explanation}</span>
              </Alert>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button onClick={next} size="lg" className="w-full sm:w-auto">
                  {index + 1 < questions.length ? 'Soal berikutnya' : 'Lihat hasil'} <ArrowRight className="h-4 w-4 flip" aria-hidden />
                </Button>
                <ExplainButton
                  aiEnabled={aiEnabled}
                  question={current.question}
                  options={current.options}
                  correctIndex={current.answer}
                  userIndex={answers[index]}
                  explanation={current.explanation}
                  context={`Kuis ${topic || 'Latihan umum'} (${level.toUpperCase()})`}
                  level={level}
                />
              </div>
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Card className="card-pad text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-honey/40 text-purple-deep">
          <Trophy className="h-8 w-8" aria-hidden />
        </span>
        <h1 className="mt-4 font-serif text-2xl font-semibold text-purple-deep">Kuis selesai</h1>
        <p className="mt-1 text-sm text-ink/70">
          {result.correctCount} dari {result.total} jawaban benar · durasi {elapsed} detik · streak terbaik {bestStreak}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-lavender/50 p-3">
            <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">Skor total</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-purple-deep">{finalScore}</p>
          </div>
          <div className="rounded-2xl bg-honey/25 p-3">
            <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">Akurasi</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-purple-deep">
              {result.total ? Math.round((result.correctCount / result.total) * 100) : 0}%
            </p>
          </div>
          <div className="rounded-2xl bg-white ring-1 ring-line p-3">
            <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/55">XP diperoleh</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-purple-deep">+40</p>
          </div>
        </div>
        {saving && <p className="mt-3 text-xs text-ink/60">Menyimpan hasil ke akunmu…</p>}
        {savedId && <p className="mt-3 text-xs text-emerald-600">Hasil tersimpan pada akunmu dan masuk ke riwayat nilai.</p>}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button
            onClick={() => {
              setStage('setup');
              setQuestions([]);
              setAnswers([]);
            }}
            variant="outline"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Kuis baru
          </Button>
          <Button onClick={start} disabled={generating}>
            <Sparkles className="h-4 w-4" aria-hidden /> {generating ? 'Menyusun soal baru…' : 'Ulangi dengan soal baru'}
          </Button>
        </div>
      </Card>

      <Card className="card-pad">
        <h2 className="font-sans text-sm font-bold text-purple-deep">Pembahasan semua soal</h2>
        <ol className="mt-3 space-y-3">
          {questions.map((q, i) => {
            const isCorrect = answers[i] === q.answer;
            return (
              <li key={q.id} className="rounded-2xl border border-line p-3.5">
                <p className="flex items-start gap-2 text-sm font-semibold text-purple-deep">
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-label="Benar" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-label="Salah" />
                  )}
                  {i + 1}. {q.question}
                </p>
                <p className="mt-2 text-xs text-ink/70">
                  Jawabanmu: {answers[i] === null ? 'kosong' : `${String.fromCharCode(65 + (answers[i] as number))}. ${q.options[answers[i] as number]}`}
                </p>
                <p className="text-xs text-ink/70">
                  Jawaban benar: {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
                </p>
                <p className="mt-1.5 rounded-xl bg-lavender/40 p-2.5 text-xs leading-relaxed text-purple-deep">{q.explanation}</p>
                {!isCorrect && (
                  <ExplainButton
                    className="mt-2"
                    aiEnabled={aiEnabled}
                    question={q.question}
                    options={q.options}
                    correctIndex={q.answer}
                    userIndex={answers[i]}
                    explanation={q.explanation}
                    context={`Kuis ${topic || 'Latihan umum'} (${level.toUpperCase()})`}
                    level={level}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
