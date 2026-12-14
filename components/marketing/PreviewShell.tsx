import Link from 'next/link';
import { Eye, Lock } from 'lucide-react';
import { SiteFooter } from '@/components/SiteFooter';
import { Logo } from '@/components/ui/Logo';

export function PreviewShell({
  title,
  description,
  children,
  ctaHref = '/register',
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  ctaHref?: string;
}) {
  return (
    <div className="min-h-dvh bg-cream">
      <div className="border-b border-line bg-honey px-4 py-2 text-center text-[0.7rem] font-semibold text-[#5c4200]">
        <Eye className="mr-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
        Halaman preview publik — semua angka dan catatan di bawah adalah <strong>Contoh Tampilan</strong>, bukan data pengguna sebenarnya.
      </div>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
        <div className="container-page flex h-14 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2" aria-label="Kembali ke beranda LearnyBee">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-purple-deep hover:border-purple/40 sm:inline-flex">
              Masuk
            </Link>
            <Link href={ctaHref} className="inline-flex items-center gap-1.5 rounded-full bg-purple px-4 py-2 text-xs font-semibold text-white hover:bg-purple-dark">
              <Lock className="h-3 w-3" aria-hidden /> Buat akun untuk mencoba
            </Link>
          </div>
        </div>
      </header>
      <main className="container-page py-6 sm:py-10">
        <div className="mb-5">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-purple/70">Contoh Tampilan</p>
          <h1 className="mt-1 h-serif-lg">{title}</h1>
          <p className="lead mt-2 max-w-2xl">{description}</p>
        </div>
        {children}
        <div className="mt-8 rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-serif text-lg font-semibold text-purple-deep">Ini hanya tampilan, bukan akun nyata</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink/75">
            Halaman preview tidak dapat menyimpan apa pun karena tidak ada sesi pengguna. Untuk mencoba fitur yang benar-benar menyimpan progres,
            pembukuan, atau hasil kuis, buat akun gratis lalu pilih mode yang sesuai.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/register" className="rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark">
              Buat akun gratis
            </Link>
            <Link href="/preview" className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-purple-deep hover:border-purple/40">
              Lihat semua preview
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
