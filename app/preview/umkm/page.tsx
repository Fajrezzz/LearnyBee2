import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Calculator, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { PreviewShell } from '@/components/marketing/PreviewShell';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/student/StatCard';
import { LedgerChart } from '@/components/umkm/LedgerChart';
import { DEMO_LEDGER } from '@/lib/content/demo';
import { formatDate, formatIDR } from '@/lib/utils';
import { DEFAULT_LANG, isLang } from '@/lib/i18n/config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Preview Dashboard UMKM', path: '/preview/umkm' });

export default async function PreviewUmkmPage() {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('lb_lang')?.value;
  const lang = isLang(cookieLang) ? cookieLang : DEFAULT_LANG;
  const income = DEMO_LEDGER.filter((e) => e.kind === 'income').reduce((s, e) => s + e.amount, 0);
  const expense = DEMO_LEDGER.filter((e) => e.kind === 'expense').reduce((s, e) => s + e.amount, 0);
  const profit = income - expense;

  return (
    <PreviewShell
      title="Dashboard UMKM"
      description="Contoh tampilan ringkasan pembukuan, grafik transaksi, dan perhitungan HPP. Nama usaha serta angka di bawah adalah contoh."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Pemasukan (contoh)" value={formatIDR(income)} hint="Contoh" tone="white" icon={<TrendingUp className="h-4 w-4 text-emerald-600" aria-hidden />} />
        <StatCard label="Pengeluaran (contoh)" value={formatIDR(expense)} hint="Contoh" tone="white" icon={<TrendingDown className="h-4 w-4 text-rose-500" aria-hidden />} />
        <StatCard label="Keuntungan (contoh)" value={formatIDR(profit)} hint="Contoh" tone="purple" icon={<Wallet className="h-4 w-4" aria-hidden />} />
        <StatCard label="HPP per unit (contoh)" value={formatIDR(2200)} hint="Dimsum ayam" tone="honey" icon={<Calculator className="h-4 w-4 text-[#7a5a00]" aria-hidden />} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Grafik transaksi 30 hari</h2>
          <p className="text-[0.68rem] text-ink/50">Contoh Tampilan</p>
          <div className="mt-3">
            <LedgerChart entries={DEMO_LEDGER} />
          </div>
        </Card>
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Catatan terakhir</h2>
          <p className="text-[0.68rem] text-ink/50">Contoh Tampilan</p>
          <ul className="mt-2 divide-y divide-line">
            {DEMO_LEDGER.slice(0, 5).map((entry) => (
              <li key={entry.id} className="flex items-center justify-between gap-2 py-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-purple-deep">{entry.note}</p>
                  <p className="text-[0.65rem] text-ink/55">
                    {entry.category} · {formatDate(entry.entry_date, lang)}
                  </p>
                </div>
                <span className={`shrink-0 text-xs font-bold ${entry.kind === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {entry.kind === 'income' ? '+' : '−'}
                  {formatIDR(entry.amount)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="card-pad mt-4">
        <h2 className="font-sans text-sm font-bold text-purple-deep">Contoh perhitungan HPP</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[300px] text-left text-xs sm:min-w-[380px]">
            <thead>
              <tr className="text-[0.6rem] uppercase tracking-wider text-ink/50">
                <th className="pb-2 font-bold">Komponen</th>
                <th className="pb-2 text-right font-bold">Nilai (contoh)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Bahan baku (1 batch 40 pcs)', 38000],
                ['Tenaga kerja', 30000],
                ['Operasional (gas, listrik)', 12000],
                ['Kemasan', 8000],
                ['Total biaya batch', 88000],
              ].map(([label, value]) => (
                <tr key={String(label)}>
                  <td className="py-1.5 text-ink/75">{label}</td>
                  <td className="py-1.5 text-right font-semibold text-purple-deep">{formatIDR(Number(value))}</td>
                </tr>
              ))}
              <tr className="bg-lavender/40">
                <td className="py-2 font-bold text-purple-deep">HPP per unit (÷40)</td>
                <td className="py-2 text-right font-bold text-purple-deep">{formatIDR(2200)}</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-[#6b4f00]">Saran harga jual (margin 45%)</td>
                <td className="py-2 text-right font-bold text-[#6b4f00]">{formatIDR(4000)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </PreviewShell>
  );
}
