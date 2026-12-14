import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { getLevel } from '@/lib/content/curriculum';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { requireMode } from '@/lib/auth';

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level } = await params;
  const data = getLevel(level);
  return { title: data ? `Belajar ${data.label}` : 'Belajar' };
}

export default async function SubjectListPage({ params }: { params: Promise<{ level: string }> }) {
  const { level: levelId } = await params;
  if (levelId === 'kuliah') notFound();
  const level = getLevel(levelId);
  if (!level || level.subjects.length === 0) notFound();
  const { supabase, user } = await requireMode('student');
  const { data: progress } = await supabase.from('lesson_progress').select('subject').eq('user_id', user.id);
  const counts = new Map<string, number>();
  (progress ?? []).forEach((row: any) => {
    if (row.subject) counts.set(row.subject, (counts.get(row.subject) ?? 0) + 1);
  });

  return (
    <div className="space-y-5">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/60" aria-label="Breadcrumb">
        <Link href="/app/student/learn" className="hover:text-purple">
          Belajar
        </Link>
        <span aria-hidden>/</span>
        <span className="text-purple-deep">{level.label}</span>
      </nav>

      <div>
        <Pill tone="honey">
          <Layers className="h-3.5 w-3.5" aria-hidden /> Langkah 2
        </Pill>
        <h1 className="mt-3 h-serif-lg">Pilih mata pelajaran — {level.label}</h1>
        <p className="lead mt-2 max-w-2xl">
          {level.blurb}. Pilih satu mata pelajaran untuk melihat daftar bab dan materinya.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {level.subjects.map((subject) => {
          const lessonTotal = subject.chapters.reduce((acc, c) => acc + c.lessons.length, 0);
          const done = counts.get(subject.slug) ?? 0;
          return (
            <Link key={subject.slug} href={`/app/student/learn/${level.id}/${subject.slug}`} className="group">
              <Card className="h-full card-pad transition group-hover:-translate-y-1 group-hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lavender text-xl" aria-hidden>
                    {subject.icon}
                  </span>
                  {done > 0 && (
                    <span className="pill bg-emerald-50 text-emerald-700">
                      {done}/{lessonTotal}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-sans text-base font-bold text-purple-deep">{subject.name}</h2>
                <p className="mt-1 text-xs text-ink/60">
                  {subject.chapters.length} bab · {lessonTotal} materi
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-purple">
                  Lihat bab <ArrowRight className="h-3 w-3 flip" aria-hidden />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <Link href="/app/student/learn" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-purple">
        <ArrowLeft className="h-3.5 w-3.5 flip" aria-hidden /> Ganti jenjang
      </Link>
    </div>
  );
}
