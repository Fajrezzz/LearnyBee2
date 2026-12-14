import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, Sparkles } from 'lucide-react';
import { requireAnyMode } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ProgressBar } from '@/components/ui/Progress';
import { ACADEMY } from '@/lib/content/academy';

export const metadata: Metadata = { title: 'Business Academy' };

export default async function AcademyPage() {
  const { supabase, user } = await requireAnyMode();
  const { data } = await supabase.from('academy_progress').select('chapter_slug, completed, quiz_score').eq('user_id', user.id);
  const done = new Set(((data ?? []) as { chapter_slug: string; completed: boolean }[]).filter((row) => row.completed).map((row) => row.chapter_slug));
  const percent = Math.round((done.size / ACADEMY.length) * 100);
  const totalMinutes = ACADEMY.reduce((sum, chapter) => sum + chapter.minutes, 0);

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="lavender">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden /> Business Academy
        </Pill>
        <h1 className="mt-3 h-serif-lg">Kurikulum bisnis 11 bab</h1>
        <p className="lead mt-2 max-w-2xl">
          Selaras Rencana Pembelajaran Semester Pengantar Bisnis. Setiap bab memiliki ringkasan, studi kasus LearnyBee, latihan, kuis, dan
          simulasi yang bisa dipraktikkan langsung.
        </p>
      </div>

      <Card className="card-pad">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-ink/60">
              Progresmu: {done.size} dari {ACADEMY.length} bab selesai
            </p>
            <p className="mt-0.5 text-[0.68rem] text-ink/50">Total waktu baca ±{Math.round(totalMinutes / 60)} jam</p>
          </div>
          <span className="font-serif text-2xl font-semibold text-purple-deep">{percent}%</span>
        </div>
        <ProgressBar value={percent} className="mt-2" label="Progres Business Academy" />
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {ACADEMY.map((chapter) => {
          const isDone = done.has(chapter.slug);
          return (
            <Card key={chapter.slug} className="card-pad flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-purple/70">
                    Bab {chapter.order} · {chapter.rps.course}
                  </p>
                  <h2 className="mt-1 font-serif text-lg font-semibold leading-snug text-purple-deep">{chapter.title}</h2>
                </div>
                {isDone && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden />}
              </div>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ink/70">{chapter.subtitle}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="pill bg-white text-ink/55">
                  <Clock className="h-3 w-3" aria-hidden /> {chapter.minutes} menit
                </span>
                <span className="pill bg-lavender/60 text-purple-deep">{chapter.quiz.length} soal kuis</span>
                <span className="pill bg-honey/30 text-[#6b4f00]">
                  <Sparkles className="h-3 w-3" aria-hidden /> Simulasi
                </span>
              </div>
              <Link
                href={`/app/business-academy/${chapter.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden /> {isDone ? 'Ulangi bab' : 'Buka bab'} <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
