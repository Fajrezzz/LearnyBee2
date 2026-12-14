import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findLesson, getSubject, getLevel } from '@/lib/content/curriculum';
import { requireMode } from '@/lib/auth';
import { LessonView } from '@/components/student/LessonView';
import { aiConfigured } from '@/lib/ai/provider';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string; subject: string; chapter: string; lesson: string }>;
}): Promise<Metadata> {
  const { level, subject, chapter, lesson } = await params;
  const found = findLesson(level, subject, chapter, lesson);
  return { title: found ? found.lesson.title : 'Materi' };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ level: string; subject: string; chapter: string; lesson: string }>;
}) {
  const { level: levelId, subject: subjectSlug, chapter: chapterSlug, lesson: lessonSlug } = await params;
  const found = findLesson(levelId, subjectSlug, chapterSlug, lessonSlug);
  const level = getLevel(levelId);
  const subject = getSubject(levelId, subjectSlug);
  if (!found || !level || !subject) notFound();

  const { supabase, user } = await requireMode('student');
  const lessonId = `${levelId}/${subjectSlug}/${chapterSlug}/${lessonSlug}`;
  const { data: row } = await supabase
    .from('lesson_progress')
    .select('lesson_id')
    .eq('user_id', user.id)
    .eq('lesson_id', lessonId)
    .maybeSingle();

  // compute next lesson within the same subject
  const flat = subject.chapters.flatMap((c) => c.lessons.map((l) => ({ chapter: c.slug, lesson: l.slug })));
  const index = flat.findIndex((item) => item.chapter === chapterSlug && item.lesson === lessonSlug);
  const next = index >= 0 && index + 1 < flat.length ? flat[index + 1] : null;
  const nextLessonHref = next ? `/app/student/learn/${levelId}/${subjectSlug}/${next.chapter}/${next.lesson}` : null;
  const backHref = `/app/student/learn/${levelId}/${subjectSlug}`;

  return (
    <LessonView
      lesson={found.lesson}
      lessonId={lessonId}
      context={`${level.label} · ${subject.name} · ${found.chapter.title}`}
      initialCompleted={Boolean(row)}
      nextLessonHref={nextLessonHref}
      backHref={backHref}
      levelLabel={level.label}
      subjectName={subject.name}
      levelId={levelId}
      aiEnabled={aiConfigured()}
    />
  );
}
