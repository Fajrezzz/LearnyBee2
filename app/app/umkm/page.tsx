import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { ArrowRight, Calculator, Lightbulb, Plus, Store, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { requireMode } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { Pill } from '@/components/ui/Badges';
import { StatCard } from '@/components/student/StatCard';
import { LedgerChart } from '@/components/umkm/LedgerChart';
import { BeeArt } from '@/components/marketing/BeeArt';
import { formatDate, formatIDR } from '@/lib/utils';
import { DEFAULT_LANG, isLang } from '@/lib/i18n/config';
import type { LedgerEntry } from '@/lib/types';

export const metadata: Metadata = { title: 'Dashboard UMKM' };

export default async function UmkmDashboard() {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lb_lang')?.value;
  const lang = isLang(cookieLang) ? cookieLang : DEFAULT_LANG;
  const { supabase, user, profile } = await requireMode('umkm');

  const [{ data: entries }, { data: hpp }, { data: favorites }] = await Promise.all([
    supabase.from('ledger_entries').select('*').eq('user_id', user.id).order('entry_date', { ascending: false }).limit(300),
    supabase.from('hpp_calculations').select('id, product_name, result, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3),
    supabase.from('idea_favorites').select('idea_slug').eq('user_id', user.id),
  ]);

  const list = (entries as LedgerEntry[]) ?? [];
  const income = list.filter((e) => e.kind === 'income').reduce((sum, e) => sum + Number(e.amount), 0);
  const expense = list.filter((e) => e.kind === 'expense').reduce((sum, e) => sum + Number(e.amount), 0);
  const profit = income - expense;
  const firstName = (profile.full_name || 'Sahabat LearnyBee').split(' ')[0];
  const recent = list.slice(0, 5);
  const hasData = list.length > 0;

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden border-none bg-gradient-to-br from-honey/30 via-white to-lavender">
        <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
          <div>
            <Pill tone="white">
              <Store className="h-3.5 w-3.5 text-purple" aria-hidden />
              Dashboard UMKM
            </Pill>
            <h1 className="mt-3 font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-tight text-purple-deep">
              Halo, {firstName}! 👋
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/80">
              {hasData
                ? `Usahamu${profile.business_name ? ` ${profile.business_name}` : ''} memiliki ${list.length} transaksi tercatat. Laba saat ini ${formatIDR(profit)}.`
                : 'Belum ada transaksi tercatat. Mulai dengan mencatat satu pemasukan atau pengeluaran hari ini agar grafik dan laba dapat dihitung.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/app/umkm/ledger" className="inline-flex items-center gap-1.5 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark">
                <Plus className="h-4 w-4" aria-hidden /> Catat transaksi
              </Link>
              <Link href="/app/umkm/hpp" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-purple-deep hover:border-purple/40">
                <Calculator className="h-4 w-4" aria-hidden /> Hitung HPP
              </Link>
            </div>
          </div>
          <div className="mx-auto w-32 sm:w-40">
            <BeeArt size={200} />
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total pemasukan" value={formatIDR(income)} hint={`${list.filter((e) => e.kind === 'income').length} transaksi`} tone="white" icon={<TrendingUp className="h-4 w-4 text-emerald-600" aria-hidden />} />
        <StatCard label="Total pengeluaran" value={formatIDR(expense)} hint={`${list.filter((e) => e.kind === 'expense').length} transaksi`} tone="white" icon={<TrendingDown className="h-4 w-4 text-rose-500" aria-hidden />} />
        <StatCard label="Keuntungan" value={formatIDR(profit)} hint="Pemasukan − pengeluaran" tone={profit >= 0 ? 'purple' : 'honey'} icon={<Wallet className="h-4 w-4" aria-hidden />} />
        <StatCard label="HPP tersimpan" value={(hpp ?? []).length} hint="Perhitungan terakhir" tone="honey" icon={<Calculator className="h-4 w-4 text-[#7a5a00]" aria-hidden />} />
      </div>

      {!hasData && (
        <Card className="border-dashed border-honey/60 bg-honey/10 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="pill bg-honey/40 text-[#6b4f00]">Contoh Tampilan</span>
            <p className="text-xs leading-relaxed text-ink/75">
              Kartu di atas menampilkan angka nyata dari akunmu (saat ini nol karena belum ada transaksi). Contoh data tidak disisipkan
              otomatis agar kamu tidak salah mengira angka contoh sebagai data usaha.
            </p>
          </div>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="card-pad">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-sans text-base font-bold text-purple-deep">Grafik transaksi</h2>
              <p className="text-xs text-ink/60">30 hari terakhir dari pembukuan akunmu</p>
            </div>
            <Link href="/app/umkm/ledger" className="text-xs font-semibold text-purple hover:underline">
              Kelola pembukuan
            </Link>
          </div>
          <div className="mt-4">
            <LedgerChart entries={list} />
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Aktivitas terakhir</h2>
            {recent.length === 0 ? (
              <p className="mt-2 text-xs leading-relaxed text-ink/60">Belum ada transaksi. Catat transaksi pertamamu di Pembukuan.</p>
            ) : (
              <ul className="mt-2 divide-y divide-line">
                {recent.map((entry) => (
                  <li key={entry.id} className="flex items-center justify-between gap-2 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-purple-deep">{entry.note || entry.category}</p>
                      <p className="text-[0.65rem] text-ink/55">
                        {entry.category} · {formatDate(entry.entry_date, lang)}
                      </p>
                    </div>
                    <span className={`shrink-0 text-xs font-bold ${entry.kind === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {entry.kind === 'income' ? '+' : '−'}
                      {formatIDR(Number(entry.amount))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="card-pad">
            <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
              <Lightbulb className="h-4 w-4 text-honey-deep" aria-hidden /> Ide favorit
            </h2>
            {(favorites ?? []).length === 0 ? (
              <p className="mt-2 text-xs leading-relaxed text-ink/60">
                Belum ada ide favorit. Telusuri{' '}
                <Link href="/app/umkm/ideas" className="font-semibold text-purple hover:underline">
                  Ide Bisnis
                </Link>{' '}
                dan tandai ide yang ingin kamu jalankan.
              </p>
            ) : (
              <ul className="mt-2 space-y-1">
                {(favorites ?? []).map((favorite: any) => (
                  <li key={favorite.idea_slug}>
                    <Link href={`/app/umkm/ideas/${favorite.idea_slug}`} className="flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-xs font-semibold text-purple-deep hover:bg-lavender">
                      {favorite.idea_slug.replace(/-/g, ' ')}
                      <ArrowRight className="h-3 w-3 flip" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      {(hpp ?? []).length > 0 && (
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Perhitungan HPP terakhir</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {(hpp ?? []).map((item: any) => (
              <li key={item.id} className="rounded-2xl border border-line p-3">
                <p className="text-sm font-semibold text-purple-deep">{item.product_name || 'Produk tanpa nama'}</p>
                <p className="mt-1 text-xs text-ink/65">HPP/unit: {formatIDR(Number(item.result?.hppPerUnit ?? 0))}</p>
                <p className="text-xs text-ink/65">Harga saran: {formatIDR(Number(item.result?.suggestedPrice ?? 0))}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
