'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  MessageCircle,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import type { Lesson, PracticeItem } from '@/lib/content/curriculum/types';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Feedback';
import { createClient } from '@/lib/supabase/client';
import { recordActivity } from '@/lib/activity';
import { ExplainButton } from '@/components/student/ExplainButton';

const SECTION_META: Record<string, { label: string; icon: typeof BookOpen; tone: string }> = {
  video: { label: 'Video', icon: Play, tone: 'bg-rose-50 text-rose-600' },
  summary: { label: 'Ringkasan', icon: BookOpen, tone: 'bg-lavender text-purple' },
  practice: { label: 'Latihan', icon: Target, tone: 'bg-honey/30 text-[#7a5a00]' },
  final: { label: 'Latihan akhir', icon: Sparkles, tone: 'bg-emerald-50 text-emerald-700' },
  quiz: { label: 'Kuis kecil', icon: Lightbulb, tone: 'bg-lavender text-purple' },
  discussion: { label: 'Pembahasan', icon: MessageCircle, tone: 'bg-white text-purple-deep' },
};

function PracticeBlock({
  items,
  idPrefix,
  aiEnabled,
  context,
  level,
}: {
  items: PracticeItem[];
  idPrefix: string;
  aiEnabled: boolean;
  context: string;
  level: string;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const correct = items.filter((item, i) => checked[i] && answers[i] === item.answer).length;
  const allChecked = items.every((_, i) => checked[i]);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const selected = answers[index];
        const isChecked = checked[index];
        const isCorrect = selected === item.answer;
        return (
          <div key={`${idPrefix}-${index}`} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-sm font-semibold leading-relaxed text-purple-deep">
              {index + 1}. {item.q}
            </p>
            <div className="mt-3 grid gap-2" role="radiogroup" aria-label={`Pilihan jawaban nomor ${index + 1}`}>
              {item.options.map((option, optionIndex) => {
                const active = selected === optionIndex;
                const showCorrect = isChecked && optionIndex === item.answer;
                const showWrong = isChecked && active && !isCorrect;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={isChecked}
                    onClick={() => setAnswers((prev) => ({ ...prev, [index]: optionIndex }))}
                    className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                      showCorrect
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                        : showWrong
                          ? 'border-rose-300 bg-rose-50 text-rose-800'
                          : active
                            ? 'border-purple bg-lavender/60 text-purple-deep'
                            : 'border-line bg-white text-ink/85 hover:border-purple/40 hover:bg-lavender/25'
                    } disabled:cursor-default`}
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[0.65rem] font-bold">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant={isChecked ? 'outline' : 'primary'}
                disabled={selected === undefined}
                onClick={() => setChecked((prev) => ({ ...prev, [index]: true }))}
              >
                {isChecked ? 'Sudah diperiksa' : 'Periksa jawaban'}
              </Button>
              {isChecked && (
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> : <XCircle className="h-3.5 w-3.5" aria-hidden />}
                  {isCorrect ? 'Benar' : 'Belum tepat'}
                </span>
              )}
            </div>
            {isChecked && (
              <div className="mt-3 rounded-xl bg-lavender/50 p-3 text-xs leading-relaxed text-purple-deep">
                <strong>Pembahasan:</strong> {item.explanation}
              </div>
            )}
            {isChecked && (
              <ExplainButton
                className="mt-2.5"
                aiEnabled={aiEnabled}
                question={item.q}
                options={item.options}
                correctIndex={item.answer}
                userIndex={selected}
                explanation={item.explanation}
                context={context}
                level={level}
              />
            )}
          </div>
        );
      })}
      {allChecked && (
        <Alert tone={correct === items.length ? 'success' : 'info'}>
          Skor latihan ini {correct}/{items.length}. {correct === items.length ? 'Kerja bagus!' : 'Baca kembali pembahasan di atas, lalu ulangi latihan.'}
        </Alert>
      )}
    </div>
  );
}

export function LessonView({
  lesson,
  context,
  lessonId,
  initialCompleted,
  nextLessonHref,
  backHref,
  levelLabel,
  subjectName,
  levelId,
  aiEnabled,
}: {
  lesson: Lesson;
  context: string;
  lessonId: string;
  initialCompleted: boolean;
  nextLessonHref: string | null;
  backHref: string;
  levelLabel: string;
  subjectName: string;
  levelId: string;
  aiEnabled: boolean;
}) {
  const router = useRouter();
  const [completed, setCompleted] = useState(initialCompleted);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({ 0: true });
  const practiceCount = useMemo(
    () => lesson.sections.reduce((acc, s) => acc + (s.items?.length ?? 0), 0),
    [lesson],
  );

  async function unmarkComplete() {
    setSaving(true);
    setError(null);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Sesi berakhir. Silakan masuk kembali.');
      setSaving(false);
      return;
    }
    const { error: deleteError } = await supabase
      .from('lesson_progress')
      .delete()
      .eq('user_id', userData.user.id)
      .eq('lesson_id', lessonId);
    if (deleteError) {
      setError(`Gagal memperbarui progress: ${deleteError.message}`);
      setSaving(false);
      return;
    }
    setCompleted(false);
    setSaving(false);
    router.refresh();
  }

  async function markComplete() {
    setSaving(true);
    setError(null);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Sesi berakhir. Silakan masuk kembali.');
      setSaving(false);
      return;
    }
    // lesson ids are `level/subject/chapter/lesson` for school tracks and
    // `kuliah/major/semester/course/chapter` for college chapters — keep the
    // first three segments for the denormalised columns.
    const parts = lessonId.split('/');
    const { error: upsertError } = await supabase.from('lesson_progress').upsert(
      {
        user_id: userData.user.id,
        lesson_id: lessonId,
        level: parts[0],
        subject: parts[1],
        chapter: parts[2],
        completed: true,
        completed_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,lesson_id' },
    );
    if (upsertError) {
      setError(`Gagal menyimpan progress: ${upsertError.message}`);
      setSaving(false);
      return;
    }
    await recordActivity(supabase, userData.user.id, {
      kind: 'material',
      title: lesson.title,
      detail: `${levelLabel} · ${subjectName}`,
    });
    setCompleted(true);
    setSaving(false);
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/60" aria-label="Breadcrumb">
        <Link href="/app/student/learn" className="hover:text-purple">Belajar</Link>
        <span aria-hidden>/</span>
        <span>{levelLabel}</span>
        <span aria-hidden>/</span>
        <span>{subjectName}</span>
        <span aria-hidden>/</span>
        <span className="text-purple-deep">{lesson.title}</span>
      </nav>

      <Card className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <Pill tone="honey">Langkah 5 · Halaman materi</Pill>
            <h1 className="mt-3 h-serif-md">{lesson.title}</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/75">{lesson.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[0.68rem] font-semibold text-ink/60">
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender/60 px-2.5 py-1">
                <Clock className="h-3 w-3" aria-hidden /> {lesson.minutes} menit
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender/60 px-2.5 py-1">
                <Target className="h-3 w-3" aria-hidden /> {practiceCount} soal latihan
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-lavender/60 px-2.5 py-1">{lesson.sections.length} bagian</span>
            </div>
          </div>
          <div className="shrink-0">
            {completed ? (
              <div className="flex items-center gap-2">
                <Pill tone="green">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Selesai
                </Pill>
                <Button variant="ghost" size="sm" onClick={unmarkComplete} loading={saving}>
                  Batalkan
                </Button>
              </div>
            ) : (
              <Button onClick={markComplete} loading={saving}>
                Tandai selesai
              </Button>
            )}
          </div>
        </div>
        {error && <Alert tone="error" className="mt-4">{error}</Alert>}
        <div className="mt-4 grid gap-2 rounded-2xl bg-lavender/40 p-3.5 sm:grid-cols-3">
          {lesson.objectives.map((objective) => (
            <p key={objective} className="flex items-start gap-2 text-xs leading-relaxed text-purple-deep">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple" aria-hidden />
              {objective}
            </p>
          ))}
        </div>
      </Card>

      <div className="space-y-3">
        {lesson.sections.map((section, index) => {
          const meta = SECTION_META[section.type] ?? SECTION_META.summary;
          const Icon = meta.icon;
          const isOpen = openSections[index];
          return (
            <Card key={`${section.type}-${index}`} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenSections((prev) => ({ ...prev, [index]: !prev[index] }))}
                aria-expanded={Boolean(isOpen)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-lavender/20 sm:px-5"
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${meta.tone}`}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-purple-deep">{section.title}</span>
                  <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-ink/50">{meta.label}</span>
                </span>
                <ChevronRight className={`h-4 w-4 shrink-0 text-ink/40 transition ${isOpen ? 'rotate-90' : ''} flip`} aria-hidden />
              </button>
              {isOpen && (
                <div className="border-t border-line px-4 py-4 sm:px-5">
                  {section.type === 'video' && (
                    <div className="space-y-3">
                      {section.body && <p className="text-sm leading-relaxed text-ink/80">{section.body}</p>}
                      {section.videoId && (
                        <div className="overflow-hidden rounded-2xl bg-black/90">
                          <iframe
                            className="aspect-video w-full"
                            src={`https://www.youtube-nocookie.com/embed/${section.videoId}?rel=0`}
                            title={`Video ${lesson.title}`}
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            loading="lazy"
                          />
                        </div>
                      )}
                      <p className="text-[0.68rem] leading-relaxed text-ink/55">
                        Video diputar langsung dari YouTube. Bila pemutaran diblokir jaringan, ringkasan dan latihan di bawah tetap
                        dapat digunakan.
                      </p>
                    </div>
                  )}
                  {section.body && section.type !== 'video' && (
                    <div className="space-y-3 text-sm leading-relaxed text-ink/85">
                      {section.body.split('\n\n').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                  {section.items && (
                    <PracticeBlock
                      items={section.items}
                      idPrefix={`${lessonId}-${index}`}
                      aiEnabled={aiEnabled}
                      context={`${lesson.title} — ${context}`}
                      level={levelId}
                    />
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <Card className="card-pad">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-sans text-sm font-bold text-purple-deep">Masih ada yang belum jelas?</h2>
            <p className="mt-1 text-xs text-ink/65">Tanyakan langsung ke Tutor AI Bee. Bee memberi petunjuk bertahap, bukan sekadar jawaban.</p>
          </div>
          <ButtonLink href={`/app/student/tutor?topic=${encodeURIComponent(lesson.title)}`} variant="secondary">
            <MessageCircle className="h-4 w-4" aria-hidden /> Tanya Bee
          </ButtonLink>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ButtonLink href={backHref} variant="outline">
          Kembali ke daftar materi
        </ButtonLink>
        <div className="flex items-center gap-2">
          {!completed && (
            <Button variant="secondary" onClick={markComplete} loading={saving}>
              Tandai selesai
            </Button>
          )}
          {nextLessonHref && (
            <ButtonLink href={nextLessonHref}>
              Materi berikutnya <ChevronRight className="h-4 w-4 flip" aria-hidden />
            </ButtonLink>
          )}
        </div>
      </div>

      <Card className="card-pad">
        <p className="text-[0.68rem] font-bold uppercase tracking-wider text-ink/50">Konteks materi</p>
        <p className="mt-1 text-xs text-ink/70">{context}</p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => setOpenSections(Object.fromEntries(lesson.sections.map((_, i) => [i, true])))}>
            Buka semua bagian
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setOpenSections({ 0: true })}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Ringkas tampilan
          </Button>
        </div>
      </Card>

      <div className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3 text-xs text-ink/65">
        <span>Status materi</span>
        <span className={completed ? 'font-bold text-emerald-600' : 'font-bold text-purple-deep'}>
          {completed ? 'Selesai ditandai' : 'Belum ditandai selesai'}
        </span>
      </div>
    </div>
  );
}
