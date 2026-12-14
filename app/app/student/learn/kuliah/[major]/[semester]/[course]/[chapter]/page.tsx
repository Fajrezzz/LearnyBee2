import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireMode } from '@/lib/auth';
import { LessonView } from '@/components/student/LessonView';
import { collegeLesson, collegeLessonId, findCourseChapterBySlug } from '@/lib/content/majors';
import { aiConfigured } from '@/lib/ai/provider';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ major: string; semester: string; course: string; chapter: string }>;
}): Promise<Metadata> {
  const { major, semester, course, chapter } = await params;
  const found = findCourseChapterBySlug(major, Number(semester), course, chapter);
  return { title: found ? `${found.chapter.title}` : 'Materi Kuliah' };
}

export default async function CollegeLessonPage({
  params,
}: {
  params: Promise<{ major: string; semester: string; course: string; chapter: string }>;
}) {
  const { major: majorSlug, semester: semesterParam, course: courseParam, chapter: chapterSlug } = await params;
  const semester = Number(semesterParam);
  const data = collegeLesson(majorSlug, semester, courseParam, chapterSlug);
  if (!data) notFound();
  const { lesson, chapter, chapters } = data;

  const { supabase, user } = await requireMode('student');
  const lessonId = collegeLessonId(majorSlug, semester, courseParam, chapterSlug);
  const { data: row } = await supabase
    .from('lesson_progress')
    .select('lesson_id')
    .eq('user_id', user.id)
    .eq('lesson_id', lessonId)
    .maybeSingle();

  const index = chapters.findIndex((c) => c.slug === chapter.slug);
  const next = index >= 0 && index + 1 < chapters.length ? chapters[index + 1] : null;
  const basePath = `/app/student/learn/kuliah/${majorSlug}/${semester}/${courseParam}`;
  const nextLessonHref = next ? `${basePath}/${next.slug}` : null;
  const backHref = `/app/student/learn/kuliah/${majorSlug}?semester=${semester}`;

  return (
    <LessonView
      lesson={lesson}
      lessonId={lessonId}
      context={`Mahasiswa · Semester ${semester} · ${chapter.title}`}
      initialCompleted={Boolean(row)}
      nextLessonHref={nextLessonHref}
      backHref={backHref}
      levelLabel="Mahasiswa"
      subjectName={chapter.title}
      levelId="kuliah"
      aiEnabled={aiConfigured()}
    />
  );
}
