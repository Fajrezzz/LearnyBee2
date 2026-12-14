export function cn(...classes: (string | number | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export function formatIDR(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatNumber(value: number, digits = 0) {
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: digits }).format(value);
}

import { localeFor, type Lang } from '@/lib/i18n/config';

/**
 * Formats a date for display. `locale` accepts a BCP-47 locale (e.g. 'id-ID')
 * or a LearnyBee language code (e.g. 'en'); a plain YYYY-MM-DD string is
 * treated as a local calendar date rather than a UTC instant.
 */
export function formatDate(value: string | Date, locale: string = 'id-ID') {
  const resolved = /^[a-z]{2}$/.test(locale) ? localeFor(locale as Lang) : locale;
  let d: Date;
  if (typeof value === 'string') {
    d = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value);
  } else {
    d = value;
  }
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString(resolved, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function toISODate(d: Date) {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function todayISO() {
  return toISODate(new Date());
}

export function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function parseYoutubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([\w-]{11})/,
    /(?:youtu\.be\/)([\w-]{11})/,
    /(?:youtube\.com\/embed\/)([\w-]{11})/,
    /(?:youtube\.com\/shorts\/)([\w-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function streakFromDates(dates: string[]): number {
  if (!dates.length) return 0;
  const unique = Array.from(new Set(dates)).sort().reverse();
  const today = todayISO();
  const yesterday = toISODate(addDays(new Date(), -1));
  if (unique[0] !== today && unique[0] !== yesterday) return 0;
  let streak = 1;
  for (let i = 1; i < unique.length; i += 1) {
    const prev = new Date(unique[i - 1]);
    const cur = new Date(unique[i]);
    const diff = Math.round((prev.getTime() - cur.getTime()) / 86400000);
    if (diff === 1) streak += 1;
    else break;
  }
  return streak;
}

export function longestStreakFromDates(dates: string[]): number {
  if (!dates.length) return 0;
  const unique = Array.from(new Set(dates)).sort();
  let best = 1;
  let run = 1;
  for (let i = 1; i < unique.length; i += 1) {
    const diff = Math.round((new Date(unique[i]).getTime() - new Date(unique[i - 1]).getTime()) / 86400000);
    if (diff === 1) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }
  return best;
}
