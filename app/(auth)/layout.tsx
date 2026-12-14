import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { BeeArt } from '@/components/marketing/BeeArt';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-cream">
      <div className="grid min-h-dvh lg:grid-cols-[1fr_1.05fr]">
        <div className="hidden flex-col justify-between bg-lavender/50 p-10 lg:flex xl:p-14">
          <Logo />
          <div className="max-w-sm">
            <div className="mx-auto w-56 xl:w-64">
              <BeeArt size={280} />
            </div>
            <h2 className="mt-6 font-serif text-3xl font-semibold leading-tight text-purple-deep">
              From learning to doing.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              Satu akun untuk belajar berjenjang, berlatih dengan kuis, mengelola usaha, dan memantau perkembangan — semuanya
              tercatat pada akunmu.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink/80">
              {['Materi SD hingga mahasiswa', 'Business Academy 11 bab', 'Pembukuan & kalkulator HPP', 'Data terpisah per mode'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple" aria-hidden />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
          <p className="text-xs text-ink/55">© {new Date().getFullYear()} LearnyBee</p>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center justify-between p-5 lg:hidden">
            <Logo />
          </div>
          <div className="flex flex-1 items-center justify-center px-4 py-6 sm:px-8">
            <div className="w-full max-w-md">{children}</div>
          </div>
          <div className="px-5 pb-6 text-center">
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/60 hover:text-purple">
              <ArrowLeft className="h-3 w-3 flip" aria-hidden />
              Kembali ke beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
