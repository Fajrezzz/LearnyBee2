'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle, Check, GraduationCap, LogOut, Save, ShieldCheck, Store } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { Alert } from '@/components/ui/Feedback';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { clearSessionPreference, createClient } from '@/lib/supabase/client';
import { profileSchema, zodErrors } from '@/lib/validation';
import type { Mode, Profile } from '@/lib/types';

const LEVELS = ['SD', 'SMP', 'SMA', 'Mahasiswa', 'Umum'];

export function SettingsClient({ profile }: { profile: Profile }) {
  const router = useRouter();
  const [form, setForm] = useState({
    full_name: profile.full_name ?? '',
    education_level: profile.education_level ?? 'SMA',
    weekly_goal_minutes: String(profile.weekly_goal_minutes ?? 180),
    utbk_target: profile.utbk_target ? String(profile.utbk_target) : '',
    business_name: profile.business_name ?? '',
    business_type: profile.business_type ?? '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [switchTo, setSwitchTo] = useState<Mode | null>(null);
  const [switching, setSwitching] = useState(false);

  async function save() {
    const parsed = profileSchema.safeParse({
      full_name: form.full_name,
      education_level: form.education_level,
      weekly_goal_minutes: form.weekly_goal_minutes,
      utbk_target: form.utbk_target === '' ? null : form.utbk_target,
      business_name: form.business_name,
      business_type: form.business_type,
    });
    if (!parsed.success) {
      setErrors(zodErrors(parsed.error));
      setNote({ tone: 'error', text: 'Periksa kembali isian yang ditandai.' });
      return;
    }
    setErrors({});
    setSaving(true);
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) {
      setSaving(false);
      setNote({ tone: 'error', text: 'Sesi berakhir. Muat ulang halaman lalu masuk kembali.' });
      return;
    }
    const { error } = await supabase.from('profiles').update(parsed.data).eq('id', authUser.user.id);
    setSaving(false);
    if (error) {
      setNote({ tone: 'error', text: `Gagal menyimpan: ${error.message}` });
      return;
    }
    setNote({ tone: 'success', text: 'Profil tersimpan.' });
    router.refresh();
  }

  async function confirmSwitch() {
    if (!switchTo) return;
    setSwitching(true);
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) {
      setSwitching(false);
      setNote({ tone: 'error', text: 'Sesi berakhir. Muat ulang halaman lalu masuk kembali.' });
      return;
    }
    const { error } = await supabase
      .from('profiles')
      .update({ last_mode: profile.current_mode, current_mode: switchTo })
      .eq('id', authUser.user.id);
    setSwitching(false);
    if (error) {
      setNote({ tone: 'error', text: `Gagal berpindah mode: ${error.message}` });
      return;
    }
    setSwitchTo(null);
    router.push(switchTo === 'student' ? '/app/student' : '/app/umkm');
    router.refresh();
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    clearSessionPreference();
    router.push('/');
    router.refresh();
  }

  const otherMode: Mode = profile.current_mode === 'umkm' ? 'student' : 'umkm';

  return (
    <div className="space-y-4">
      <div>
        <h1 className="h-serif-lg">Pengaturan</h1>
        <p className="lead mt-1 max-w-2xl">Kelola profil, target belajar, bahasa tampilan, dan mode akunmu.</p>
      </div>

      {note && <Alert tone={note.tone}>{note.text}</Alert>}

      <Card className="card-pad">
        <h2 className="font-sans text-sm font-bold text-purple-deep">Profil</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="Nama lengkap" error={errors.full_name} required>
            <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Masukkan nama lengkap kamu" />
          </Field>
          <Field label="Email" hint="Email terdaftar tidak dapat diubah di halaman ini.">
            <Input value={profile.email ?? ''} readOnly disabled />
          </Field>
          <Field label="Jenjang / status" error={errors.education_level}>
            <Select value={form.education_level} onChange={(e) => setForm({ ...form, education_level: e.target.value })}>
              {LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Target belajar per minggu (menit)" error={errors.weekly_goal_minutes} hint="Contoh: 180 menit = 3 jam per minggu.">
            <Input
              inputMode="numeric"
              value={form.weekly_goal_minutes}
              onChange={(e) => setForm({ ...form, weekly_goal_minutes: e.target.value.replace(/[^0-9]/g, '') })}
            />
          </Field>
          <Field label="Target skor UTBK (0–1200)" error={errors.utbk_target} hint="Dipakai di halaman Perkembangan UTBK.">
            <Input
              inputMode="numeric"
              value={form.utbk_target}
              onChange={(e) => setForm({ ...form, utbk_target: e.target.value.replace(/[^0-9]/g, '') })}
              placeholder="Contoh: 800"
            />
          </Field>
          <div className="hidden sm:block" />
          <Field label="Nama usaha" error={errors.business_name} hint="Dipakai di dashboard UMKM.">
            <Input value={form.business_name} onChange={(e) => setForm({ ...form, business_name: e.target.value })} placeholder="Contoh: Dapur Bu Nia" />
          </Field>
          <Field label="Jenis usaha" error={errors.business_type}>
            <Input value={form.business_type} onChange={(e) => setForm({ ...form, business_type: e.target.value })} placeholder="Contoh: Kuliner rumahan" />
          </Field>
        </div>
        <Button className="mt-3" onClick={save} loading={saving}>
          {!saving && <Save className="h-4 w-4" aria-hidden />} Simpan profil
        </Button>
      </Card>

      <Card className="card-pad">
        <h2 className="flex items-center gap-1.5 font-sans text-sm font-bold text-purple-deep">
          <ShieldCheck className="h-4 w-4 text-purple" aria-hidden /> Mode akun
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-ink/65">
          Mode saat ini: <strong className="text-purple-deep">{profile.current_mode === 'umkm' ? 'UMKM / Pebisnis' : 'Pelajar / Mahasiswa'}</strong>.
          Perpindahan mode hanya dapat dilakukan di halaman ini dan akan diminta konfirmasi. Mode terakhir tersimpan sebagai saran saat kamu masuk
          kembali.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className={`rounded-2xl border p-3 ${profile.current_mode === 'student' ? 'border-purple bg-lavender/50' : 'border-line'}`}>
            <p className="flex items-center gap-1.5 text-xs font-bold text-purple-deep">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden /> Pelajar / Mahasiswa
            </p>
            <p className="mt-1 text-[0.68rem] text-ink/60">{profile.current_mode === 'student' ? 'Sedang aktif' : 'Tidak aktif'}</p>
          </div>
          <div className={`rounded-2xl border p-3 ${profile.current_mode === 'umkm' ? 'border-purple bg-lavender/50' : 'border-line'}`}>
            <p className="flex items-center gap-1.5 text-xs font-bold text-purple-deep">
              <Store className="h-3.5 w-3.5" aria-hidden /> UMKM / Pebisnis
            </p>
            <p className="mt-1 text-[0.68rem] text-ink/60">{profile.current_mode === 'umkm' ? 'Sedang aktif' : 'Tidak aktif'}</p>
          </div>
        </div>
        <Button variant="outline" className="mt-3" onClick={() => setSwitchTo(otherMode)}>
          Pindah ke mode {otherMode === 'student' ? 'Pelajar' : 'UMKM'}
        </Button>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Bahasa tampilan</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink/65">
            Tersedia 6 bahasa. Nama merek, nama orang, dan slogan “From learning to doing.” tidak diterjemahkan. Jawaban Tutor Bee mengikuti
            bahasa yang kamu pilih.
          </p>
          <div className="mt-3">
            <LanguageSwitcher />
          </div>
          <p className="mt-2 text-[0.68rem] text-ink/50">
            Untuk menerjemahkan seluruh halaman, gunakan pilihan bahasa di header; kontrol “Lihat asli” ada di menu bahasa.
          </p>
        </Card>

        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">Sesi</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink/65">
            Keluar akan mengakhiri sesi di perangkat ini. Data belajar dan pembukuanmu tetap tersimpan di akun.
          </p>
          <Button variant="danger" className="mt-3" onClick={signOut}>
            <LogOut className="h-4 w-4" aria-hidden /> Keluar
          </Button>
          <p className="mt-3 text-[0.68rem] leading-relaxed text-ink/50">
            Butuh bantuan? Kunjungi{' '}
            <Link href="/faq" className="font-semibold text-purple hover:underline">
              FAQ
            </Link>{' '}
            atau{' '}
            <Link href="/contact" className="font-semibold text-purple hover:underline">
              hubungi kami
            </Link>
            .
          </p>
        </Card>
      </div>

      <Modal open={!!switchTo} onClose={() => setSwitchTo(null)} title="Pindah mode akun?">
        <div className="space-y-4">
          <div className="flex gap-2 rounded-2xl bg-honey/20 p-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7300]" aria-hidden />
            <p className="text-xs leading-relaxed text-[#6b4f00]">
              Dashboard dan data mode lain tidak akan dapat diakses hingga kamu kembali ke mode tersebut. Perpindahan ini tercatat di profilmu
              sebagai mode terakhir.
            </p>
          </div>
          <p className="text-sm text-ink/75">
            Kamu akan berpindah dari mode <strong>{profile.current_mode === 'umkm' ? 'UMKM' : 'Pelajar'}</strong> ke mode{' '}
            <strong>{switchTo === 'umkm' ? 'UMKM' : 'Pelajar'}</strong>.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setSwitchTo(null)}>
              Batal
            </Button>
            <Button onClick={confirmSwitch} loading={switching}>
              {!switching && <Check className="h-4 w-4" aria-hidden />} Ya, pindah mode
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
