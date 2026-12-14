export type Mode = 'student' | 'umkm';

export type Profile = {
  id: string;
  full_name: string;
  email: string | null;
  language: string;
  current_mode: Mode | null;
  last_mode: Mode | null;
  education_level: string | null;
  weekly_goal_minutes: number;
  utbk_target: number | null;
  business_name: string | null;
  business_type: string | null;
  created_at: string;
  updated_at: string;
};

export type Activity = {
  id: string;
  kind: 'material' | 'quiz' | 'game' | 'focus' | 'tryout' | 'academy';
  title: string;
  detail: string | null;
  xp: number;
  occurred_on: string;
  created_at: string;
};

export type LedgerEntry = {
  id: string;
  kind: 'income' | 'expense';
  category: string;
  amount: number;
  entry_date: string;
  note: string | null;
  created_at: string;
};

export type PlannerTask = {
  id: string;
  title: string;
  subject: string | null;
  due_date: string;
  start_time: string | null;
  duration_minutes: number;
  note: string | null;
  reminder: boolean;
  done: boolean;
};

export type QuizAttempt = {
  id: string;
  topic: string;
  level: string | null;
  difficulty: string | null;
  source: string;
  question_count: number;
  correct_count: number;
  score: number;
  duration_seconds: number;
  questions: QuizQuestion[];
  answers: (number | null)[];
  created_at: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  subtopic?: string;
};

export type TryoutResult = {
  id: string;
  package_slug: string;
  answers: (number | null)[];
  scores: Record<string, { correct: number; total: number }>;
  correct_count: number;
  total_questions: number;
  duration_seconds: number;
  submitted_at: string;
};

export type SummaryResult = {
  id?: string;
  engine: 'ai' | 'extractive';
  model?: string;
  source_type: 'youtube' | 'pdf' | 'text';
  source_title?: string;
  summary: string;
  key_points: string[];
  key_terms: { term: string; meaning: string }[];
  practice_questions: { question: string; answer: string }[];
  conclusion: string;
  word_count?: number;
  note?: string;
};

export type HppMaterial = { name: string; qty: number; unitCost: number };

export type HppResult = {
  materialCost: number;
  totalCost: number;
  units: number;
  hppPerUnit: number;
  margin: number;
  suggestedPrice: number;
  materials: HppMaterial[];
  labour: number;
  overhead: number;
  packaging: number;
};
