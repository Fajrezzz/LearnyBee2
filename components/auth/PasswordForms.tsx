'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { passwordSchema } from '@/lib/validation';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Format email tidak valid.');
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (err) {
        setError(`Gagal mengirim email: ${err.message}`);
        setLoading(false);
        return;
      }
      setSent(true);
    } catch {
      setError('Terjadi kesalahan jaringan. Coba lagi.');
    }
    setLoading(false);
  }

  if (sent) {
    return (
      <div className="card card-pad">
        <h1 className="font-serif text-2xl font-semibold text-purple-deep">Periksa email kamu</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/80">
          Jika alamat <strong className="break-all">{email}</strong> terdaftar, kami telah mengirim tautan untuk mengatur ulang
          password. Tautan berlaku terbatas dan hanya dapat dipakai sekali.
        </p>
        <Alert tone="info" className="mt-4">
          Pengiriman email memerlukan layanan email pada Supabase Auth. Bila email tidak masuk dalam beberapa menit, periksa
          folder spam atau hubungi administrator platform.
        </Alert>
        <Link href="/login" className="mt-5 inline-flex text-sm font-semibold text-purple hover:text-purple-deep">
          Kembali ke halaman masuk
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-[clamp(1.7rem,3vw,2.2rem)] font-semibold leading-tight text-purple-deep">Lupa password</h1>
      <p className="mt-2 text-sm text-ink/75">Masukkan email akunmu. Kami akan mengirim tautan untuk mengatur ulang password.</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        {error && <Alert tone="error">{error}</Alert>}
        <Field label="Email" htmlFor="email" required>
          <Input id="email" type="email" inputMode="email" autoComplete="email" placeholder="nama@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Button type="submit" loading={loading} size="lg" className="w-full">
          {loading ? 'Mengirim…' : 'Kirim tautan atur ulang'}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-ink/75">
        <Link href="/login" className="link-underline">
          Kembali ke halaman masuk
        </Link>
      </p>
    </div>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirm?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data }: { data: { session: unknown } }) => {
      setHasSession(Boolean(data.session));
      setReady(true);
    });
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    const parsed = passwordSchema.safeParse(password);
    if (!parsed.success) next.password = parsed.error.issues[0].message;
    if (password !== confirm) next.confirm = 'Konfirmasi password tidak cocok';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setErrors({ form: `Gagal memperbarui password: ${error.message}` });
      setLoading(false);
      return;
    }
    router.push('/login?reset=1');
  }

  return (
    <div>
      <h1 className="font-serif text-[clamp(1.7rem,3vw,2.2rem)] font-semibold leading-tight text-purple-deep">Atur ulang password</h1>
      <p className="mt-2 text-sm text-ink/75">Buat password baru yang kuat untuk akunmu.</p>
      {!ready ? (
        <div className="mt-6 h-32 animate-pulse rounded-3xl bg-lavender/40" />
      ) : !hasSession ? (
        <Alert tone="warning" className="mt-5">
          Tautan atur ulang tidak valid atau sudah kedaluwarsa. Minta tautan baru dari halaman{' '}
          <Link href="/forgot-password" className="font-semibold underline">
            lupa password
          </Link>
          .
        </Alert>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          {errors.form && <Alert tone="error">{errors.form}</Alert>}
          <Field label="Password baru" htmlFor="password" error={errors.password} hint="Minimal 8 karakter, memuat huruf dan angka." required>
            <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>
          <Field label="Konfirmasi password" htmlFor="confirm" error={errors.confirm} required>
            <Input id="confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </Field>
          <Button type="submit" loading={loading} size="lg" className="w-full">
            {loading ? 'Menyimpan…' : 'Simpan password baru'}
          </Button>
        </form>
      )}
    </div>
  );
}
