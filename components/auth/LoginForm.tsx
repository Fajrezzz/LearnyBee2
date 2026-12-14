'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { loginSchema, zodErrors, type FieldErrors } from '@/lib/validation';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export function LoginForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next');
  const [values, setValues] = useState({ email: '', password: '' });
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(params.get('error') ? 'Sesi kamu berakhir. Silakan masuk kembali.' : null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (params.get('reset') === '1') {
      setNotice('Password berhasil diperbarui. Silakan masuk dengan password baru.');
    }
  }, [params]);

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
    setFormError(null);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(zodErrors(parsed.error));
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (error) {
        setFormError(
          error.message.toLowerCase().includes('invalid')
            ? 'Email atau password salah. Periksa kembali lalu coba lagi.'
            : `Gagal masuk: ${error.message}`,
        );
        setLoading(false);
        return;
      }
      if (!remember) {
        sessionStorage.setItem('lb_no_persist', '1');
      } else {
        sessionStorage.removeItem('lb_no_persist');
      }
      // Setiap login wajib mengonfirmasi mode (mode terakhir hanya menjadi saran).
      const target = next && next.startsWith('/') && !next.startsWith('/app') ? next : '/app/select-mode';
      router.push(target);
      router.refresh();
    } catch {
      setFormError('Terjadi kesalahan jaringan. Periksa koneksi lalu coba lagi.');
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="font-serif text-[clamp(1.7rem,3vw,2.2rem)] font-semibold leading-tight text-purple-deep">
        {t('auth.login.title')}
      </h1>
      <p className="mt-2 text-sm text-ink/75">Masuk untuk melanjutkan pembelajaran dan pengelolaan usahamu.</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        {notice && <Alert tone="success">{notice}</Alert>}
        {formError && <Alert tone="error">{formError}</Alert>}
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
        <Field label={t('auth.password')} htmlFor="password" error={errors.password} required>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Masukkan password"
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

        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink/80">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-line text-purple focus:ring-purple/40"
            />
            {t('auth.remember')}
          </label>
          <Link href="/forgot-password" className="text-sm font-semibold text-purple hover:text-purple-deep">
            {t('auth.forgot')}
          </Link>
        </div>

        <Button type="submit" loading={loading} size="lg" className="w-full">
          {loading ? 'Memeriksa…' : t('auth.login.submit')}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-ink/75">
        {t('auth.noaccount')}{' '}
        <Link href="/register" className="link-underline">
          {t('nav.register')}
        </Link>
      </p>
    </div>
  );
}
