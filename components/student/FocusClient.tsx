'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Timer, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { Pill } from '@/components/ui/Badges';
import { RingProgress } from '@/components/ui/Progress';
import { createClient } from '@/lib/supabase/client';
import { recordActivity } from '@/lib/activity';
import { cn } from '@/lib/utils';

type Session = { id: string; minutes: number; label: string | null; completed_at: string };

const PRESETS = [15, 25, 45, 60];

export function FocusClient({ initialSessions }: { initialSessions: Session[] }) {
  const router = useRouter();
  const [minutes, setMinutes] = useState(25);
  const [label, setLabel] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [muted, setMuted] = useState(false);
  const [sessions, setSessions] = useState(initialSessions);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('25');
  const audioRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Guards against React StrictMode double-invoking the state updater and
  // against a stale interval firing twice — either would insert duplicate rows.
  const completingRef = useRef(false);
  const labelRef = useRef(label);
  labelRef.current = label;

  const total = minutes * 60;
  const progress = total > 0 ? ((total - secondsLeft) / total) * 100 : 0;

  const chime = useCallback(() => {
    if (muted) return;
    try {
      const Ctx = window.AudioContext ?? (window as any).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audioRef.current ?? new Ctx();
      audioRef.current = ctx;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.16, now + i * 0.22 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.22 + 0.6);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + i * 0.22);
        osc.stop(now + i * 0.22 + 0.65);
      });
    } catch {
      /* audio not available */
    }
  }, [muted]);

  const completeSession = useCallback(
    async (durationMinutes: number) => {
      if (completingRef.current) return;
      completingRef.current = true;
      const sessionLabel = labelRef.current.trim() || 'Sesi fokus';
      const supabase = createClient();
      try {
        const { data: userData } = await supabase.auth.getUser();
        if (!userData.user) {
          setError('Sesi berakhir. Silakan masuk kembali.');
          return;
        }
        const { data, error: err } = await supabase
          .from('focus_sessions')
          .insert({
            user_id: userData.user.id,
            minutes: durationMinutes,
            label: sessionLabel,
          })
          .select('*')
          .maybeSingle();
        if (err) {
          setError(`Gagal menyimpan sesi: ${err.message}`);
          return;
        }
        setSessions((prev) => [data as Session, ...prev]);
        await recordActivity(supabase, userData.user.id, {
          kind: 'focus',
          title: `Fokus ${durationMinutes} menit`,
          detail: sessionLabel,
        });
        setNotice(`Sesi ${durationMinutes} menit tercatat. XP ditambahkan ke aktivitasmu.`);
        chime();
        router.refresh();
      } finally {
        // Allow the next session to complete once this one has been handled.
        setTimeout(() => {
          completingRef.current = false;
        }, 400);
      }
    },
    [chime, router],
  );

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  // Complete the session from an effect (not inside a state updater) so the
  // side effect runs exactly once per finished timer.
  useEffect(() => {
    if (secondsLeft === 0 && running) {
      setRunning(false);
      void completeSession(minutes);
    }
  }, [secondsLeft, running, minutes, completeSession]);

  // update document title so users can track time in another tab
  useEffect(() => {
    if (running) {
      const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
      const ss = String(secondsLeft % 60).padStart(2, '0');
      document.title = `${mm}:${ss} · Focus Timer`;
    }
    return () => {
      document.title = 'LearnyBee';
    };
  }, [running, secondsLeft]);

  function applyMinutes(value: number) {
    const safe = Math.min(240, Math.max(1, Math.round(value)));
    if (!Number.isFinite(safe)) return;
    setMinutes(safe);
    setCustomInput(String(safe));
    setSecondsLeft(safe * 60);
    setRunning(false);
    setNotice(null);
  }

  // While typing a custom duration, keep the raw text in state and only clamp
  // (and reset the timer) once the value is a valid number — otherwise every
  // keystroke would wipe the typed text and jump the timer.
  function onCustomInputChange(raw: string) {
    setCustomInput(raw);
    const parsed = Number(raw);
    if (raw.trim() === '' || !Number.isFinite(parsed) || parsed < 1) return;
    const safe = Math.min(240, Math.round(parsed));
    setMinutes(safe);
    setSecondsLeft(safe * 60);
    setRunning(false);
    setNotice(null);
  }

  const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="lavender">
          <Timer className="h-3.5 w-3.5" aria-hidden /> Focus Timer
        </Pill>
        <h1 className="mt-3 h-serif-lg">Fokus satu sesi, satu tujuan</h1>
        <p className="lead mt-2 max-w-2xl">
          Sesi yang diselesaikan akan tercatat sebagai aktivitas belajar dan menambah streak. Menutup tab sebelum sesi selesai tidak
          dihitung.
        </p>
      </div>

      {error && <Alert tone="error">{error}</Alert>}
      {notice && <Alert tone="success">{notice}</Alert>}

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="card-pad">
          <div className="flex flex-col items-center">
            <RingProgress
              value={progress}
              size={220}
              stroke={14}
              label={
                <span className="text-center">
                  <span className="block font-serif text-4xl font-semibold tabular-nums text-purple-deep">
                    {mm}:{ss}
                  </span>
                  <span className="mt-1 block text-[0.62rem] font-bold uppercase tracking-wider text-ink/50">
                    {running ? 'sedang berjalan' : secondsLeft === 0 ? 'selesai' : 'siap mulai'}
                  </span>
                </span>
              }
            />
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  onClick={() => applyMinutes(preset)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-semibold transition',
                    minutes === preset ? 'border-purple bg-purple text-white' : 'border-line bg-white text-purple-deep hover:border-purple/40',
                  )}
                >
                  {preset} mnt
                </button>
              ))}
            </div>
            <div className="mt-3 flex w-full max-w-xs items-center gap-2">
              <label htmlFor="custom-minutes" className="sr-only">
                Durasi khusus dalam menit
              </label>
              <Input
                id="custom-minutes"
                type="number"
                min={1}
                max={240}
                value={customInput}
                onChange={(e) => onCustomInputChange(e.target.value)}
                onBlur={() => {
                  const parsed = Number(customInput);
                  if (customInput.trim() === '' || !Number.isFinite(parsed)) applyMinutes(minutes);
                  else if (parsed !== minutes) applyMinutes(parsed);
                }}
                className="text-center"
              />
              <button
                onClick={() => setMuted((v) => !v)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-white text-purple-deep hover:bg-lavender"
                aria-label={muted ? 'Aktifkan suara' : 'Matikan suara'}
                aria-pressed={muted}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {!running ? (
                <Button size="lg" onClick={() => setRunning(true)} disabled={secondsLeft === 0}>
                  <Play className="h-4 w-4" aria-hidden /> {secondsLeft === total ? 'Mulai' : 'Lanjutkan'}
                </Button>
              ) : (
                <Button size="lg" variant="secondary" onClick={() => setRunning(false)}>
                  <Pause className="h-4 w-4" aria-hidden /> Jeda
                </Button>
              )}
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(minutes * 60);
                  setNotice(null);
                }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden /> Reset
              </Button>
            </div>
            <label htmlFor="focus-label" className="mt-4 w-full max-w-xs">
              <span className="sr-only">Label sesi</span>
              <Input id="focus-label" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Apa yang ingin kamu selesaikan?" />
            </label>
          </div>
        </Card>

        <Card className="card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Riwayat sesi</h2>
            <Pill tone="honey">{totalMinutes} menit total</Pill>
          </div>
          {sessions.length === 0 ? (
            <p className="mt-3 rounded-2xl border border-dashed border-line p-6 text-center text-xs leading-relaxed text-ink/60">
              Belum ada sesi fokus. Mulai satu sesi 15 menit dan biarkan waktu berjalan hingga selesai agar tercatat.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {sessions.slice(0, 10).map((session) => (
                <li key={session.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-purple-deep">{session.label ?? 'Sesi fokus'}</p>
                    <p className="text-[0.68rem] text-ink/60">
                      {new Date(session.completed_at).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.65rem] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" aria-hidden /> {session.minutes} mnt
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-[0.68rem] leading-relaxed text-ink/55">
            Suara bel menggunakan Web Audio API di browser sehingga tidak memerlukan berkas audio eksternal. Jika browser memblokir
            audio otomatis, bunyi akan aktif setelah interaksi pertama.
          </p>
        </Card>
      </div>
    </div>
  );
}
