import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Megaphone, Sparkles } from 'lucide-react';
import { requireMode } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ARTICLES, MARKETING_TOPICS } from '@/lib/content/marketing';
import { IDEAS } from '@/lib/content/ideas';

export const metadata: Metadata = { title: 'Tips Pemasaran' };

export default async function TipsPage() {
  await requireMode('umkm');
  return (
    <div className="space-y-5">
      <div>
        <Pill tone="honey">
          <Megaphone className="h-3.5 w-3.5" aria-hidden /> Tips Pemasaran
        </Pill>
        <h1 className="mt-3 h-serif-lg">Pemasaran yang bisa dijalankan minggu ini</h1>
        <p className="lead mt-2 max-w-2xl">
          {ARTICLES.length} panduan praktis untuk UMKM, dari menentukan tujuan media sosial sampai menyusun penawaran yang jelas.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {MARKETING_TOPICS.map((topic) => (
          <span key={topic} className="pill bg-white text-ink/60">
            {topic}
          </span>
        ))}
      </div>

      <div className="space-y-4">
        {ARTICLES.map((article) => (
          <Card key={article.slug} className="card-pad">
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="lavender">{article.topic}</Pill>
              <span className="inline-flex items-center gap-1 text-[0.65rem] font-semibold text-ink/50">
                <Clock className="h-3 w-3" aria-hidden /> {article.readMinutes} menit baca
              </span>
            </div>
            <h2 className="mt-2 font-serif text-lg font-semibold text-purple-deep sm:text-xl">{article.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{article.intro}</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {article.sections.map((section) => (
                <div key={section.heading} className="rounded-2xl bg-lavender/30 p-3">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-purple-deep">{section.heading}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink/75">{section.body}</p>
                  {section.bullets && (
                    <ul className="mt-1.5 space-y-1">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-1.5 text-xs leading-relaxed text-ink/70">
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-purple" aria-hidden />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2xl border border-dashed border-line p-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Daftar periksa</p>
              <ul className="mt-1.5 grid gap-1 sm:grid-cols-2">
                {article.checklist.map((item) => (
                  <li key={item} className="flex gap-1.5 text-xs leading-relaxed text-ink/75">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      <Card className="card-pad">
        <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
          <Sparkles className="h-4 w-4 text-honey-deep" aria-hidden /> Terapkan pada ide bisnismu
        </h2>
        <p className="mt-1 text-xs text-ink/65">Pilih ide, lalu gunakan tombol Catat di Pembukuan untuk mencatat biaya pemasaran.</p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {IDEAS.slice(0, 6).map((idea) => (
            <li key={idea.slug}>
              <Link
                href={`/app/umkm/ideas/${idea.slug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2 text-xs font-semibold text-purple-deep hover:border-purple/40"
              >
                {idea.name} <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
