import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Mail, MapPin, MessageSquare } from 'lucide-react';
import { PublicShell, PageHeader } from '@/components/PublicShell';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { ContactForm } from '@/components/marketing/ContactForm';
import { SITE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Kontak', description: 'Hubungi tim LearnyBee melalui formulir kontak atau email resmi. Pesan tersimpan di database dan dibalas pada hari kerja.', path: '/contact' });

export default function ContactPage() {
  return (
    <PublicShell>
      <PageHeader
        eyebrow={
          <Pill tone="lavender">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden /> Kontak
          </Pill>
        }
        title="Ada pertanyaan, kerja sama, atau masukan?"
        description="Gunakan formulir di bawah. Pesanmu disimpan di database LearnyBee dengan status hanya-baca untuk publik, dan tim kami membalas melalui email."
      />
      <section className="container-page grid gap-6 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Formulir kontak</h2>
          <p className="mt-1 text-xs text-ink/60">Semua kolom wajib diisi. Pesan divalidasi di server sebelum disimpan.</p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Informasi kontak</h2>
            <ul className="mt-3 space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Email</p>
                  <a href={`mailto:${SITE.email}`} className="break-all text-xs font-semibold text-purple hover:underline">
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Alamat</p>
                  <p className="text-xs leading-relaxed text-ink/75">{SITE.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-purple" aria-hidden />
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">Waktu balasan</p>
                  <p className="text-xs leading-relaxed text-ink/75">Hari kerja, Senin–Jumat, pukul 09.00–17.00 WIB. Balasan biasanya dalam 2 hari kerja.</p>
                </div>
              </li>
            </ul>
          </Card>
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Sebelum mengirim</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink/70">
              Banyak pertanyaan umum sudah dijawab di halaman FAQ, termasuk soal mode akun, keamanan data, dan status fitur AI.
            </p>
            <Link href="/faq" className="mt-2 inline-flex text-xs font-semibold text-purple hover:underline">
              Baca FAQ dulu
            </Link>
          </Card>
        </div>
      </section>
    </PublicShell>
  );
}
