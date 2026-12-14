'use client';
import { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, Bot, User, Info, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { Pill } from '@/components/ui/Badges';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

type Msg = { role: 'user' | 'assistant'; content: string; engine?: string; note?: string | null };

export type TutorConversation = {
  id: string;
  title: string;
  messages: { role: 'user' | 'assistant'; content: string; at?: string }[];
  updated_at: string;
};

const LEVELS = [
  { value: 'sd', label: 'SD (kelas 4–6)' },
  { value: 'smp', label: 'SMP' },
  { value: 'sma', label: 'SMA' },
  { value: 'utbk', label: 'Persiapan UTBK' },
  { value: 'kuliah', label: 'Mahasiswa' },
  { value: 'umkm', label: 'Pelaku UMKM' },
];

const SUGGESTIONS = [
  'Jelaskan langkah pertama menyelesaikan 3x + 5 = 20',
  'Bantu aku memahami perbedaan konduksi dan konveksi',
  'Bagaimana cara menghitung HPP per produk?',
  'Beri petunjuk untuk soal silogisme, bukan jawabannya',
];

const GREETING: Msg = {
  role: 'assistant',
  content:
    'Hai! Aku Bee, tutor LearnyBee. Aku akan membantumu memahami materi dengan petunjuk bertahap — bukan sekadar memberi jawaban.\n\nCeritakan materi atau soal yang sedang kamu pelajari, dan sebutkan bagian mana yang sudah kamu pahami.',
};

export function TutorClient({
  initialTopic,
  levelDefault,
  conversations = [],
}: {
  initialTopic?: string;
  levelDefault: string;
  conversations?: TutorConversation[];
}) {
  const { lang } = useLanguage();
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [savedConversations, setSavedConversations] = useState<TutorConversation[]>(conversations);
  const [input, setInput] = useState(initialTopic ? `Aku ingin memahami materi: ${initialTopic}` : '');
  const [level, setLevel] = useState(LEVELS.some((l) => l.value === levelDefault) ? levelDefault : 'smp');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [engine, setEngine] = useState<'ai' | 'guide' | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  async function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setError(null);
    const nextMessages: Msg[] = [...messages, { role: 'user', content }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.filter((m) => m.content !== GREETING.content).map((m) => ({ role: m.role, content: m.content })),
          level,
          language: lang,
          conversation_id: conversationId ?? undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? 'Bee tidak dapat menjawab saat ini.');
        setLoading(false);
        return;
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply, engine: data.engine, note: data.note }]);
      setEngine(data.engine === 'ai' ? 'ai' : 'guide');
      if (data.conversation_id) setConversationId(data.conversation_id);
    } catch {
      setError('Koneksi ke Tutor Bee gagal. Periksa jaringan lalu coba lagi.');
    }
    setLoading(false);
  }

  function resume(conversation: TutorConversation) {
    const history: Msg[] = (conversation.messages ?? [])
      .filter((m) => m.content && (m.role === 'user' || m.role === 'assistant'))
      .map((m) => ({ role: m.role, content: m.content }));
    setMessages([GREETING, ...history]);
    setConversationId(conversation.id);
    setEngine(null);
    setError(null);
  }

  function startNew() {
    setMessages([GREETING]);
    setConversationId(null);
    setEngine(null);
    setError(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Pill tone="lavender">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Tutor AI Bee
          </Pill>
          <h1 className="mt-3 h-serif-lg">Tanya Bee</h1>
          <p className="lead mt-1.5 max-w-2xl">
            Bee menjelaskan bertahap, memberi petunjuk, dan jujur bila tidak yakin. Sesuaikan jenjang agar penjelasan tepat sasaran.
          </p>
        </div>
        <div className="w-full max-w-[13rem]">
          <label htmlFor="level" className="field-label">
            Jenjang
          </label>
          <Select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
            {LEVELS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {engine === 'guide' && (
        <Alert tone="warning" title="Mode panduan (AI belum aktif)">
          Balasan dibuat oleh panduan belajar otomatis LearnyBee, bukan model AI. Aktifkan{' '}
          <code className="rounded bg-white/70 px-1">GEMINI_API_KEY</code> (gratis) atau{' '}
          <code className="rounded bg-white/70 px-1">AI_API_KEY</code> di server untuk jawaban AI generatif.
        </Alert>
      )}

      <Card className="flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-2 border-b border-line bg-lavender/30 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-purple text-white">
              <Bot className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold text-purple-deep">Bee</p>
              <p className="text-[0.65rem] text-ink/60">{loading ? 'sedang menulis…' : 'Tutor LearnyBee'}</p>
            </div>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setMessages([GREETING]);
              setConversationId(null);
              setEngine(null);
            }}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Mulai baru
          </Button>
        </div>

        <div className="max-h-[52dvh] min-h-[320px] flex-1 space-y-4 overflow-y-auto p-4 scroll-thin">
          {messages.map((message, index) => (
            <div key={index} className={cn('flex gap-2.5', message.role === 'user' ? 'flex-row-reverse' : 'flex-row')}>
              <span
                className={cn(
                  'grid h-8 w-8 shrink-0 place-items-center rounded-full',
                  message.role === 'user' ? 'bg-honey text-purple-deep' : 'bg-purple text-white',
                )}
              >
                {message.role === 'user' ? <User className="h-4 w-4" aria-hidden /> : <Bot className="h-4 w-4" aria-hidden />}
              </span>
              <div
                className={cn(
                  'max-w-[86%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                  message.role === 'user' ? 'bg-honey/30 text-purple-deep' : 'bg-lavender/50 text-ink/90',
                )}
              >
                <div className="whitespace-pre-line">{message.content}</div>
                {message.note && (
                  <p className="mt-2 flex items-start gap-1.5 rounded-xl bg-white/70 p-2 text-[0.68rem] leading-relaxed text-ink/70">
                    <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
                    {message.note}
                  </p>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-purple text-white">
                <Bot className="h-4 w-4" aria-hidden />
              </span>
              <div className="flex items-center gap-1 rounded-2xl bg-lavender/50 px-4 py-3" aria-label="Bee sedang menulis">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple"
                    style={{ animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => send(suggestion)}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-purple-deep transition hover:border-purple/40 hover:bg-lavender/40"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="border-t border-line bg-white p-3"
        >
          {error && <Alert tone="error" className="mb-2">{error}</Alert>}
          <div className="flex items-end gap-2">
            <label htmlFor="bee-input" className="sr-only">
              Tulis pertanyaan untuk Bee
            </label>
            <textarea
              id="bee-input"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Tulis pertanyaanmu… (Enter untuk kirim, Shift+Enter untuk baris baru)"
              className="field max-h-32 min-h-[52px] flex-1 resize-none py-2.5"
            />
            <Button type="submit" loading={loading} disabled={!input.trim()} className="h-[52px] px-5">
              <Send className="h-4 w-4 flip" aria-hidden />
              <span className="sr-only sm:not-sr-only">Kirim</span>
            </Button>
          </div>
        </form>
      </Card>

      {savedConversations.length > 0 && (
        <Card className="card-pad">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-sans text-sm font-bold text-purple-deep">Percakapan sebelumnya</h2>
            <span className="text-[0.65rem] text-ink/50">Tersimpan di akunmu</span>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {savedConversations.map((conversation) => (
              <li key={conversation.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-purple-deep">{conversation.title || 'Percakapan'}</p>
                  <p className="text-xs text-ink/55">
                    {conversation.messages?.length ?? 0} pesan ·{' '}
                    {new Date(conversation.updated_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => resume(conversation)}>
                  Lanjutkan
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <p className="text-[0.68rem] leading-relaxed text-ink/55">
        Bee dapat membuat kesalahan. Selalu periksa jawaban dengan materi pelajaran dan sumber resmi. Bee tidak menyimpan data
        sensitif dan tidak dimaksudkan sebagai pengganti guru atau dosen.
      </p>
    </div>
  );
}
