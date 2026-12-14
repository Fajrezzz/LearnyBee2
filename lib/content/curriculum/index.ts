import type { Level, LevelTrack, Subject, Lesson } from './types';
import { sd } from '../levels/sd';
import { smp } from '../levels/smp';
import { sma } from '../levels/sma';
import { utbk } from '../levels/utbk';

export * from './types';

export const KULIAH: LevelTrack = {
  id: 'kuliah',
  label: 'Mahasiswa',
  blurb: '10 jurusan · semester 1–8',
  grades: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'],
  subjects: [],
};

export const CURRICULUM: LevelTrack[] = [sd, smp, sma, utbk, KULIAH];

export function getLevel(id: string): LevelTrack | undefined {
  return CURRICULUM.find((l) => l.id === id);
}

export function getSubject(levelId: string, subjectSlug: string): Subject | undefined {
  return getLevel(levelId)?.subjects.find((s) => s.slug === subjectSlug);
}

export function findLesson(levelId: string, subjectSlug: string, chapterSlug: string, lessonSlug: string) {
  const subject = getSubject(levelId, subjectSlug);
  const chapter = subject?.chapters.find((c) => c.slug === chapterSlug);
  const lesson = chapter?.lessons.find((l) => l.slug === lessonSlug);
  if (!subject || !chapter || !lesson) return null;
  return { subject, chapter, lesson };
}

export type LessonIndexEntry = {
  level: Level;
  levelLabel: string;
  subjectSlug: string;
  subjectName: string;
  chapterSlug: string;
  chapterName: string;
  lesson: Lesson;
  lessonId: string;
};

export function allLessons(): LessonIndexEntry[] {
  const out: LessonIndexEntry[] = [];
  for (const level of CURRICULUM) {
    for (const subject of level.subjects) {
      for (const chapter of subject.chapters) {
        for (const lesson of chapter.lessons) {
          out.push({
            level: level.id,
            levelLabel: level.label,
            subjectSlug: subject.slug,
            subjectName: subject.name,
            chapterSlug: chapter.slug,
            chapterName: chapter.title,
            lesson,
            lessonId: `${level.id}/${subject.slug}/${chapter.slug}/${lesson.slug}`,
          });
        }
      }
    }
  }
  return out;
}

export function lessonCountBySubject(levelId: string) {
  const level = getLevel(levelId);
  const map = new Map<string, number>();
  level?.subjects.forEach((s) => {
    map.set(
      s.slug,
      s.chapters.reduce((acc, c) => acc + c.lessons.length, 0),
    );
  });
  return map;
}
