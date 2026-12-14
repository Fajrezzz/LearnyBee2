import type { Activity } from '@/lib/types';

export type LevelInfo = {
  level: number;
  title: string;
  xp: number;
  currentThreshold: number;
  nextThreshold: number;
  progress: number;
  nextTitle: string | null;
  xpToNext: number;
};

const LEVELS: { level: number; title: string; min: number }[] = [
  { level: 1, title: 'Pemula', min: 0 },
  { level: 2, title: 'Penjelajah', min: 60 },
  { level: 3, title: 'Pelajar Tekun', min: 180 },
  { level: 4, title: 'Pencari Pola', min: 360 },
  { level: 5, title: 'Pemikir Kritis', min: 600 },
  { level: 6, title: 'Ahli Muda', min: 900 },
  { level: 7, title: 'Mentor Muda', min: 1300 },
  { level: 8, title: 'Master LearnyBee', min: 1800 },
];

export function levelFromXp(xp: number): LevelInfo {
  const safeXp = Math.max(0, Math.round(xp || 0));
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (safeXp >= LEVELS[i].min) idx = i;
  }
  const current = LEVELS[idx];
  const next = LEVELS[idx + 1] ?? null;
  const span = next ? next.min - current.min : 1;
  const progress = next ? Math.min(100, Math.round(((safeXp - current.min) / span) * 100)) : 100;
  return {
    level: current.level,
    title: current.title,
    xp: safeXp,
    currentThreshold: current.min,
    nextThreshold: next?.min ?? current.min,
    progress,
    nextTitle: next?.title ?? null,
    xpToNext: next ? Math.max(0, next.min - safeXp) : 0,
  };
}

export function xpFromProfile(weeklyGoalMinutes: number) {
  // Profil dengan target mingguan lebih tinggi tidak mendapat XP langsung;
  // XP hanya berasal dari aktivitas belajar nyata.
  return Math.max(0, Math.round(weeklyGoalMinutes || 0));
}

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: string;
};

export type BadgeInput = {
  activities: Pick<Activity, 'kind' | 'xp' | 'occurred_on'>[];
  completedLessons: number;
  quizzes: { correct_count: number; question_count: number }[];
  tryouts: number;
  focusMinutes: number;
  games: number;
  streak: number;
  level: number;
};

export function computeBadges(input: BadgeInput): Badge[] {
  const total = input.activities.length;
  const correctQuiz = input.quizzes.reduce((s, q) => s + (q.correct_count ?? 0), 0);
  const perfectQuiz = input.quizzes.some((q) => q.question_count > 0 && q.correct_count === q.question_count);
  return [
    {
      id: 'first-lesson',
      name: 'Langkah Pertama',
      description: 'Selesaikan satu materi pertama.',
      icon: '🐝',
      earned: input.completedLessons >= 1,
    },
    {
      id: 'five-lessons',
      name: 'Ritme Belajar',
      description: 'Selesaikan 5 materi kurikulum.',
      icon: '📚',
      earned: input.completedLessons >= 5,
    },
    {
      id: 'quiz-1',
      name: 'Pemanasan',
      description: 'Selesaikan satu kuis.',
      icon: '🎯',
      earned: input.quizzes.length >= 1,
    },
    {
      id: 'quiz-perfect',
      name: 'Nilai Sempurna',
      description: 'Dapatkan semua jawaban benar dalam satu kuis.',
      icon: '🏆',
      earned: perfectQuiz,
    },
    {
      id: 'quiz-100',
      name: 'Seratus Jawaban Benar',
      description: 'Kumpulkan 100 jawaban benar di kuis.',
      icon: '💯',
      earned: correctQuiz >= 100,
      progress: `${Math.min(100, correctQuiz)}/100`,
    },
    {
      id: 'first-tryout',
      name: 'Uji Nyali',
      description: 'Selesaikan satu try out.',
      icon: '📝',
      earned: input.tryouts >= 1,
    },
    {
      id: 'focus-60',
      name: 'Fokus Sejam',
      description: 'Akumulasikan 60 menit sesi fokus.',
      icon: '⏱️',
      earned: input.focusMinutes >= 60,
      progress: `${Math.min(60, input.focusMinutes)}/60 menit`,
    },
    {
      id: 'streak-3',
      name: 'Tiga Hari Beruntun',
      description: 'Belajar tiga hari berturut-turut.',
      icon: '🔥',
      earned: input.streak >= 3,
    },
    {
      id: 'streak-7',
      name: 'Sepekan Penuh',
      description: 'Belajar tujuh hari berturut-turut.',
      icon: '🌟',
      earned: input.streak >= 7,
    },
    {
      id: 'game-1',
      name: 'Belajar Sambil Main',
      description: 'Mainkan satu mini game.',
      icon: '🎮',
      earned: input.games >= 1,
    },
    {
      id: 'active-20',
      name: 'Konsisten',
      description: 'Lakukan 20 aktivitas belajar.',
      icon: '⚡',
      earned: total >= 20,
      progress: `${Math.min(20, total)}/20`,
    },
    {
      id: 'level-3',
      name: 'Pelajar Tekun',
      description: 'Capai level 3.',
      icon: '🎖️',
      earned: input.level >= 3,
    },
  ];
}
