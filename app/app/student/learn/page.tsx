import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, GraduationCap, BookOpen } from 'lucide-react';
import { CURRICULUM } from '@/lib/content/curriculum';
import { MAJORS } from '@/lib/content/majors';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { requireMode } from '@/lib/auth';

export const metadata: Metadata = { title: 'Belajar' };

export default async function LearnPage() {
  const { supabase, user } = await requireMode('student');
  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('lesson_id, level, subject')
    .eq('user_id', user.id);
  const completedByLevel = new Map<string, number>();
  (progress ?? []).forEach((row: any) => {
    if (!row.level) return;
    completedByLevel.set(row.level, (completedByLevel.get(row.level) ?? 0) + 1);
  });

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="lavender">
          <BookOpen className="h-3.5 w-3.5" aria-hidden /> Langkah 1
        </Pill>
        <h1 className="mt-3 h-serif-lg">Pilih jenjang belajar</h1>
        <p className="lead mt-2 max-w-2xl">
          Setiap jenjang memiliki mata pelajaran, bab, dan materi tersendiri. Progress belajarmu disimpan per materi pada akunmu.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CURRICULUM.map((level) => {
          const done = completedByLevel.get(level.id) ?? 0;
          const isCollege = level.id === 'kuliah';
          return (
            <Link key={level.id} href={isCollege ? '/app/student/learn/kuliah' : `/app/student/learn/${level.id}`} className="group">
              <Card className="h-full card-pad transition group-hover:-translate-y-1 group-hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lavender text-purple">
                    <GraduationCap className="h-5 w-5" aria-hidden />
                  </span>
                  {done > 0 && <span className="pill bg-honey/30 text-[#7a5a00]">{done} selesai</span>}
                </div>
                <h2 className="mt-4 font-serif text-xl font-semibold text-purple-deep">{level.label}</h2>
                <p className="mt-1 text-sm text-ink/70">{level.blurb}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-purple">
                  {isCollege ? `${MAJORS.length} jurusan` : `${level.subjects.length} mata pelajaran`}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-deep">
                  Buka jenjang <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card className="card-pad">
        <SectionHeading
          align="left"
          title="Bagaimana materi disusun?"
          description="Setiap materi memuat video, ringkasan, latihan soal, latihan akhir, kuis kecil, dan pembahasan. Tombol Tanya Bee tersedia di halaman materi."
        />
      </Card>
    </div>
  );
}
