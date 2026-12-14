import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Circle, Clock, Layers } from 'lucide-react';
import { getSubject, getLevel } from '@/lib/content/curriculum';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ProgressBar } from '@/components/ui/Progress';
import { requireMode } from '@/lib/auth';

export async function generateMetadata({ params }: { params: Promise<{ level: string; subject: string }> }): Promise<Metadata> {
  const { level, subject } = await params;
  const data = getSubject(level, subject);
  return { title: data ? data.name : 'Materi' };
}

export default async function ChapterListPage({ params }: { params: Promise<{ level: string; subject: string }> }) {
  const { level: levelId, subject: subjectSlug } = await params;
  const subject = getSubject(levelId, subjectSlug);
  const level = getLevel(levelId);
  if (!subject || !level) notFound();
  const { supabase, user } = await requireMode('student');
  const { data: progress } = await supabase.from('lesson_progress').select('lesson_id').eq('user_id', user.id);
  const done = new Set((progress ?? []).map((p: any) => p.lesson_id));

  const totalLessons = subject.chapters.reduce((acc, c) => acc + c.lessons.length, 0);
  const completed = subject.chapters.reduce(
    (acc, c) => acc + c.lessons.filter((l) => done.has(`${levelId}/${subjectSlug}/${c.slug}/${l.slug}`)).length,
    0,
  );
  const percent = totalLessons ? Math.round((completed / totalLessons) * 100) : 0;

  return (
    <div className="space-y-5">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/60" aria-label="Breadcrumb">
        <Link href="/app/student/learn" className="hover:text-purple">
          Belajar
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/app/student/learn/${levelId}`} className="hover:text-purple">
          {level.label}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-purple-deep">{subject.name}</span>
      </nav>

      <Card className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Pill tone="lavender">
              <Layers className="h-3.5 w-3.5" aria-hidden /> Langkah 4
            </Pill>
            <h1 className="mt-3 h-serif-md">
              {subject.name} · {level.label}
            </h1>
            <p className="mt-1 text-sm text-ink/70">
              {subject.chapters.length} bab · {totalLessons} materi · {completed} selesai
            </p>
          </div>
          <div className="w-full max-w-xs">
            <div className="mb-1.5 flex justify-between text-xs font-semibold text-ink/60">
              <span>Progress mapel</span>
              <span>{percent}%</span>
            </div>
            <ProgressBar value={percent} label={`Progress ${subject.name}`} />
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {subject.chapters.map((chapter) => {
          const chapterDone = chapter.lessons.filter((l) =>
            done.has(`${levelId}/${subjectSlug}/${chapter.slug}/${l.slug}`),
          ).length;
          return (
            <Card key={chapter.slug} className="card-pad">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-serif text-lg font-semibold text-purple-deep">{chapter.title}</h2>
                  <p className="mt-1 text-sm text-ink/70">{chapter.description}</p>
                </div>
                <Pill tone={chapterDone === chapter.lessons.length ? 'green' : 'white'}>
                  {chapterDone}/{chapter.lessons.length} selesai
                </Pill>
              </div>
              <ul className="mt-4 space-y-2">
                {chapter.lessons.map((lesson) => {
                  const lessonId = `${levelId}/${subjectSlug}/${chapter.slug}/${lesson.slug}`;
                  const isDone = done.has(lessonId);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/app/student/learn/${levelId}/${subjectSlug}/${chapter.slug}/${lesson.slug}`}
                        className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 transition hover:border-purple/40 hover:bg-lavender/30"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-label="Selesai" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-line" aria-label="Belum selesai" />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-purple-deep">{lesson.title}</span>
                          <span className="mt-0.5 block truncate text-xs text-ink/60">{lesson.summary}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-[0.68rem] font-semibold text-ink/55">
                          <Clock className="h-3 w-3" aria-hidden /> {lesson.minutes} mnt
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Card>
          );
        })}
      </div>

      <Link
        href={`/app/student/learn/${levelId}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-purple"
      >
        <ArrowLeft className="h-3.5 w-3.5 flip" aria-hidden /> Pilih mata pelajaran lain
      </Link>
    </div>
  );
}
