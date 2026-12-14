import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { findMajor, courseChapters, courseSlug, collegeLessonId, SEMESTERS } from '@/lib/content/majors';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { requireMode } from '@/lib/auth';

export async function generateMetadata({ params }: { params: Promise<{ major: string }> }): Promise<Metadata> {
  const { major } = await params;
  const data = findMajor(major);
  return { title: data ? data.name : 'Mahasiswa' };
}

export default async function MajorDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ major: string }>;
  searchParams: Promise<{ semester?: string }>;
}) {
  const { major: majorSlug } = await params;
  const { semester: semesterParam } = await searchParams;
  const major = findMajor(majorSlug);
  if (!major) notFound();
  const semester = Number(semesterParam) || 1;
  const activeSemester = SEMESTERS.includes(semester) ? semester : 1;
  const courses = major.courses[activeSemester] ?? [];

  const { supabase, user } = await requireMode('student');
  const { data: progress } = await supabase.from('lesson_progress').select('lesson_id').eq('user_id', user.id);
  const done = new Set((progress ?? []).map((p: any) => p.lesson_id));

  return (
    <div className="space-y-5">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/60" aria-label="Breadcrumb">
        <Link href="/app/student/learn" className="hover:text-purple">Belajar</Link>
        <span aria-hidden>/</span>
        <Link href="/app/student/learn/kuliah" className="hover:text-purple">Mahasiswa</Link>
        <span aria-hidden>/</span>
        <span className="text-purple-deep">{major.name}</span>
      </nav>

      <Card className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Pill tone="honey">{major.field}</Pill>
            <h1 className="mt-3 h-serif-md">{major.name}</h1>
            <p className="mt-1 text-sm text-ink/70">Semester {activeSemester} · {courses.length} mata kuliah</p>
            <p className="mt-0.5 text-xs text-ink/50">Klik bab untuk membuka panduan belajar singkatnya.</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SEMESTERS.map((sem) => (
              <Link
                key={sem}
                href={`/app/student/learn/kuliah/${major.slug}?semester=${sem}`}
                className={`grid h-9 w-9 place-items-center rounded-xl border text-xs font-bold transition ${
                  sem === activeSemester ? 'border-purple bg-purple text-white' : 'border-line bg-white text-purple-deep hover:border-purple/50'
                }`}
                aria-current={sem === activeSemester ? 'page' : undefined}
                aria-label={`Semester ${sem}`}
              >
                {sem}
              </Link>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {courses.map((course) => {
          const chapters = courseChapters(major.slug, activeSemester, course);
          return (
            <Card key={course} className="card-pad">
              <h2 className="font-serif text-lg font-semibold text-purple-deep">{course}</h2>
              <p className="mt-1 text-xs text-ink/60">{chapters.length} bab · contoh struktur mata kuliah</p>
              <ul className="mt-3 space-y-1.5">
                {chapters.map((chapter) => {
                  const id = collegeLessonId(major.slug, activeSemester, course, chapter.slug);
                  const isDone = done.has(id);
                  const href = `/app/student/learn/kuliah/${major.slug}/${activeSemester}/${courseSlug(course)}/${chapter.slug}`;
                  return (
                    <li key={chapter.slug}>
                      <Link
                        href={href}
                        className="flex items-start gap-2 rounded-xl border border-line bg-white px-3 py-2.5 transition hover:border-purple/40 hover:bg-lavender/30"
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-label="Selesai" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-line" aria-label="Belum selesai" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-purple-deep">{chapter.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-ink/65">{chapter.description}</p>
                          <p className="mt-1 flex flex-wrap gap-1.5">
                            {chapter.topics.map((topic) => (
                              <span key={topic} className="rounded-full bg-lavender/70 px-2 py-0.5 text-[0.6rem] font-semibold text-purple-deep">
                                {topic}
                              </span>
                            ))}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-purple flip" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-[0.65rem] text-ink/50">
                <Clock className="h-3 w-3" aria-hidden /> Struktur bab bersifat panduan belajar, bukan silabus resmi kampus.
              </p>
            </Card>
          );
        })}
      </div>

      <Link href="/app/student/learn/kuliah" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-purple">
        <ArrowLeft className="h-3.5 w-3.5 flip" aria-hidden /> Ganti jurusan
      </Link>
    </div>
  );
}
