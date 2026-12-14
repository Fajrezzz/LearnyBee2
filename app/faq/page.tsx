import type { Metadata } from 'next';
import Link from 'next/link';
import { HelpCircle, Mail } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { FaqList } from '@/components/marketing/FaqList';
import { FAQS, SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Pertanyaan yang Sering Diajukan', description: 'Jawaban atas pertanyaan umum tentang akun, mode Pelajar dan UMKM, fitur AI, keamanan data, dan bahasa di LearnyBee.', path: '/faq' });

export default function FaqPage() {
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden /> FAQ
          </Pill>
        }
        title="Pertanyaan yang sering diajukan"
        description="Belum menemukan jawaban? Kirim pertanyaanmu melalui halaman Kontak dan kami akan menjawabnya."
      />
      <section className="container-page grid gap-6 py-10 sm:py-14 lg:grid-cols-[1.6fr_0.4fr]">
        <FaqList items={FAQS} />
        <div className="space-y-4">
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Butuh bantuan lain?</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink/70">
              Tim kami membalas pesan melalui email pada hari kerja. Kamu juga dapat membaca panduan mode dan fitur pada halaman profil perusahaan.
            </p>
            <Link href="/contact" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline">
              <Mail className="h-3.5 w-3.5" aria-hidden /> Hubungi kami
            </Link>
            <p className="mt-2 break-all text-[0.68rem] text-ink/50">{SITE.email}</p>
          </Card>
          <Card className="card-pad bg-lavender/40">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Coba tanpa akun</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink/70">
              Halaman demo publik menampilkan contoh tampilan antarmuka tanpa perlu masuk. Data di dalamnya adalah contoh, bukan data pengguna.
            </p>
            <Link href="/preview" className="mt-2 inline-flex text-xs font-semibold text-purple hover:underline">
              Buka halaman preview
            </Link>
          </Card>
        </div>
      </section>
    </PublicShell>
  );
}
