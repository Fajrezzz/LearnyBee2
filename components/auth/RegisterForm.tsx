'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { registerSchema, zodErrors, type FieldErrors } from '@/lib/validation';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export function RegisterForm({ initialMode }: { initialMode?: 'student' | 'umkm' }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [values, setValues] = useState({ full_name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
    setFormError(null);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(zodErrors(parsed.error));
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: { full_name: parsed.data.full_name },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });
      if (error) {
        const msg = error.message.toLowerCase();
        setFormError(
          msg.includes('already registered') || msg.includes('already been registered')
            ? 'Email ini sudah terdaftar. Silakan masuk atau gunakan lupa password.'
            : `Registrasi gagal: ${error.message}`,
        );
        setLoading(false);
        return;
      }
      if (!data.session) {
        setSuccess(true);
        setLoading(false);
        return;
      }
      router.push(initialMode ? `/app/select-mode?pick=${initialMode}` : '/app/select-mode');
      router.refresh();
    } catch {
      setFormError('Terjadi kesalahan jaringan. Periksa koneksi lalu coba lagi.');
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="card card-pad text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" aria-hidden />
        </span>
        <h1 className="mt-4 font-serif text-2xl font-semibold text-purple-deep">Pendaftaran berhasil</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          Akun kamu sudah dibuat. Silakan masuk untuk memilih program dan mulai belajar.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex rounded-full bg-purple px-6 py-3 text-sm font-semibold text-white hover:bg-purple-dark"
        >
          Masuk sekarang
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-[clamp(1.7rem,3vw,2.2rem)] font-semibold leading-tight text-purple-deep">
        {t('auth.register.title')}
      </h1>
      <p className="mt-2 text-sm text-ink/75">
        Gratis, tanpa kartu kredit. Data kamu hanya dapat diakses oleh akunmu.
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        {formError && <Alert tone="error">{formError}</Alert>}
        <Field label={t('auth.name')} htmlFor="full_name" error={errors.full_name} required>
          <Input
            id="full_name"
            name="full_name"
            autoComplete="name"
            placeholder={t('auth.name.placeholder')}
            value={values.full_name}
            onChange={set('full_name')}
            error={Boolean(errors.full_name)}
            aria-invalid={Boolean(errors.full_name)}
          />
        </Field>
        <Field label={t('auth.email')} htmlFor="email" error={errors.email} required>
          <Input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={values.email}
            onChange={set('email')}
            error={Boolean(errors.email)}
            aria-invalid={Boolean(errors.email)}
          />
        </Field>
        <Field
          label={t('auth.password')}
          htmlFor="password"
          error={errors.password}
          hint="Minimal 8 karakter, memuat huruf dan angka."
          required
        >
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Buat password yang kuat"
              value={values.password}
              onChange={set('password')}
              error={Boolean(errors.password)}
              aria-invalid={Boolean(errors.password)}
              className="pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink/50 hover:bg-lavender hover:text-purple"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>
        <Field label={t('auth.password2')} htmlFor="confirm" error={errors.confirm} required>
          <Input
            id="confirm"
            name="confirm"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Ulangi password"
            value={values.confirm}
            onChange={set('confirm')}
            error={Boolean(errors.confirm)}
            aria-invalid={Boolean(errors.confirm)}
          />
        </Field>
        <Button type="submit" loading={loading} size="lg" className="w-full">
          {loading ? 'Memproses…' : t('auth.register.submit')}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-ink/75">
        {t('auth.hasaccount')}{' '}
        <Link href="/login" className="link-underline">
          {t('nav.login')}
        </Link>
      </p>
      <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-ink/55">
        Dengan mendaftar, kamu menyetujui{' '}
        <Link href="/terms" className="underline hover:text-purple">
          Syarat Penggunaan
        </Link>{' '}
        dan{' '}
        <Link href="/privacy" className="underline hover:text-purple">
          Kebijakan Privasi
        </Link>
        .
      </p>
    </div>
  );
}
