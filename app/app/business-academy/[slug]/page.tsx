import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireAnyMode } from '@/lib/auth';
import { AcademyChapterClient } from '@/components/umkm/AcademyChapterClient';
import { ACADEMY, getChapter } from '@/lib/content/academy';

export function generateStaticParams() {
  return ACADEMY.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  return { title: chapter ? `Bab ${chapter.order}: ${chapter.title}` : 'Business Academy' };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();
  const { supabase, user } = await requireAnyMode();
  const { data } = await supabase
    .from('academy_progress')
    .select('completed')
    .eq('user_id', user.id)
    .eq('chapter_slug', slug)
    .maybeSingle();

  const index = ACADEMY.findIndex((item) => item.slug === slug);
  return (
    <AcademyChapterClient
      chapter={chapter}
      completed={!!(data as { completed?: boolean } | null)?.completed}
      prevSlug={index > 0 ? ACADEMY[index - 1].slug : null}
      nextSlug={index >= 0 && index < ACADEMY.length - 1 ? ACADEMY[index + 1].slug : null}
    />
  );
}
