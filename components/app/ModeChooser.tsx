'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GraduationCap, Store, Check, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Alert } from '@/components/ui/Feedback';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { cn } from '@/lib/utils';
import type { Mode } from '@/lib/types';

export function ModeChooser({
  lastMode,
  currentMode,
  isSwitch,
  need,
  pick,
}: {
  lastMode: Mode | null;
  currentMode: Mode | null;
  isSwitch: boolean;
  need?: Mode;
  pick?: Mode;
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const [selected, setSelected] = useState<Mode | null>(pick ?? need ?? lastMode);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const options: { mode: Mode; title: string; desc: string; icon: typeof Store; tone: string }[] = [
    {
      mode: 'student',
      title: t('mode.student'),
      desc: t('mode.student.desc'),
      icon: GraduationCap,
      tone: 'from-lavender to-white',
    },
    {
      mode: 'umkm',
      title: t('mode.umkm'),
      desc: t('mode.umkm.desc'),
      icon: Store,
      tone: 'from-honey/25 to-white',
    },
  ];

  async function commit(mode: Mode) {
    // Changing to a different mode always goes through the confirmation modal
    // below; arriving here means the change was confirmed (or nothing changed).
    setSaving(true);
    setError(null);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Sesi kamu berakhir. Silakan masuk kembali.');
      setSaving(false);
      return;
    }
    const { error: err } = await supabase
      .from('profiles')
      .update({ current_mode: mode, last_mode: mode, updated_at: new Date().toISOString() })
      .eq('id', userData.user.id);
    if (err) {
      setError(`Gagal menyimpan mode: ${err.message}`);
      setSaving(false);
      return;
    }
    router.push(mode === 'student' ? '/app/student' : '/app/umkm');
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="text-center">
        <span className="pill bg-lavender text-purple-deep">
          <Check className="h-3.5 w-3.5" aria-hidden /> {isSwitch ? t('mode.switchStep') : t('mode.step')}
        </span>
        <h1 className="mt-4 h-serif-lg text-balance">{t('mode.title')}</h1>
        <p className="lead mx-auto mt-2 max-w-xl text-balance">{t('mode.desc')}</p>
      </div>

      {need && currentMode !== need && (
        <Alert tone="info" className="mt-6">
          Halaman yang kamu buka memerlukan {need === 'student' ? 'Mode Pelajar' : 'Mode UMKM'}. Pilih mode tersebut untuk melanjutkan.
        </Alert>
      )}

      {error && (
        <Alert tone="error" className="mt-6">
          {error}
        </Alert>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {options.map(({ mode, title, desc, icon: Icon, tone }) => {
          const active = selected === mode;
          const wasLast = lastMode === mode;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setSelected(mode)}
              aria-pressed={active}
              className={cn(
                'group relative overflow-hidden rounded-4xl border-2 bg-gradient-to-br p-6 text-left shadow-soft transition',
                tone,
                active ? 'border-purple shadow-lift' : 'border-transparent hover:border-purple/30',
              )}
            >
              {active && (
                <span className="absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-full bg-purple text-white">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
              )}
              {wasLast && (
                <span className="pill mb-3 bg-white text-purple-deep ring-1 ring-line">{t('mode.saved')}</span>
              )}
              <span className={cn('grid h-14 w-14 place-items-center rounded-2xl', mode === 'student' ? 'bg-purple text-white' : 'bg-honey-deep text-purple-deep')}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-4 font-serif text-xl font-semibold text-purple-deep">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-purple">
                {active ? t('mode.picked') : t('mode.pick')}
                <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex flex-col items-center gap-3">
        <Button
          size="lg"
          disabled={!selected}
          onClick={() => {
            if (!selected) return;
            // Any change of the active mode always asks for confirmation.
            if (currentMode && currentMode !== selected) setConfirmOpen(true);
            else commit(selected);
          }}
        >
          {saving ? t('mode.saving') : t('mode.continue')}
          <ArrowRight className="h-4 w-4 flip" aria-hidden />
        </Button>
        <p className="max-w-md text-center text-xs leading-relaxed text-ink/60">{t('mode.note')}</p>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Ganti mode belajar?"
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button
              loading={saving}
              onClick={() => {
                if (selected) commit(selected);
              }}
            >
              Ya, ganti mode
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink/80">
          Kamu akan berpindah dari <strong>{currentMode === 'student' ? 'Mode Pelajar' : 'Mode UMKM'}</strong> ke{' '}
          <strong>{selected === 'student' ? 'Mode Pelajar' : 'Mode UMKM'}</strong>. Data kedua mode disimpan terpisah dan tetap aman;
          kamu dapat kembali kapan saja. Setiap login baru tetap meminta konfirmasi mode.
        </p>
      </Modal>
    </div>
  );
}
