import { chapters1to4 } from './chapters-1-4';
import { chapters5to8 } from './chapters-5-8';
import { chapters9to11 } from './chapters-9-11';
import type { AcademyChapter } from './chapters-1-4';

export type { AcademyChapter, AcademyQuizItem } from './chapters-1-4';

export const ACADEMY: AcademyChapter[] = [...chapters1to4, ...chapters5to8, ...chapters9to11].sort(
  (a, b) => a.order - b.order,
);

export function getChapter(slug: string) {
  return ACADEMY.find((c) => c.slug === slug);
}
