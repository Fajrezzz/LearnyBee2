'use client';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-3xl bg-honey/40 text-[#7a5a00]">
        <AlertTriangle className="h-6 w-6" aria-hidden />
      </div>
      <h1 className="mt-4 h-serif-md">Terjadi kesalahan saat memuat halaman</h1>
      <p className="lead mt-2 max-w-md">
        Kami tidak dapat menampilkan halaman ini. Data yang sudah tersimpan di akunmu tidak terpengaruh. Coba muat ulang halaman; bila masih gagal,
        kembali ke beranda lalu masuk lagi.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark"
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> Coba lagi
        </button>
        <a href="/" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-purple-deep hover:border-purple/40">
          Ke beranda
        </a>
      </div>
    </main>
  );
}
