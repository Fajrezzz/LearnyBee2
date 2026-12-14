'use client';
import { useEffect, useMemo, useState } from 'react';
import { Calculator, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { createClient } from '@/lib/supabase/client';
import { formatIDR } from '@/lib/utils';
import type { HppResult } from '@/lib/types';

type Material = { name: string; qty: string; unitCost: string };
type Saved = { id: string; product_name: string | null; result: HppResult; created_at: string };

const num = (v: string) => {
  const parsed = Number(String(v).replace(/[^0-9.]/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
};

export function HppClient({
  initialSaved,
  prefill,
}: {
  initialSaved: Saved[];
  prefill?: {
    productName: string;
    materials: Material[];
    batchYield?: number;
    labour?: number;
    overhead?: number;
    margin?: number;
  };
}) {
  const [productName, setProductName] = useState(prefill?.productName ?? '');
  const [materials, setMaterials] = useState<Material[]>(prefill?.materials ?? [{ name: '', qty: '1', unitCost: '' }]);
  const [batchYield, setBatchYield] = useState('1');
  const [labour, setLabour] = useState('');
  const [overhead, setOverhead] = useState('');
  const [packaging, setPackaging] = useState('');
  const [targetMargin, setTargetMargin] = useState('40');
  const [saved, setSaved] = useState<Saved[]>(initialSaved);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ tone: 'success' | 'error' | 'info'; text: string } | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setProductName(prefill.productName);
    setMaterials(prefill.materials);
    if (prefill.batchYield) setBatchYield(String(prefill.batchYield));
    if (prefill.labour !== undefined) setLabour(String(prefill.labour));
    if (prefill.overhead !== undefined) setOverhead(String(prefill.overhead));
    if (prefill.margin) setTargetMargin(String(prefill.margin));
  }, [prefill]);

  const calc = useMemo(() => {
    const materialCost = materials.reduce((sum, m) => sum + num(m.qty) * num(m.unitCost), 0);
    const units = Math.max(1, num(batchYield) || 1);
    const totalCost = materialCost + num(labour) + num(overhead) + num(packaging);
    const hppPerUnit = totalCost / units;
    const margin = Math.min(95, Math.max(0, num(targetMargin)));
    const suggestedPrice = margin >= 95 ? hppPerUnit * 20 : hppPerUnit / (1 - margin / 100);
    const profitPerUnit = suggestedPrice - hppPerUnit;
    return {
      materialCost,
      units,
      totalCost,
      hppPerUnit,
      margin,
      suggestedPrice,
      profitPerUnit,
      materialShare: totalCost > 0 ? (materialCost / totalCost) * 100 : 0,
    };
  }, [materials, batchYield, labour, overhead, packaging, targetMargin]);

  const roundPrice = (value: number) => Math.ceil(value / 500) * 500;
  const price = roundPrice(calc.suggestedPrice);

  async function save() {
    if (!productName.trim()) {
      setNote({ tone: 'error', text: 'Isi nama produk terlebih dahulu agar perhitungan mudah ditemukan kembali.' });
      return;
    }
    if (calc.totalCost <= 0) {
      setNote({ tone: 'error', text: 'Tambahkan minimal satu biaya agar HPP dapat dihitung.' });
      return;
    }
    setBusy(true);
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) {
      setBusy(false);
      setNote({ tone: 'error', text: 'Sesi berakhir. Muat ulang halaman lalu masuk kembali.' });
      return;
    }
    const result: HppResult = {
      materialCost: calc.materialCost,
      totalCost: calc.totalCost,
      units: calc.units,
      hppPerUnit: Math.round(calc.hppPerUnit),
      margin: calc.margin,
      suggestedPrice: price,
      materials: materials.filter((m) => m.name.trim()).map((m) => ({ name: m.name, qty: num(m.qty), unitCost: num(m.unitCost) })),
      labour: num(labour),
      overhead: num(overhead),
      packaging: num(packaging),
    };
    const { data, error } = await supabase
      .from('hpp_calculations')
      .insert({ user_id: authUser.user.id, product_name: productName.trim(), result })
      .select()
      .maybeSingle();
    setBusy(false);
    if (error) {
      setNote({ tone: 'error', text: `Gagal menyimpan: ${error.message}` });
      return;
    }
    if (data) setSaved((prev) => [data as Saved, ...prev].slice(0, 12));
    setNote({ tone: 'success', text: 'Perhitungan HPP tersimpan di akunmu.' });
  }

  async function remove(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from('hpp_calculations').delete().eq('id', id);
    if (error) {
      setNote({ tone: 'error', text: `Gagal menghapus: ${error.message}` });
      return;
    }
    setSaved((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="h-serif-lg">Kalkulator HPP</h1>
        <p className="lead mt-1 max-w-2xl">
          Hitung Harga Pokok Produksi per unit dari bahan baku, tenaga kerja, dan biaya operasional, lalu dapatkan saran harga jual.
        </p>
      </div>

      {note && <Alert tone={note.tone}>{note.text}</Alert>}

      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="card-pad space-y-4">
          <Field label="Nama produk" required>
            <Input value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="Contoh: Dimsum ayam 1 porsi" />
          </Field>

          <div>
            <div className="flex items-center justify-between">
              <p className="field-label">Bahan baku</p>
              <button
                type="button"
                onClick={() => setMaterials((prev) => [...prev, { name: '', qty: '1', unitCost: '' }])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline"
              >
                <Plus className="h-3 w-3" aria-hidden /> Tambah bahan
              </button>
            </div>
            <div className="mt-2 space-y-2">
              {materials.map((material, index) => (
                <div key={index} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_30px] gap-1.5 sm:grid-cols-[minmax(0,1fr)_64px_96px_32px]">
                  <Input
                    className="col-span-3 sm:col-span-1"
                    aria-label={`Nama bahan ${index + 1}`}
                    placeholder="Bahan"
                    value={material.name}
                    onChange={(e) => setMaterials((prev) => prev.map((m, i) => (i === index ? { ...m, name: e.target.value } : m)))}
                  />
                  <Input
                    aria-label={`Jumlah bahan ${index + 1}`}
                    inputMode="decimal"
                    placeholder="Qty"
                    value={material.qty}
                    onChange={(e) => setMaterials((prev) => prev.map((m, i) => (i === index ? { ...m, qty: e.target.value.replace(/[^0-9.]/g, '') } : m)))}
                  />
                  <Input
                    aria-label={`Harga satuan bahan ${index + 1}`}
                    inputMode="numeric"
                    placeholder="Rp/pcs"
                    value={material.unitCost}
                    onChange={(e) => setMaterials((prev) => prev.map((m, i) => (i === index ? { ...m, unitCost: e.target.value.replace(/[^0-9]/g, '') } : m)))}
                  />
                  <button
                    type="button"
                    onClick={() => setMaterials((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== index)))}
                    className="rounded-lg text-rose-500 hover:bg-rose-50"
                    aria-label={`Hapus bahan ${index + 1}`}
                    disabled={materials.length === 1}
                  >
                    <Trash2 className="mx-auto h-4 w-4" aria-hidden />
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-ink/60">Subtotal bahan baku: {formatIDR(calc.materialCost)}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Jumlah unit per batch" hint="Berapa porsi/pcs yang dihasilkan dari resep ini.">
              <Input inputMode="numeric" value={batchYield} onChange={(e) => setBatchYield(e.target.value.replace(/[^0-9]/g, ''))} placeholder="1" />
            </Field>
            <Field label="Margin yang diinginkan (%)" hint="Rentang wajar untuk UMKM: 25–60%.">
              <Input inputMode="numeric" value={targetMargin} onChange={(e) => setTargetMargin(e.target.value.replace(/[^0-9]/g, ''))} placeholder="40" />
            </Field>
            <Field label="Biaya tenaga kerja (Rp/batch)">
              <Input inputMode="numeric" value={labour} onChange={(e) => setLabour(e.target.value.replace(/[^0-9]/g, ''))} placeholder="0" />
            </Field>
            <Field label="Biaya operasional (Rp/batch)" hint="Listrik, gas, air, penyusutan alat.">
              <Input inputMode="numeric" value={overhead} onChange={(e) => setOverhead(e.target.value.replace(/[^0-9]/g, ''))} placeholder="0" />
            </Field>
            <Field label="Kemasan (Rp/batch)">
              <Input inputMode="numeric" value={packaging} onChange={(e) => setPackaging(e.target.value.replace(/[^0-9]/g, ''))} placeholder="0" />
            </Field>
            <Field label="Pembulatan harga jual">
              <Select defaultValue="500" disabled>
                <option value="500">Ke atas kelipatan Rp500</option>
              </Select>
            </Field>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="card-pad bg-purple text-white">
            <p className="text-[0.6rem] font-bold uppercase tracking-wider text-white/60">HPP per unit</p>
            <p className="mt-1 font-serif text-3xl font-semibold">{formatIDR(Math.round(calc.hppPerUnit))}</p>
            <div className="mt-3 space-y-1.5 text-xs text-white/80">
              <p className="flex justify-between gap-2">
                <span>Total biaya batch</span> <strong>{formatIDR(calc.totalCost)}</strong>
              </p>
              <p className="flex justify-between gap-2">
                <span>Jumlah unit</span> <strong>{calc.units} unit</strong>
              </p>
              <p className="flex justify-between gap-2">
                <span>Porsi bahan baku</span> <strong>{Math.round(calc.materialShare)}%</strong>
              </p>
            </div>
          </Card>

          <Card className="card-pad">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Saran harga jual</h2>
            <p className="mt-1 font-serif text-2xl font-semibold text-purple-deep">{formatIDR(price)}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/65">
              Dengan margin {calc.margin}%, keuntungan kotor sekitar {formatIDR(Math.round(price - calc.hppPerUnit))} per unit.
            </p>
            <div className="mt-3 rounded-2xl bg-lavender/50 p-3 text-xs leading-relaxed text-purple-deep">
              Bandingkan dengan harga pasar di sekitarmu. Bila harga pesaing lebih rendah, kurangi biaya bahan atau naikkan volume produksi
              agar HPP per unit turun.
            </div>
            <Button className="mt-3 w-full" onClick={save} loading={busy}>
              {!busy && <Save className="h-4 w-4" aria-hidden />} Simpan perhitungan
            </Button>
          </Card>
        </div>
      </div>

      <Card className="card-pad">
        <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
          <Calculator className="h-4 w-4 text-purple" aria-hidden /> Riwayat perhitungan
        </h2>
        {saved.length === 0 ? (
          <p className="mt-2 text-xs leading-relaxed text-ink/60">
            Belum ada perhitungan tersimpan. Simpan perhitungan agar bisa dibandingkan saat harga bahan berubah.
          </p>
        ) : (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((item) => (
              <li key={item.id} className="rounded-2xl border border-line p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-purple-deep">{item.product_name || 'Tanpa nama'}</p>
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    className="rounded-lg p-1 text-rose-500 hover:bg-rose-50"
                    aria-label={`Hapus perhitungan ${item.product_name || ''}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
                <p className="mt-1 text-xs text-ink/65">HPP/unit {formatIDR(Number(item.result?.hppPerUnit ?? 0))}</p>
                <p className="text-xs text-ink/65">Saran jual {formatIDR(Number(item.result?.suggestedPrice ?? 0))}</p>
                <p className="mt-1 text-[0.65rem] text-ink/45">{new Date(item.created_at).toLocaleDateString('id-ID')}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
