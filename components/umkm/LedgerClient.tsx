'use client';
import { useMemo, useState } from 'react';
import { Check, Filter, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { EmptyState, Alert } from '@/components/ui/Feedback';
import { createClient } from '@/lib/supabase/client';
import { ledgerSchema, zodErrors } from '@/lib/validation';
import { formatDate, formatIDR, todayISO } from '@/lib/utils';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import type { LedgerEntry } from '@/lib/types';

const INCOME_CATEGORIES = ['Penjualan', 'Jasa', 'Modal masuk', 'Pendapatan lain'];
const EXPENSE_CATEGORIES = ['Bahan baku', 'Operasional', 'Gaji', 'Pemasaran', 'Peralatan', 'Sewa', 'Pengeluaran lain'];

type FormState = {
  id?: string;
  kind: 'income' | 'expense';
  amount: string;
  category: string;
  note: string;
  entry_date: string;
};

const blankForm = (kind: 'income' | 'expense' = 'income'): FormState => ({
  kind,
  amount: '',
  category: kind === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0],
  note: '',
  entry_date: todayISO(),
});

export function LedgerClient({ initial }: { initial: LedgerEntry[] }) {
  const { lang } = useLanguage();
  const [entries, setEntries] = useState<LedgerEntry[]>(initial);
  const [form, setForm] = useState<FormState | null>(null);
  const [filterKind, setFilterKind] = useState<'all' | 'income' | 'expense'>('all');
  const [search, setSearch] = useState('');
  const [month, setMonth] = useState('');
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<LedgerEntry | null>(null);

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      if (filterKind !== 'all' && entry.kind !== filterKind) return false;
      if (month && !entry.entry_date.startsWith(month)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!`${entry.note ?? ''} ${entry.category}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [entries, filterKind, month, search]);

  const totals = useMemo(() => {
    const income = filtered.filter((e) => e.kind === 'income').reduce((s, e) => s + Number(e.amount), 0);
    const expense = filtered.filter((e) => e.kind === 'expense').reduce((s, e) => s + Number(e.amount), 0);
    return { income, expense, profit: income - expense };
  }, [filtered]);

  async function save() {
    if (!form) return;
    const payload = {
      kind: form.kind,
      amount: Number(form.amount.replace(/[^0-9.]/g, '')),
      category: form.category,
      note: form.note,
      entry_date: form.entry_date,
    };
    const parsed = ledgerSchema.safeParse(payload);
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
      setBanner({ tone: 'error', text: 'Sesi berakhir. Muat ulang halaman lalu masuk kembali.' });
      return;
    }
    if (form.id) {
      const { data, error } = await supabase
        .from('ledger_entries')
        .update(parsed.data)
        .eq('id', form.id)
        .select()
        .maybeSingle();
      setBusy(false);
      if (error) {
        setBanner({ tone: 'error', text: `Gagal memperbarui: ${error.message}` });
        return;
      }
      setEntries((prev) => prev.map((e) => (e.id === form.id ? (data as LedgerEntry) : e)).sort((a, b) => b.entry_date.localeCompare(a.entry_date)));
      setForm(null);
      setBanner({ tone: 'success', text: 'Transaksi diperbarui.' });
      return;
    }
    const { data, error } = await supabase
      .from('ledger_entries')
      .insert({ ...parsed.data, user_id: authUser.user.id })
      .select()
      .maybeSingle();
    setBusy(false);
    if (error) {
      setBanner({ tone: 'error', text: `Gagal menyimpan: ${error.message}` });
      return;
    }
    if (data) setEntries((prev) => [data as LedgerEntry, ...prev].sort((a, b) => b.entry_date.localeCompare(a.entry_date)));
    setForm(null);
    setBanner({ tone: 'success', text: 'Transaksi tersimpan.' });
  }

  async function remove(entry: LedgerEntry) {
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.from('ledger_entries').delete().eq('id', entry.id);
    setBusy(false);
    setConfirmDelete(null);
    if (error) {
      setBanner({ tone: 'error', text: `Gagal menghapus: ${error.message}` });
      return;
    }
    setEntries((prev) => prev.filter((e) => e.id !== entry.id));
    setBanner({ tone: 'success', text: 'Transaksi dihapus.' });
  }

  const categories = form?.kind === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="h-serif-lg">Pembukuan</h1>
          <p className="lead mt-1 max-w-xl">
            Catat pemasukan dan pengeluaran usaha. Keuntungan dihitung otomatis sebagai pemasukan − pengeluaran.
          </p>
        </div>
        <Button onClick={() => setForm(blankForm())}>
          <Plus className="h-4 w-4" aria-hidden /> Tambah transaksi
        </Button>
      </div>

      {banner && <Alert tone={banner.tone}>{banner.text}</Alert>}

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="card-pad">
          <p className="label">Pemasukan</p>
          <p className="mt-1 font-serif text-xl font-semibold text-emerald-600">{formatIDR(totals.income)}</p>
        </Card>
        <Card className="card-pad">
          <p className="label">Pengeluaran</p>
          <p className="mt-1 font-serif text-xl font-semibold text-rose-500">{formatIDR(totals.expense)}</p>
        </Card>
        <Card className={`card-pad ${totals.profit >= 0 ? 'bg-purple text-white' : 'bg-honey/40'}`}>
          <p className={`label ${totals.profit >= 0 ? 'text-white/70' : ''}`}>Keuntungan</p>
          <p className="mt-1 font-serif text-xl font-semibold">{formatIDR(totals.profit)}</p>
        </Card>
      </div>

      <Card className="card-pad">
        <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
          <Input
            placeholder="Cari catatan atau kategori…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari transaksi"
          />
          <Select value={filterKind} onChange={(e) => setFilterKind(e.target.value as any)} aria-label="Filter jenis">
            <option value="all">Semua jenis</option>
            <option value="income">Pemasukan</option>
            <option value="expense">Pengeluaran</option>
          </Select>
          <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Filter bulan" />
        </div>

        <div className="mt-4">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Filter className="h-6 w-6" aria-hidden />}
              title={entries.length === 0 ? 'Belum ada transaksi' : 'Tidak ada transaksi yang cocok'}
              description={
                entries.length === 0
                  ? 'Tambahkan pemasukan atau pengeluaran pertama. Semua data tersimpan di akunmu.'
                  : 'Ubah filter jenis atau bulan, atau kosongkan kata kunci pencarian.'
              }
              action={
                entries.length === 0 ? (
                  <Button size="sm" onClick={() => setForm(blankForm())}>
                    Tambah transaksi
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-xs sm:min-w-[560px] sm:text-sm">
                <thead>
                  <tr className="text-[0.62rem] uppercase tracking-wider text-ink/50">
                    <th className="pb-2 font-bold">Tanggal</th>
                    <th className="pb-2 font-bold">Keterangan</th>
                    <th className="pb-2 font-bold">Kategori</th>
                    <th className="pb-2 text-right font-bold">Nominal</th>
                    <th className="pb-2 text-right font-bold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.map((entry) => (
                    <tr key={entry.id} className="align-middle">
                      <td className="py-2.5 pr-2 text-xs text-ink/70">{formatDate(entry.entry_date, lang)}</td>
                      <td className="py-2.5 pr-2">
                        <span className="block text-xs font-semibold text-purple-deep">{entry.note || '—'}</span>
                        <span className={`text-[0.65rem] font-bold ${entry.kind === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
                          {entry.kind === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                        </span>
                      </td>
                      <td className="py-2.5 pr-2 text-xs text-ink/70">{entry.category}</td>
                      <td className={`py-2.5 text-right text-xs font-bold ${entry.kind === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
                        {entry.kind === 'income' ? '+' : '−'}
                        {formatIDR(Number(entry.amount))}
                      </td>
                      <td className="py-2.5 text-right">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setForm({
                                id: entry.id,
                                kind: entry.kind,
                                amount: String(Number(entry.amount)),
                                category: entry.category,
                                note: entry.note ?? '',
                                entry_date: entry.entry_date,
                              })
                            }
                            className="rounded-lg p-1.5 text-purple hover:bg-lavender"
                            aria-label={`Ubah transaksi ${entry.note || entry.category}`}
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(entry)}
                            className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                            aria-label={`Hapus transaksi ${entry.note || entry.category}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>

      <Modal open={!!form} onClose={() => setForm(null)} title={form?.id ? 'Ubah transaksi' : 'Tambah transaksi'}>
        {form && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(['income', 'expense'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setForm({ ...form, kind, category: kind === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0] })}
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                    form.kind === kind ? 'border-purple bg-lavender text-purple-deep' : 'border-line text-ink/60 hover:border-purple/30'
                  }`}
                >
                  {kind === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                </button>
              ))}
            </div>
            <Field label="Nominal (Rp)" error={errors.amount} required>
              <Input
                inputMode="numeric"
                placeholder="Contoh: 250000"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/[^0-9]/g, '') })}
                error={!!errors.amount}
              />
            </Field>
            {form.amount && <p className="-mt-1 text-xs text-ink/60">{formatIDR(Number(form.amount))}</p>}
            <Field label="Kategori" error={errors.category} required>
              <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Tanggal" error={errors.entry_date} required>
              <Input type="date" value={form.entry_date} onChange={(e) => setForm({ ...form, entry_date: e.target.value })} />
            </Field>
            <Field label="Catatan" error={errors.note} hint="Opsional, misalnya nama pelanggan atau rincian belanja.">
              <Textarea
                rows={2}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="Contoh: Penjualan 20 porsi dimsum"
              />
            </Field>
            <div className="flex justify-end gap-2 pt-1">
              <Button variant="ghost" onClick={() => setForm(null)}>
                <X className="h-4 w-4" aria-hidden /> Batal
              </Button>
              <Button onClick={save} loading={busy}>
                {!busy && <Check className="h-4 w-4" aria-hidden />} {busy ? 'Menyimpan…' : 'Simpan'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Hapus transaksi?">
        {confirmDelete && (
          <div className="space-y-4">
            <p className="text-sm text-ink/75">
              Transaksi <strong>{confirmDelete.note || confirmDelete.category}</strong> sebesar {formatIDR(Number(confirmDelete.amount))} akan dihapus
              permanen. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirmDelete(null)}>
                Batal
              </Button>
              <Button variant="danger" onClick={() => remove(confirmDelete)} disabled={busy}>
                Hapus
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
