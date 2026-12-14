'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, BookMarked, ArrowRight } from 'lucide-react';
import { MAJORS, SEMESTERS } from '@/lib/content/majors';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { Input } from '@/components/ui/Field';

export function MajorPicker() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MAJORS;
    return MAJORS.filter((m) => m.name.toLowerCase().includes(q) || m.field.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="lavender">Langkah 3 · Mahasiswa</Pill>
        <h1 className="mt-3 h-serif-lg">Pilih jurusan dan semester</h1>
        <p className="lead mt-2 max-w-2xl">
          Cari jurusanmu, lalu pilih semester 1–8 untuk melihat daftar mata kuliah dan bab pembelajarannya.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden />
        <Input
          aria-label="Cari jurusan"
          placeholder="Cari jurusan, misalnya Akuntansi"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-11"
        />
      </div>

      {filtered.length === 0 ? (
        <Card className="card-pad text-center text-sm text-ink/70">
          Jurusan dengan kata kunci “{query}” belum tersedia. Pilih <strong>Lainnya</strong> untuk mata kuliah umum.
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((major) => (
            <Card key={major.slug} className="card-pad">
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lavender text-purple">
                  <BookMarked className="h-5 w-5" aria-hidden />
                </span>
                <span className="pill bg-white ring-1 ring-line text-ink/60">{major.field}</span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-semibold text-purple-deep">{major.name}</h2>
              <p className="mt-1 text-xs text-ink/60">{Object.values(major.courses).flat().length} mata kuliah · semester 1–8</p>
              <div className="mt-3">
                <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Pilih semester</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {SEMESTERS.map((sem) => (
                    <Link
                      key={sem}
                      href={`/app/student/learn/kuliah/${major.slug}?semester=${sem}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-xs font-bold text-purple-deep transition hover:border-purple hover:bg-purple hover:text-white"
                      aria-label={`${major.name} semester ${sem}`}
                    >
                      {sem}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href={`/app/student/learn/kuliah/${major.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:text-purple-deep"
              >
                Lihat mata kuliah <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
