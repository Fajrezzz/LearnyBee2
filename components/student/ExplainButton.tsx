'use client';
import { useState } from 'react';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { Alert } from '@/components/ui/Feedback';

type Props = {
  question: string;
  options?: string[];
  correctIndex?: number;
  userIndex?: number | null;
  explanation?: string;
  context?: string;
  level?: string;
  aiEnabled: boolean;
  className?: string;
};

/**
 * "Jelaskan dengan AI" button. Only rendered when the server reports the AI
 * key is configured — never shows fake explanations.
 */
export function ExplainButton({
  question,
  options,
  correctIndex,
  userIndex,
  explanation,
  context,
  level,
  aiEnabled,
  className,
}: Props) {
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!aiEnabled) return null;

  async function explain() {
    setState('loading');
    setError(null);
    try {
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          options,
          correctIndex,
          userIndex: userIndex ?? null,
          explanation,
          context,
          level: level ?? 'smp',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'AI tidak dapat menjelaskan soal ini.');
        setState('idle');
        return;
      }
      setResult(data.explanation);
      setState('done');
    } catch {
      setError('Koneksi gagal. Coba lagi.');
      setState('idle');
    }
  }

  return (
    <div className={className}>
      {state !== 'done' && (
        <button
          type="button"
          onClick={explain}
          disabled={state === 'loading'}
          className="inline-flex items-center gap-1.5 rounded-full border border-purple/30 bg-white px-3.5 py-1.5 text-xs font-bold text-purple transition hover:border-purple hover:bg-lavender/40 disabled:opacity-60"
        >
          {state === 'loading' ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
          ) : (
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
          )}
          {state === 'loading' ? 'Bee sedang menjelaskan…' : 'Jelaskan langkahnya dengan AI'}
        </button>
      )}
      {error && (
        <Alert tone="error" className="mt-2">
          {error}
        </Alert>
      )}
      {result && (
        <div className="mt-2 rounded-2xl border border-purple/25 bg-lavender/40 p-3.5 text-xs leading-relaxed text-purple-deep">
          <p className="mb-1.5 flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-purple">
            <Bot className="h-3.5 w-3.5" aria-hidden /> Penjelasan AI Bee
          </p>
          <p className="whitespace-pre-line text-sm leading-relaxed text-ink/85">{result}</p>
          <p className="mt-2 text-[0.65rem] text-ink/55">
            Dibuat oleh AI dan bisa keliru — cocokkan dengan pembahasan dan materi.
          </p>
        </div>
      )}
    </div>
  );
}
