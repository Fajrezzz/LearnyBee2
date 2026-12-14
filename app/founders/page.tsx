import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { FOUNDERS } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Profil Pendiri', description: 'Lima pendiri LearnyBee: CEO beserta manajer keuangan, pemasaran, sumber daya manusia, dan operasional.', path: '/founders' });

export default function FoundersPage() {
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <Users className="h-3.5 w-3.5" aria-hidden /> Profil Pendiri
          </Pill>
        }
        title="Orang-orang di balik LearnyBee"
        description="Tim kecil dengan pembagian peran yang jelas: satu CEO dan empat manajer fungsional. CEO membawahi keempat manajer dalam struktur organisasi."
      />

      <section className="container-page py-10 sm:py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDERS.map((founder, index) => (
            <Card key={founder.slug} className={`overflow-hidden ${index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
              <div className="relative aspect-[4/5] w-full bg-lavender">
                <Image
                  src={founder.photo}
                  alt={`Foto ${founder.name}, ${founder.role} LearnyBee`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
              <div className="p-4">
                <p className="text-[0.62rem] font-bold uppercase tracking-wider text-purple/70">{founder.role}</p>
                <h2 className="mt-1 font-serif text-lg font-semibold leading-snug text-purple-deep">{founder.name}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink/70">{founder.bio}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {founder.focus.map((item) => (
                    <span key={item} className="pill bg-lavender/60 text-[0.62rem] text-purple-deep">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="card-pad mt-5">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Struktur organisasi</h2>
          <p className="mt-1 text-xs text-ink/60">CEO berada di atas empat manajer fungsional yang bekerja setara satu sama lain.</p>
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="w-full max-w-sm rounded-2xl bg-purple px-4 py-3 text-center text-white">
              <p className="text-sm font-bold">{FOUNDERS[0].name}</p>
              <p className="text-[0.65rem] text-white/75">{FOUNDERS[0].role}</p>
            </div>
            <div className="h-5 w-px bg-line" aria-hidden />
            <div className="grid w-full gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {FOUNDERS.slice(1).map((founder) => (
                <div key={founder.slug} className="rounded-2xl border border-line bg-white px-3 py-2.5 text-center">
                  <p className="text-xs font-bold leading-tight text-purple-deep">{founder.name}</p>
                  <p className="mt-0.5 text-[0.62rem] text-ink/60">{founder.role}</p>
                </div>
              ))}
            </div>
          </div>
          <Link href="/company" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline">
            Baca profil perusahaan <ArrowRight className="h-3 w-3 flip" aria-hidden />
          </Link>
        </Card>
      </section>
    </PublicShell>
  );
}
