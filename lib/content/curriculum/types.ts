export type Level = 'sd' | 'smp' | 'sma' | 'utbk' | 'kuliah';

export type PracticeItem = { q: string; options: string[]; answer: number; explanation: string };

export type LessonSection = {
  type: 'video' | 'summary' | 'practice' | 'final' | 'quiz' | 'discussion';
  title: string;
  body?: string;
  videoId?: string;
  items?: PracticeItem[];
};

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  objectives: string[];
  minutes: number;
  sections: LessonSection[];
};

export type Chapter = {
  slug: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export type Subject = {
  slug: string;
  name: string;
  icon: string;
  chapters: Chapter[];
};

export type LevelTrack = {
  id: Level;
  label: string;
  blurb: string;
  grades: string[];
  subjects: Subject[];
};

export const practice = (q: string, options: string[], answer: number, explanation: string): PracticeItem => ({
  q,
  options,
  answer,
  explanation,
});
