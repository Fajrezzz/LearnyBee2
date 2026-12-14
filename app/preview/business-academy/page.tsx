import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, GraduationCap, Lightbulb, Sparkles, Store } from 'lucide-react';
import { PreviewShell } from '@/components/marketing/PreviewShell';
import { PreviewQuiz } from '@/components/marketing/PreviewQuiz';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { getChapter } from '@/lib/content/academy';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Preview Business Academy', path: '/preview/business-academy' });

export default function PreviewAcademyPage() {
  const chapter = getChapter('kewirausahaan-dan-umkm') ?? getChapter('hakikat-ruang-lingkup-bisnis');
  if (!chapter) {
    return (
      <PreviewShell title="Business Academy" description="Materi tidak ditemukan.">
        <p className="text-sm text-ink/70">Materi contoh belum tersedia.</p>
      </PreviewShell>
    );
  }

  return (
    <PreviewShell
      title={`Business Academy — Bab ${chapter.order}: ${chapter.title}`}
      description="Satu bab ditampilkan utuh sebagai contoh: label RPS, ringkasan, studi kasus LearnyBee, jalur belajar, kuis interaktif, dan simulasi."
    >
      <Card className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Pill tone="lavender">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden /> {chapter.rps.course}
            </Pill>
            <h2 className="mt-2 font-serif text-xl font-semibold text-purple-deep">{chapter.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">{chapter.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="pill bg-white text-ink/60">{chapter.rps.credits} SKS</span>
            <span className="pill bg-white text-ink/60">{chapter.rps.week}</span>
            <span className="pill bg-white text-ink/60">{chapter.minutes} menit</span>
          </div>
        </div>
        <div className="mt-3 rounded-2xl bg-lavender/40 p-3">
          <p className="text-[0.6rem] font-bold uppercase tracking-wider text-purple/70">CPMK (RPS)</p>
          <p className="mt-1 text-xs leading-relaxed text-purple-deep">{chapter.rps.cpmk}</p>
        </div>
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="card-pad">
          <h3 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
            <BookOpen className="h-4 w-4 text-purple" aria-hidden /> Ringkasan materi
          </h3>
          <div className="mt-2 space-y-2">
            {chapter.summary.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 30)} className="text-sm leading-relaxed text-ink/80">
                {paragraph}
              </p>
            ))}
          </div>
        </Card>
        <div className="space-y-4">
          <Card className="card-pad border-purple/20 bg-lavender/30">
            <h3 className="font-serif text-base font-semibold text-purple-deep">Studi kasus LearnyBee</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{chapter.caseStudy.body}</p>
            <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-purple-deep">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-honey-deep" aria-hidden /> {chapter.caseStudy.lesson}
            </p>
          </Card>
          <Card className="card-pad">
            <h3 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
              <Store className="h-4 w-4 text-purple" aria-hidden /> {chapter.forUmkm.heading}
            </h3>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink/75">
              {chapter.forUmkm.points.map((point) => (
                <li key={point} className="flex gap-1.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-honey-deep" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card className="card-pad mt-4">
        <h3 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
          <Sparkles className="h-4 w-4 text-honey-deep" aria-hidden /> Kuis contoh (interaktif)
        </h3>
        <p className="text-[0.68rem] text-ink/50">Contoh Tampilan — jawaban tidak disimpan.</p>
        <div className="mt-3">
          <PreviewQuiz items={chapter.quiz} />
        </div>
      </Card>

      <Card className="card-pad mt-4">
        <h3 className="font-sans text-sm font-bold text-purple-deep">{chapter.simulation.title}</h3>
        <ol className="mt-2 space-y-1.5">
          {chapter.simulation.steps.map((step, index) => (
            <li key={step} className="flex gap-2 text-xs leading-relaxed text-ink/75">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lavender text-[0.6rem] font-bold text-purple-deep">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-2 rounded-xl bg-honey/20 p-2 text-xs font-semibold text-[#6b4f00]">{chapter.simulation.takeaway}</p>
        <Link href="/business-academy" className="mt-3 inline-flex text-xs font-semibold text-purple hover:underline">
          Lihat 11 bab dalam kurikulum
        </Link>
      </Card>
    </PreviewShell>
  );
}
