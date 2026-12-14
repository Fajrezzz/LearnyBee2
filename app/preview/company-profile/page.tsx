import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Building2, HeartHandshake, MapPin, ShieldCheck, Target } from 'lucide-react';
import { PreviewShell } from '@/components/marketing/PreviewShell';
import { Card } from '@/components/ui/Card';
import { FOUNDERS, SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Preview Profil Perusahaan', path: '/preview/company-profile' });

export default function PreviewCompanyPage() {
  return (
    <PreviewShell
      title="Profil Perusahaan LearnyBee"
      description="Ringkasan visi, nilai, dan struktur organisasi. Halaman ini adalah versi preview dari halaman profil perusahaan publik."
      ctaHref="/register"
    >
      <Card className="card-pad">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-purple" aria-hidden />
          <h2 className="font-serif text-lg font-semibold text-purple-deep">Tentang LearnyBee</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{SITE.description}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          LearnyBee menggabungkan pembelajaran berjenjang dengan alat praktik usaha. Pengguna memilih satu mode setelah masuk, dan data setiap mode
          dipisahkan secara ketat di server maupun basis data.
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-ink/60">
          <MapPin className="h-3.5 w-3.5" aria-hidden /> {SITE.address}
        </p>
      </Card>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Target, title: 'Fokus', text: 'Urutan belajar jelas dan tindakan usaha nyata.' },
          { icon: ShieldCheck, title: 'Transparansi', text: 'Batasan fitur AI dinyatakan terbuka.' },
          { icon: HeartHandshake, title: 'Aksesibilitas', text: 'Bahasa sederhana, enam bahasa antarmuka.' },
        ].map(({ icon: Icon, title, text }) => (
          <Card key={title} className="card-pad">
            <Icon className="h-4 w-4 text-purple" aria-hidden />
            <p className="mt-2 text-sm font-bold text-purple-deep">{title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink/70">{text}</p>
          </Card>
        ))}
      </div>

      <Card className="card-pad mt-4">
        <h2 className="font-serif text-lg font-semibold text-purple-deep">Struktur organisasi</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-5">
          {FOUNDERS.map((founder, index) => (
            <div key={founder.slug} className={index === 0 ? 'sm:col-span-5' : ''}>
              <div className={`flex items-center gap-3 rounded-2xl border p-2.5 ${index === 0 ? 'border-purple bg-purple text-white' : 'border-line bg-white'}`}>
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-lavender">
                  <Image src={founder.photo} alt={`Foto ${founder.name}`} fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className={`truncate text-xs font-bold ${index === 0 ? 'text-white' : 'text-purple-deep'}`}>{founder.name}</p>
                  <p className={`text-[0.62rem] ${index === 0 ? 'text-white/75' : 'text-ink/60'}`}>{founder.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[0.68rem] text-ink/50">CEO berada di atas empat manajer fungsional. Foto ditampilkan tanpa perubahan.</p>
      </Card>

      <Card className="card-pad mt-4 border-dashed">
        <p className="text-sm leading-relaxed text-ink/75">
          Ingin melihat versi lengkap dengan riwayat perusahaan dan nilai organisasi?{' '}
          <Link href="/company" className="font-semibold text-purple hover:underline">
            Buka halaman profil perusahaan
          </Link>
          .
        </p>
      </Card>
    </PreviewShell>
  );
}
