'use client';
import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Input, Textarea } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { contactSchema, zodErrors } from '@/lib/validation';

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(zodErrors(parsed.error));
      setState('idle');
      return;
    }
    setErrors({});
    setServerError(null);
    setState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (payload.fields) setErrors(payload.fields);
        setServerError(payload.error ?? 'Pesan gagal dikirim.');
        setState('error');
        return;
      }
      setState('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setServerError('Tidak dapat menghubungi server. Periksa koneksimu lalu coba lagi.');
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <Alert tone="success">
        Pesanmu sudah tersimpan dan diterima oleh sistem LearnyBee. Kami akan membalas melalui email yang kamu cantumkan.
        <button type="button" onClick={() => setState('idle')} className="ml-1 font-semibold underline">
          Kirim pesan lain
        </button>
      </Alert>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      {serverError && <Alert tone="error">{serverError}</Alert>}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Nama" error={errors.name} required htmlFor="contact-name">
          <Input
            id="contact-name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Masukkan nama lengkap kamu"
            error={!!errors.name}
            autoComplete="name"
          />
        </Field>
        <Field label="Email" error={errors.email} required htmlFor="contact-email">
          <Input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="nama@email.com"
            error={!!errors.email}
            autoComplete="email"
          />
        </Field>
      </div>
      <Field label="Pesan" error={errors.message} required htmlFor="contact-message" hint="Minimal 10 karakter. Jelaskan kebutuhanmu secara singkat.">
        <Textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tulis pertanyaan atau masukanmu di sini…"
          error={!!errors.message}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={state === 'sending'} loading={state === 'sending'}>
          {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
          {state === 'sending' ? 'Mengirim…' : 'Kirim pesan'}
        </Button>
        <p className="text-[0.68rem] text-ink/55">Dengan mengirim, kamu menyetujui pemrosesan data sesuai Kebijakan Privasi.</p>
      </div>
    </form>
  );
}
