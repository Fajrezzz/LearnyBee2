'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calculator, Check, ChefHat, Heart, ListChecks, Receipt, Sparkles, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { Alert } from '@/components/ui/Feedback';
import { Pill } from '@/components/ui/Badges';
import { createClient } from '@/lib/supabase/client';
import { ledgerSchema, zodErrors } from '@/lib/validation';
import { formatIDR, todayISO } from '@/lib/utils';
import type { Idea } from '@/lib/content/ideas';

export function IdeaDetail({
  idea,
  isFavorite,
  ingredientTotal,
  hppPerUnit,
  suggestedPrice,
}: {
  idea: Idea;
  isFavorite: boolean;
  ingredientTotal: number;
  hppPerUnit: number;
  suggestedPrice: number;
}) {
  const router = useRouter();
  const [fav, setFav] = useState(isFavorite);
  const [ledgerOpen, setLedgerOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    amount: String(ingredientTotal),
    category: 'Bahan baku',
    note: `Belanja bahan ${idea.name}`,
    entry_date: todayISO(),
    kind: 'expense' as 'income' | 'expense',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);

  async function toggleFav() {
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) return;
    const next = !fav;
    setFav(next);
    if (next) {
      const { error } = await supabase.from('idea_favorites').insert({ user_id: authUser.user.id, idea_slug: idea.slug });
      if (error) setFav(false);
    } else {
      const { error } = await supabase.from('idea_favorites').delete().eq('user_id', authUser.user.id).eq('idea_slug', idea.slug);
      if (error) setFav(true);
    }
  }

  async function saveLedger() {
    const parsed = ledgerSchema.safeParse({
      kind: form.kind,
      amount: Number(form.amount.replace(/[^0-9]/g, '')),
      category: form.category,
      note: form.note,
      entry_date: form.entry_date,
    });
    if (!parsed.success) {
      setErrors(zodErrors(parsed.error));
      return;
    }
    setErrors({});
    setBusy(true);
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) {
      setBusy(false);
      setNote({ tone: 'error', text: 'Sesi berakhir. Muat ulang halaman lalu masuk kembali.' });
      return;
    }
    const { error } = await supabase.from('ledger_entries').insert({ ...parsed.data, user_id: authUser.user.id });
    setBusy(false);
    if (error) {
      setNote({ tone: 'error', text: `Gagal menyimpan ke pembukuan: ${error.message}` });
      return;
    }
    setLedgerOpen(false);
    setNote({ tone: 'success', text: `Belanja "${form.note}" tersimpan di Pembukuan (${formatIDR(Number(form.amount))}).` });
    // Keep the ledger/dashboard server components in sync with the new entry.
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <Link href="/app/umkm/ideas" className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple hover:underline">
        <ArrowLeft className="h-3.5 w-3.5 flip" aria-hidden /> Semua ide bisnis
      </Link>

      <Card className="card-pad">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <Pill tone="lavender">
              {idea.category} · {idea.subcategory}
            </Pill>
            <h1 className="mt-2 h-serif-lg">{idea.name}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/75">{idea.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="pill bg-white text-ink/60">Modal awal ≈{formatIDR(idea.capital)}</span>
              <span className="pill bg-honey/40 text-[#6b4f00]">Margin ≈{idea.margin}%</span>
              <span className="pill bg-white text-ink/60">{idea.difficulty}</span>
              {idea.tags.map((tag) => (
                <span key={tag} className="pill bg-lavender/60 text-purple-deep">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={toggleFav}
            aria-pressed={fav}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              fav ? 'border-rose-200 bg-rose-50 text-rose-500' : 'border-line bg-white text-ink/60 hover:border-purple/40'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-current' : ''}`} aria-hidden /> {fav ? 'Tersimpan' : 'Simpan ide'}
          </button>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <Link
            href={`/app/umkm/hpp?idea=${idea.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-dark"
          >
            <Calculator className="h-4 w-4" aria-hidden /> Hitung HPP
          </Link>
          <Button variant="honey" onClick={() => setLedgerOpen(true)}>
            <Receipt className="h-4 w-4" aria-hidden /> Catat di Pembukuan
          </Button>
        </div>
        {note && (
          <div className="mt-3">
            <Alert tone={note.tone}>{note.text}</Alert>
          </div>
        )}
      </Card>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="card-pad">
          <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
            <ChefHat className="h-4 w-4 text-purple" aria-hidden /> {idea.detail.recipe ? 'Resep dan bahan' : 'Rincian bahan dan biaya'}
          </h2>
          {idea.detail.recipe && <p className="mt-1 text-xs leading-relaxed text-ink/65">{idea.detail.recipe}</p>}
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[320px] text-left text-xs">
              <thead>
                <tr className="text-[0.6rem] uppercase tracking-wider text-ink/50">
                  <th className="pb-1.5 font-bold">Bahan / komponen</th>
                  <th className="pb-1.5 font-bold">Jumlah</th>
                  <th className="pb-1.5 text-right font-bold">Harga</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {idea.detail.ingredients.map((ing) => (
                  <tr key={ing.name}>
                    <td className="py-1.5 pr-2 text-ink/80">{ing.name}</td>
                    <td className="py-1.5 pr-2 text-ink/60">{ing.qty}</td>
                    <td className="py-1.5 text-right font-semibold text-purple-deep">{formatIDR(ing.price)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2} className="pt-2 text-[0.68rem] font-bold uppercase tracking-wider text-ink/50">
                    Total bahan
                  </td>
                  <td className="pt-2 text-right font-bold text-purple-deep">{formatIDR(ingredientTotal)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-2xl bg-lavender/50 p-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-wider text-ink/50">Estimasi HPP/unit</p>
              <p className="mt-0.5 font-serif text-lg font-semibold text-purple-deep">{formatIDR(hppPerUnit)}</p>
              <p className="text-[0.65rem] text-ink/55">{idea.detail.defaults.productCount} unit per batch</p>
            </div>
            <div className="rounded-2xl bg-honey/25 p-3">
              <p className="text-[0.6rem] font-bold uppercase tracking-wider text-[#7a5a00]">Saran harga jual</p>
              <p className="mt-0.5 font-serif text-lg font-semibold text-[#6b4f00]">{formatIDR(suggestedPrice)}</p>
              <p className="text-[0.65rem] text-[#7a5a00]/80">Margin {idea.detail.defaults.marginPercent}%</p>
            </div>
          </div>
          <p className="mt-2 text-[0.65rem] leading-relaxed text-ink/50">
            Estimasi dihitung dari harga bahan contoh dan biaya tenaga kerja serta operasional bawaan ide ini. Sesuaikan dengan harga pasar di
            kotamu melalui kalkulator HPP.
          </p>
        </Card>

        <div className="space-y-4">
          <Card className="card-pad">
            <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
              <ListChecks className="h-4 w-4 text-purple" aria-hidden /> Langkah eksekusi
            </h2>
            <ol className="mt-2 space-y-2">
              {idea.detail.steps.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple text-[0.65rem] font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-ink/75">{step}</p>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="card-pad">
            <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
              <Sparkles className="h-4 w-4 text-honey-deep" aria-hidden /> Modal dan peralatan awal
            </h2>
            <ul className="mt-2 space-y-1.5">
              {idea.detail.starting.map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-relaxed text-ink/75">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Tips penjualan</h2>
            <ul className="mt-2 space-y-1.5">
              {idea.detail.sellingTips.map((tip) => (
                <li key={tip} className="rounded-xl bg-lavender/40 p-2 text-xs leading-relaxed text-purple-deep">
                  {tip}
                </li>
              ))}
            </ul>
            <Link href="/app/umkm/tips" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline">
              Pelajari strategi pemasaran <ArrowRight className="h-3 w-3 flip" aria-hidden />
            </Link>
          </Card>
        </div>
      </div>

      <Modal open={ledgerOpen} onClose={() => setLedgerOpen(false)} title="Catat di Pembukuan">
        <div className="space-y-3">
          <p className="text-xs leading-relaxed text-ink/65">
            Biaya bahan untuk <strong>{idea.name}</strong> sebesar {formatIDR(ingredientTotal)} akan dicatat sebagai pengeluaran. Kamu bisa
            mengubah nominalnya bila harga belanjamu berbeda.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(['expense', 'income'] as const).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setForm({ ...form, kind })}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                  form.kind === kind ? 'border-purple bg-lavender text-purple-deep' : 'border-line text-ink/60'
                }`}
              >
                {kind === 'expense' ? 'Pengeluaran' : 'Pemasukan'}
              </button>
            ))}
          </div>
          <Field label="Nominal (Rp)" error={errors.amount} required>
            <Input
              inputMode="numeric"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/[^0-9]/g, '') })}
              error={!!errors.amount}
            />
          </Field>
          <Field label="Kategori" error={errors.category} required>
            <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['Bahan baku', 'Operasional', 'Pemasaran', 'Peralatan', 'Penjualan'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Tanggal" error={errors.entry_date} required>
            <Input type="date" value={form.entry_date} onChange={(e) => setForm({ ...form, entry_date: e.target.value })} />
          </Field>
          <Field label="Catatan" error={errors.note}>
            <Input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </Field>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setLedgerOpen(false)}>
              <X className="h-4 w-4" aria-hidden /> Batal
            </Button>
            <Button onClick={saveLedger} loading={busy}>
              {!busy && <Check className="h-4 w-4" aria-hidden />} Simpan ke pembukuan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
