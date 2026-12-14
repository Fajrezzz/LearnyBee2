'use client';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Brain,
  ChartLine,
  Gamepad2,
  GraduationCap,
  Lightbulb,
  LineChart,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Calculator,
  Wallet,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { BeeArt, HoneyUnderline, Sparkle } from '@/components/marketing/BeeArt';
import { FAQS } from '@/lib/site';
import { allLessons } from '@/lib/content/curriculum';
import { ACADEMY } from '@/lib/content/academy';
import { UTBK_SUBTESTS } from '@/lib/content/tryout';

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-lavender/80 blur-2xl" />
        <div className="absolute -left-32 top-40 h-72 w-72 rounded-full bg-honey/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-lavender/60 blur-3xl" />
      </div>
      <div className="container-page relative grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-20">
        <div className="animate-fadeUp">
          <Pill tone="honey" className="mb-5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {t('hero.badge')}
          </Pill>
          <h1 className="h-serif-xl text-balance text-purple-deep">
            {t('hero.title')}
          </h1>
          <div className="mt-2 w-40">
            <HoneyUnderline />
          </div>
          <p className="lead mt-5 max-w-xl text-balance">{t('hero.desc')}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-full bg-purple px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-lift transition hover:bg-purple-dark"
            >
              {t('hero.cta1')}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5 flip" aria-hidden />
            </Link>
            <Link
              href="/#cara-kerja"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-purple-deep shadow-soft transition hover:border-purple/40"
            >
              <PlayCircle className="h-4 w-4 text-purple" aria-hidden />
              {t('hero.cta2')}
            </Link>
          </div>
          <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4">
            {[
              // Counts are derived from the actual content files so the hero
              // never claims more material than the platform ships with.
              { value: String(allLessons().length), label: t('hero.stat1') },
              { value: String(UTBK_SUBTESTS.length), label: t('hero.stat2') },
              { value: String(ACADEMY.length), label: t('hero.stat3') },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl font-semibold text-purple-deep sm:text-3xl">{stat.value}</dt>
                <dd className="mt-0.5 text-[0.7rem] font-semibold uppercase leading-tight tracking-wider text-ink/60">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div className="absolute inset-6 rounded-[50%] bg-lavender/70 blur-2xl" aria-hidden />
          <div className="relative animate-float">
            <BeeArt priority size={560} className="drop-shadow-xl" />
          </div>
          <div className="absolute -left-1 top-8 hidden animate-fadeUp rounded-2xl bg-white px-3.5 py-2.5 shadow-card ring-1 ring-line sm:flex sm:items-center sm:gap-2">
            <Lightbulb className="h-4 w-4 text-honey-deep" aria-hidden />
            <span className="text-xs font-semibold text-purple-deep">Belajar interaktif</span>
          </div>
          <div className="absolute -right-1 top-1/3 hidden animate-fadeUp rounded-2xl bg-white px-3.5 py-2.5 shadow-card ring-1 ring-line sm:flex sm:items-center sm:gap-2">
            <LineChart className="h-4 w-4 text-purple" aria-hidden />
            <span className="text-xs font-semibold text-purple-deep">Tingkatkan skill</span>
          </div>
          <div className="absolute bottom-10 left-0 hidden animate-fadeUp rounded-2xl bg-white px-3.5 py-2.5 shadow-card ring-1 ring-line sm:flex sm:items-center sm:gap-2">
            <Store className="h-4 w-4 text-purple" aria-hidden />
            <span className="text-xs font-semibold text-purple-deep">Kembangkan bisnis</span>
          </div>
          <Sparkle className="absolute right-10 top-4 animate-wiggle" />
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [
    { icon: BookOpen, title: 'Belajar interaktif', desc: 'Materi berjenjang untuk semua' },
    { icon: Sparkles, title: 'Fitur lengkap', desc: 'Kuis, planner, dan timer' },
    { icon: ShieldCheck, title: 'Aman & terpercaya', desc: 'Setiap data terisolasi per akun' },
    { icon: ChartLine, title: 'Dukung pertumbuhan', desc: 'Pendidikan dan bisnis' },
  ];
  return (
    <div className="container-page">
      <div className="grid gap-4 rounded-4xl border border-line bg-white/80 p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-4 lg:p-5">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3 rounded-2xl px-2 py-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lavender text-purple">
              <Icon className="h-4.5 w-4.5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold text-purple-deep">{title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/70">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProgramSection() {
  const { t } = useLanguage();
  return (
    <section id="program" className="container-page py-16 lg:py-24">
      <SectionHeading
        eyebrow={<Pill tone="honey">{t('section.programs.badge')}</Pill>}
        title={t('section.programs.title')}
        description={t('section.programs.desc')}
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Link href="/register?mode=student" className="group block">
          <Card className="h-full overflow-hidden transition group-hover:-translate-y-1 group-hover:shadow-lift">
            <div className="grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center lg:p-8">
              <div>
                <span className="pill bg-lavender text-purple-deep">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden /> SD · SMP · SMA · UTBK · Mahasiswa
                </span>
                <h3 className="h-serif-md mt-4">{t('program.student.title')}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{t('program.student.desc')}</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-purple-dark">
                  Pilih Sekarang
                  <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
                </span>
              </div>
              <div className="mx-auto w-32 shrink-0 rounded-3xl bg-lavender/60 p-2 sm:w-36">
                <BeeArt size={200} />
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/register?mode=umkm" className="group block">
          <Card className="h-full overflow-hidden transition group-hover:-translate-y-1 group-hover:shadow-lift">
            <div className="grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center lg:p-8">
              <div>
                <span className="pill bg-honey/25 text-[#7a5a00]">
                  <Store className="h-3.5 w-3.5" aria-hidden /> UMKM & Wirausaha
                </span>
                <h3 className="h-serif-md mt-4">{t('program.umkm.title')}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{t('program.umkm.desc')}</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-purple-dark">
                  Pilih Sekarang
                  <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
                </span>
              </div>
              <div className="mx-auto grid w-32 shrink-0 place-items-center gap-2 rounded-3xl bg-honey/20 p-4 sm:w-36">
                <Store className="h-14 w-14 text-purple" aria-hidden />
                <div className="flex gap-1">
                  <Wallet className="h-4 w-4 text-purple" aria-hidden />
                  <Calculator className="h-4 w-4 text-purple" aria-hidden />
                  <Brain className="h-4 w-4 text-purple" aria-hidden />
                </div>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </section>
  );
}

export function FeatureSection() {
  const { t } = useLanguage();
  const features = [
    { icon: BookOpen, title: 'Materi Interaktif', desc: 'Materi berjenjang dari SD hingga mahasiswa dengan latihan, pembahasan, dan progress tersimpan.' },
    { icon: Gamepad2, title: 'Quiz Seru', desc: 'Kuis dengan timer, bonus kecepatan, streak, dan pembahasan tiap soal berdasarkan jawabanmu.' },
    { icon: ChartLine, title: 'Analisis & Tracking', desc: 'Grafik progress, riwayat nilai, dan analisis enam subtes UTBK dari latihan yang benar-benar kamu kerjakan.' },
    { icon: Sparkles, title: 'Tutor AI Bee', desc: 'Penjelasan bertahap sesuai jenjang, dengan keterbatasan yang dijelaskan secara terbuka.' },
    { icon: GraduationCap, title: 'Business Academy', desc: '11 bab lengkap dengan ringkasan, studi kasus LearnyBee, latihan, kuis, simulasi, dan label RPS.' },
    { icon: Wallet, title: 'Pembukuan UMKM', desc: 'Catat pemasukan dan pengeluaran, lihat laba, dan pantau grafik transaksi usaha.' },
  ];
  return (
    <section id="fitur" className="relative overflow-hidden bg-white/60 py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={<Pill tone="lavender"><Sparkles className="h-3.5 w-3.5" aria-hidden /> Fitur LearnyBee</Pill>}
          title={t('section.features.title')}
          description={t('section.features.desc')}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="card-pad transition hover:-translate-y-1 hover:shadow-lift">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lavender text-purple">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-sans text-base font-bold text-purple-deep">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhySection() {
  const { t } = useLanguage();
  const reasons = [
    { title: 'Satu platform, dua jalur', desc: 'Pelajar dan pelaku UMKM mendapat pengalaman yang dirancang khusus, bukan satu template yang dipaksakan.' },
    { title: 'Data dipisahkan dengan ketat', desc: 'Mode Pelajar tidak dapat membuka data UMKM dan sebaliknya. Pembatasan dilakukan di server, bukan hanya menu.' },
    { title: 'Jujur soal keterbatasan', desc: 'Data contoh diberi label, dan integrasi yang belum aktif dijelaskan apa adanya. Tidak ada hasil AI palsu.' },
    { title: 'Belajar sambil menerapkan', desc: 'Setiap materi dilengkapi latihan dan penerapan nyata, sesuai tagline From learning to doing.' },
  ];
  return (
    <section className="container-page py-16 lg:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow={<Pill tone="honey"><Sparkle className="h-3.5 w-3.5" aria-hidden /> Mengapa LearnyBee</Pill>}
            title={t('section.why.title')}
          />
          <div className="mt-6 rounded-3xl bg-lavender/60 p-5">
            <p className="text-sm font-semibold text-purple-deep">From learning to doing.</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              Setiap fitur dirancang agar kamu tidak berhenti di "sudah tahu", tetapi bergerak ke "sudah mencoba".
            </p>
            <Link href="/company" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:text-purple-deep">
              Kenali LearnyBee
              <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((item, index) => (
            <Card key={item.title} className="card-pad">
              <span className="inline-grid h-8 w-8 place-items-center rounded-full bg-purple text-xs font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 font-sans text-sm font-bold text-purple-deep">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useLanguage();
  const steps = [
    { title: 'Buat akun', desc: 'Daftar dengan email dan nama lengkap. Verifikasi sesi disimpan dengan aman.' },
    { title: 'Pilih program', desc: 'Setiap sesi login meminta konfirmasi mode Pelajar atau UMKM.' },
    { title: 'Belajar & berlatih', desc: 'Ikuti materi, kuis, dan latihan sesuai jenjangmu atau pelajari modul bisnis.' },
    { title: 'Terapkan & pantau', desc: 'Catat usaha atau pantau progress belajar. Semua tercatat pada akunmu.' },
  ];
  return (
    <section id="cara-kerja" className="bg-lavender/40 py-16 lg:py-24">
      <div className="container-page">
        <SectionHeading eyebrow={<Pill tone="white">Cara kerja</Pill>} title={t('section.how.title')} />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative rounded-3xl border border-line bg-white p-5 shadow-soft">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-honey/30 font-serif text-lg font-bold text-purple-deep">
                {i + 1}
              </span>
              <h3 className="mt-3 font-sans text-sm font-bold text-purple-deep">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FaqTeaser() {
  const { t } = useLanguage();
  return (
    <section className="container-page py-16 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading align="left" eyebrow={<Pill tone="lavender">FAQ</Pill>} title={t('section.faq.title')} />
          <Link href="/faq" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:text-purple-deep">
            Lihat semua pertanyaan
            <ArrowRight className="h-3.5 w-3.5 flip" aria-hidden />
          </Link>
        </div>
        <div className="space-y-3">
          {FAQS.slice(0, 4).map((faq) => (
            <details key={faq.q} className="group rounded-3xl border border-line bg-white p-5 shadow-soft">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-bold text-purple-deep">
                {faq.q}
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lavender text-purple transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t } = useLanguage();
  return (
    <section className="container-page pb-8">
      <div className="relative overflow-hidden rounded-4xl bg-purple px-6 py-12 text-white sm:px-10 lg:px-16 lg:py-16">
        <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div aria-hidden className="absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-honey/20" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Pill tone="honey" className="mb-4">LearnyBee</Pill>
            <h2 className="font-serif text-[clamp(1.8rem,3.6vw,2.9rem)] font-semibold leading-tight text-white">
              {t('section.cta.title')}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{t('section.cta.desc')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/register" className="rounded-full bg-honey px-6 py-3 text-sm font-bold text-purple-deep transition hover:bg-honey-deep">
                {t('nav.register')}
              </Link>
              <Link href="/preview" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                {t('nav.preview')}
              </Link>
            </div>
          </div>
          <div className="mx-auto w-40 rounded-3xl bg-white/90 p-3 lg:w-48">
            <BeeArt size={220} />
          </div>
        </div>
      </div>
    </section>
  );
}
