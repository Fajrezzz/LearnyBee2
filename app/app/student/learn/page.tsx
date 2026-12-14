import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, GraduationCap, BookOpen } from 'lucide-react';
import { CURRICULUM, allLessons } from '@/lib/content/curriculum';
import { MAJORS } from '@/lib/content/majors';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { requireMode } from '@/lib/auth';

export const metadata: Metadata = { title: 'Belajar' };

export default async function LearnPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q ?? '').trim().toLowerCase();
  const { supabase, user } = await requireMode('student');
  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('lesson_id, level, subject')
    .eq('user_id', user.id);
  const completedByLevel = new Map<string, number>();
  (progress ?? []).forEach((row: any) => {
    if (!row.level) return;
    completedByLevel.set(row.level, (completedByLevel.get(row.level) ?? 0) + 1);
  });

  const lessons = allLessons();
  const doneSet = new Set((progress ?? []).map((row: any) => row.lesson_id));
  const matches = query
    ? lessons.filter((entry) => {
        const haystack = [
          entry.lesson.title,
          entry.lesson.summary,
          entry.lesson.objectives.join(' '),
          entry.chapterName,
          entry.subjectName,
          entry.levelLabel,
          entry.lessonId,
        ]
          .join(' ')
          .toLowerCase();
        return query.split(/\s+/).every((token) => haystack.includes(token));
      })
    : [];
  const nextLesson = lessons.find((entry) => !doneSet.has(entry.lessonId)) ?? null;
  const nextHref = nextLesson
    ? nextLesson.level === 'kuliah'
      ? '/app/student/learn/kuliah'
      : `/app/student/learn/${nextLesson.level}/${nextLesson.subjectSlug}/${nextLesson.chapterSlug}/${nextLesson.lesson.slug}`
    : null;

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="lavender">
          <BookOpen className="h-3.5 w-3.5" aria-hidden /> Langkah 1
        </Pill>
        <h1 className="mt-3 h-serif-lg">Pilih jenjang belajar</h1>
        <p className="lead mt-2 max-w-2xl">
          Setiap jenjang memiliki mata pelajaran, bab, dan materi tersendiri. Progress belajarmu disimpan per materi pada akunmu.
        </p>
      </div>

      <Card className="card-pad">
        <form action="/app/student/learn" method="get" className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="q" className="field-label">
              Cari materi
            </label>
            <input
              id="q"
              name="q"
              defaultValue={q ?? ''}
              placeholder="Contoh: pecahan, kalor, silogisme, simple present…"
              className="field"
            />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-purple px-5 text-sm font-semibold text-white hover:bg-purple-dark">
              Cari
            </button>
            {query && (
              <Link href="/app/student/learn" className="inline-flex h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-purple-deep hover:border-purple/40">
                Hapus
              </Link>
            )}
          </div>
        </form>
        {nextLesson && nextHref && !query && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-lavender/40 p-3.5">
            <div className="min-w-0">
              <p className="text-[0.65rem] font-bold uppercase tracking-wider text-purple">Lanjutkan belajar</p>
              <p className="mt-0.5 truncate text-sm font-bold text-purple-deep">{nextLesson.lesson.title}</p>
              <p className="text-xs text-ink/60">
                {nextLesson.levelLabel} · {nextLesson.subjectName} · {nextLesson.chapterName}
              </p>
            </div>
            <Link
              href={nextHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-purple px-4 py-2 text-xs font-semibold text-white hover:bg-purple-dark"
            >
              Mulai <ArrowRight className="h-3 w-3 flip" aria-hidden />
            </Link>
          </div>
        )}
        {query && (
          <div className="mt-4">
            <p className="text-xs text-ink/60">
              {matches.length > 0
                ? `${matches.length} materi ditemukan untuk “${q}”`
                : `Tidak ada materi yang cocok dengan “${q}”. Coba kata kunci lain, atau tanyakan ke Tutor Bee.`}
            </p>
            {matches.length > 0 && (
              <ul className="mt-3 space-y-2">
                {matches.slice(0, 30).map((entry) => {
                  const done = doneSet.has(entry.lessonId);
                  return (
                    <li key={entry.lessonId}>
                      <Link
                        href={`/app/student/learn/${entry.level}/${entry.subjectSlug}/${entry.chapterSlug}/${entry.lesson.slug}`}
                        className="flex items-start gap-3 rounded-2xl border border-line bg-white px-3.5 py-3 transition hover:border-purple/40 hover:bg-lavender/30"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-purple-deep">{entry.lesson.title}</span>
                          <span className="mt-0.5 block text-xs text-ink/60">
                            {entry.levelLabel} · {entry.subjectName} · {entry.chapterName}
                          </span>
                          <span className="mt-1 block line-clamp-1 text-xs text-ink/55">{entry.lesson.summary}</span>
                        </span>
                        {done && <span className="pill shrink-0 bg-emerald-50 text-emerald-700">Selesai</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            {matches.length === 0 && (
              <Link
                href={`/app/student/tutor?topic=${encodeURIComponent(q ?? '')}`}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-purple px-4 py-2 text-xs font-semibold text-white hover:bg-purple-dark"
              >
                Tanya Bee tentang “{q}” <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </Link>
            )}
          </div>
        )}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CURRICULUM.map((level) => {
          const done = completedByLevel.get(level.id) ?? 0;
          const isCollege = level.id === 'kuliah';
          return (
            <Link key={level.id} href={isCollege ? '/app/student/learn/kuliah' : `/app/student/learn/${level.id}`} className="group">
              <Card className="h-full card-pad transition group-hover:-translate-y-1 group-hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lavender text-purple">
                    <GraduationCap className="h-5 w-5" aria-hidden />
                  </span>
                  {done > 0 && <span className="pill bg-honey/30 text-[#7a5a00]">{done} selesai</span>}
                </div>
                <h2 className="mt-4 font-serif text-xl font-semibold text-purple-deep">{level.label}</h2>
                <p className="mt-1 text-sm text-ink/70">{level.blurb}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-purple">
                  {isCollege ? `${MAJORS.length} jurusan` : `${level.subjects.length} mata pelajaran`}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-deep">
                  Buka jenjang <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card className="card-pad">
        <SectionHeading
          align="left"
          title="Bagaimana materi disusun?"
          description="Setiap materi memuat video, ringkasan, latihan soal, latihan akhir, kuis kecil, dan pembahasan. Tombol Tanya Bee tersedia di halaman materi."
        />
      </Card>
    </div>
  );
}
