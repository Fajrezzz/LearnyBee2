'use client';
import { useState } from 'react';
import { CheckCircle2, RotateCcw, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function PreviewQuiz({ items }: { items: { q: string; options: string[]; answer: number; explanation: string }[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = items.reduce((total, item, index) => (answers[index] === item.answer ? total + 1 : total), 0);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-ink/60">
          {submitted ? `Skor contoh: ${score}/${items.length}` : `${Object.keys(answers).length}/${items.length} terjawab`}
        </p>
        {submitted && (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden /> Ulangi
          </button>
        )}
      </div>
      <ol className="mt-3 space-y-4">
        {items.map((item, qIndex) => (
          <li key={item.q}>
            <p className="text-sm font-semibold text-purple-deep">
              {qIndex + 1}. {item.q}
            </p>
            <div className="mt-2 grid gap-1.5">
              {item.options.map((option, oIndex) => {
                const chosen = answers[qIndex] === oIndex;
                const correct = submitted && oIndex === item.answer;
                const wrong = submitted && chosen && oIndex !== item.answer;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((prev) => ({ ...prev, [qIndex]: oIndex }))}
                    className={cn(
                      'flex items-start gap-2 rounded-xl border px-3 py-2 text-left text-xs transition',
                      correct
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : wrong
                          ? 'border-rose-300 bg-rose-50 text-rose-700'
                          : chosen
                            ? 'border-purple bg-lavender text-purple-deep'
                            : 'border-line bg-white text-ink/75 hover:border-purple/30',
                    )}
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current text-[0.55rem] font-bold">
                      {String.fromCharCode(65 + oIndex)}
                    </span>
                    {option}
                    {correct && <CheckCircle2 className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />}
                    {wrong && <X className="ml-auto mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-1.5 rounded-xl bg-lavender/40 p-2 text-[0.7rem] leading-relaxed text-purple-deep">
                <strong>Pembahasan:</strong> {item.explanation}
              </p>
            )}
          </li>
        ))}
      </ol>
      {!submitted && (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length < items.length}
          className="mt-3 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        >
          Periksa jawaban (contoh)
        </button>
      )}
      <p className="mt-2 text-[0.68rem] text-ink/50">Jawaban tidak disimpan karena halaman ini publik tanpa sesi pengguna.</p>
    </div>
  );
}
