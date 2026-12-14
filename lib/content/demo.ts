import type { LedgerEntry } from '@/lib/types';
import { toISODate } from '@/lib/utils';

/** Deterministic demo data. Every surface using this MUST label it "Contoh Tampilan". */
function daysAgo(n: number) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return toISODate(date);
}

export const DEMO_ACTIVE_DATES = [0, 1, 2, 3, 5, 6, 8, 9, 12, 13, 15, 17, 18, 20, 22, 23, 25, 27, 29, 31].map(daysAgo);

export const DEMO_LEDGER: LedgerEntry[] = [
  { id: 'demo-1', kind: 'income', category: 'Penjualan', amount: 485000, entry_date: daysAgo(0), note: 'Penjualan dimsum 30 porsi', created_at: new Date().toISOString() },
  { id: 'demo-2', kind: 'expense', category: 'Bahan baku', amount: 176000, entry_date: daysAgo(0), note: 'Ayam giling dan kulit dimsum', created_at: new Date().toISOString() },
  { id: 'demo-3', kind: 'income', category: 'Penjualan', amount: 620000, entry_date: daysAgo(2), note: 'Pesanan katering kantor', created_at: new Date().toISOString() },
  { id: 'demo-4', kind: 'expense', category: 'Kemasan', amount: 95000, entry_date: daysAgo(3), note: 'Box dan stiker label', created_at: new Date().toISOString() },
  { id: 'demo-5', kind: 'income', category: 'Penjualan', amount: 350000, entry_date: daysAgo(5), note: 'Penjualan pasar pagi', created_at: new Date().toISOString() },
  { id: 'demo-6', kind: 'expense', category: 'Operasional', amount: 120000, entry_date: daysAgo(6), note: 'Gas dan listrik produksi', created_at: new Date().toISOString() },
  { id: 'demo-7', kind: 'expense', category: 'Pemasaran', amount: 60000, entry_date: daysAgo(8), note: 'Iklan lokal Instagram', created_at: new Date().toISOString() },
];

export const DEMO_QUIZ = {
  topic: 'Persamaan Linear Satu Variabel',
  correct: 8,
  total: 10,
  score: 148,
  seconds: 312,
};

export const DEMO_STATS = {
  streak: 6,
  xpWeek: 420,
  minutesWeek: 185,
  lessonsDone: 12,
};
