import Link from 'next/link';
import type { Metadata } from 'next';
import { Compass, Home } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = { title: 'Halaman tidak ditemukan' };

export default function NotFound() {
  return (
    <>
      <SiteHeader signedIn={false} />
      <main className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-3xl bg-lavender text-purple">
          <Compass className="h-6 w-6" aria-hidden />
        </div>
        <p className="mt-4 font-serif text-5xl font-semibold text-purple-deep">404</p>
        <h1 className="mt-2 h-serif-md">Halaman yang kamu cari tidak ada</h1>
        <p className="lead mt-2 max-w-md">
          Alamat mungkin salah ketik, atau halaman sudah dipindahkan. Dari sini kamu bisa kembali ke beranda atau melihat halaman preview publik.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark">
            <Home className="h-4 w-4" aria-hidden /> Ke beranda
          </Link>
          <Link href="/preview" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-purple-deep hover:border-purple/40">
            Buka preview
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
