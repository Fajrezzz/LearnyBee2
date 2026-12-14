'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Gamepad2, Trophy, RotateCcw, Zap, Sparkles, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Badges';
import { Alert } from '@/components/ui/Feedback';
import { Tabs } from '@/components/ui/Tabs';
import { createClient } from '@/lib/supabase/client';
import { recordActivity } from '@/lib/activity';
import { cn } from '@/lib/utils';

const FAST_PAIRS = [
  { q: '7 × 8', a: '56' },
  { q: '144 ÷ 12', a: '12' },
  { q: 'Ibu kota Indonesia', a: 'Jakarta' },
  { q: 'H₂O adalah', a: 'Air' },
  { q: '15% dari 200', a: '30' },
  { q: 'Akar dari 81', a: '9' },
  { q: 'Lawan kata "tinggi"', a: 'Rendah' },
  { q: '3² + 4²', a: '25' },
  { q: 'Satuan gaya', a: 'Newton' },
  { q: 'Proses uap jadi titik air', a: 'Kondensasi' },
];

const MATCH_PAIRS = [
  { term: 'Fotosintesis', meaning: 'Proses tumbuhan membuat makanan' },
  { term: 'Inflasi', meaning: 'Kenaikan harga barang secara umum' },
  { term: 'HPP', meaning: 'Harga pokok produksi per unit' },
  { term: 'Diskriminan', meaning: 'b² − 4ac pada fungsi kuadrat' },
  { term: 'Silogisme', meaning: 'Penalaran dari dua premis menuju kesimpulan' },
  { term: 'Laba', meaning: 'Pemasukan dikurangi pengeluaran' },
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function GamesClient({ bestScores }: { bestScores: { game: string; score: number; xp: number; created_at: string }[] }) {
  const router = useRouter();
  const [game, setGame] = useState<'tebak-cepat' | 'pasangkan-kartu'>('tebak-cepat');
  const [scores, setScores] = useState(bestScores);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <Pill tone="honey">
          <Gamepad2 className="h-3.5 w-3.5" aria-hidden /> Main & Belajar
        </Pill>
        <h1 className="mt-3 h-serif-lg">Latihan ringan, ingatan kuat</h1>
        <p className="lead mt-2 max-w-2xl">
          Dua mini game singkat untuk mengasah ingatan dan kecepatan berpikir. XP bersifat virtual, tidak dapat dibeli, dan tidak
          berkaitan dengan perjudian atau uang sungguhan.
        </p>
      </div>

      <Tabs
        ariaLabel="Pilih mini game"
        value={game}
        onChange={(value) => setGame(value)}
        items={[
          { value: 'tebak-cepat', label: 'Tebak Cepat' },
          { value: 'pasangkan-kartu', label: 'Pasangkan Kartu' },
        ]}
        className="max-w-md"
      />

      {error && <Alert tone="error">{error}</Alert>}

      {game === 'tebak-cepat' ? (
        <FastGuess onError={setError} onSaved={(entry) => { setScores((prev) => [entry, ...prev]); router.refresh(); }} />
      ) : (
        <MatchCards onError={setError} onSaved={(entry) => { setScores((prev) => [entry, ...prev]); router.refresh(); }} />
      )}

      <Card className="card-pad">
        <h2 className="font-sans text-sm font-bold text-purple-deep">Skor terakhir</h2>
        {scores.length === 0 ? (
          <p className="mt-2 text-xs text-ink/60">Belum ada skor tersimpan. Selesaikan satu sesi mini game untuk mencatat skor.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {scores.slice(0, 8).map((score, i) => (
              <li key={`${score.game}-${score.created_at}-${i}`} className="flex items-center justify-between gap-2 py-2 text-sm">
                <span className="font-semibold text-purple-deep">{score.game === 'tebak-cepat' ? 'Tebak Cepat' : 'Pasangkan Kartu'}</span>
                <span className="text-ink/60">{score.score} poin · +{score.xp} XP</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function FastGuess({
  onError,
  onSaved,
}: {
  onError: (message: string | null) => void;
  onSaved: (entry: { game: string; score: number; xp: number; created_at: string }) => void;
}) {
  const [stage, setStage] = useState<'idle' | 'playing' | 'done'>('idle');
  const [deck, setDeck] = useState(() => shuffle(FAST_PAIRS).slice(0, 8));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const persistingRef = useRef(false);

  useEffect(() => {
    if (stage !== 'playing') return;
    if (timeLeft <= 0) {
      setStage('done');
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [stage, timeLeft]);

  useEffect(() => {
    if (stage === 'done' && !saved && !persistingRef.current) void persist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  useEffect(() => {
    if (index >= deck.length && stage === 'playing') setStage('done');
  }, [index, deck.length, stage]);

  async function persist() {
    // StrictMode may run the effect twice before `saved` flips; guard the insert.
    if (persistingRef.current) return;
    persistingRef.current = true;
    setSaving(true);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      onError('Sesi berakhir. Silakan masuk kembali.');
      persistingRef.current = false;
      setSaving(false);
      return;
    }
    const xp = Math.max(5, Math.round(score / 5));
    const { data, error } = await supabase
      .from('game_scores')
      .insert({ user_id: userData.user.id, game: 'tebak-cepat', score, xp })
      .select('*')
      .maybeSingle();
    if (error) {
      onError(`Gagal menyimpan skor: ${error.message}`);
      persistingRef.current = false;
      setSaving(false);
      return;
    }
    await recordActivity(supabase, userData.user.id, { kind: 'game', title: 'Mini game: Tebak Cepat', detail: `Skor ${score}`, xp });
    onSaved({ game: 'tebak-cepat', score, xp, created_at: data?.created_at ?? new Date().toISOString() });
    setSaved(true);
    setSaving(false);
    persistingRef.current = false;
  }

  function check() {
    const current = deck[index];
    if (!current) return;
    const ok = answer.trim().toLowerCase() === current.a.toLowerCase();
    setFeedback(ok ? 'correct' : 'wrong');
    if (ok) setScore((s) => s + 10 + Math.max(0, Math.floor(timeLeft / 10)));
    setTimeout(() => {
      setFeedback(null);
      setAnswer('');
      setIndex((i) => i + 1);
    }, 550);
  }

  const current = deck[index];

  if (stage === 'idle') {
    return (
      <Card className="card-pad text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-honey/40 text-purple-deep">
          <Zap className="h-8 w-8" aria-hidden />
        </span>
        <h2 className="mt-4 font-serif text-xl font-semibold text-purple-deep">Tebak Cepat</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/75">
          Jawab delapan pertanyaan singkat dalam 60 detik. Jawaban benar memberi 10 poin ditambah bonus waktu tersisa.
        </p>
        <Button
          size="lg"
          className="mt-5"
          onClick={() => {
            setDeck(shuffle(FAST_PAIRS).slice(0, 8));
            setIndex(0);
            setScore(0);
            setTimeLeft(60);
            setSaved(false);
            persistingRef.current = false;
            setStage('playing');
          }}
        >
          Mulai bermain
        </Button>
      </Card>
    );
  }

  if (stage === 'done') {
    return (
      <Card className="card-pad text-center">
        <Trophy className="mx-auto h-8 w-8 text-honey-deep" aria-hidden />
        <h2 className="mt-3 font-serif text-xl font-semibold text-purple-deep">Selesai! Skor {score}</h2>
        <p className="mt-1 text-sm text-ink/70">{saving ? 'Menyimpan skor…' : saved ? 'Skor tersimpan di akunmu.' : 'Skor belum tersimpan.'}</p>
        <Button
          className="mt-4"
          variant="outline"
          onClick={() => {
            setStage('idle');
            setSaved(false);
            persistingRef.current = false;
          }}
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> Main lagi
        </Button>
      </Card>
    );
  }

  return (
    <Card className="card-pad">
      <div className="flex items-center justify-between">
        <Pill tone="white">
          <Clock className="h-3.5 w-3.5" aria-hidden /> {timeLeft}s
        </Pill>
        <Pill tone="honey">Skor {score}</Pill>
      </div>
      <p className="mt-6 text-center text-[0.65rem] font-bold uppercase tracking-wider text-ink/50">Soal {index + 1} dari {deck.length}</p>
      <p className="mt-2 text-center font-serif text-2xl font-semibold text-purple-deep">{current?.q}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
        className="mx-auto mt-5 flex max-w-sm gap-2"
      >
        <input
          aria-label="Jawabanmu"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Tulis jawaban…"
          autoFocus
          className={cn('field text-center', feedback === 'correct' && 'border-emerald-400 bg-emerald-50', feedback === 'wrong' && 'border-rose-300 bg-rose-50')}
        />
        <Button type="submit" disabled={!answer.trim()}>
          Kirim
        </Button>
      </form>
      <p className="mt-3 text-center text-xs text-ink/55">{feedback === 'correct' ? '✓ Benar!' : feedback === 'wrong' ? `Belum tepat — jawabannya ${current?.a}` : 'Tekan Enter untuk mengirim'}</p>
    </Card>
  );
}

function MatchCards({
  onError,
  onSaved,
}: {
  onError: (message: string | null) => void;
  onSaved: (entry: { game: string; score: number; xp: number; created_at: string }) => void;
}) {
  const pairs = useMemo(() => shuffle(MATCH_PAIRS).slice(0, 5), []);
  const [cards, setCards] = useState(() =>
    shuffle(
      pairs.flatMap((pair) => [
        { key: pair.term, match: pair.term, text: pair.term, kind: 'term' as const },
        { key: pair.term, match: pair.term, text: pair.meaning, kind: 'meaning' as const },
      ]),
    ),
  );
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const persistingRef = useRef(false);
  const done = matched.length === pairs.length;

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [a, b] = flipped;
    const first = cards[a];
    const second = cards[b];
    setMoves((m) => m + 1);
    if (first.match === second.match && first.kind !== second.kind) {
      setMatched((prev) => [...prev, first.match]);
      setFlipped([]);
    } else {
      const timer = setTimeout(() => setFlipped([]), 750);
      return () => clearTimeout(timer);
    }
  }, [flipped, cards]);

  useEffect(() => {
    if (done && !saved && !persistingRef.current) void persist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  async function persist() {
    if (persistingRef.current) return;
    persistingRef.current = true;
    setSaving(true);
    const score = Math.max(10, pairs.length * 20 - moves * 2);
    const xp = Math.max(5, Math.round(score / 6));
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      onError('Sesi berakhir. Silakan masuk kembali.');
      persistingRef.current = false;
      setSaving(false);
      return;
    }
    const { data, error } = await supabase
      .from('game_scores')
      .insert({ user_id: userData.user.id, game: 'pasangkan-kartu', score, xp })
      .select('*')
      .maybeSingle();
    if (error) {
      onError(`Gagal menyimpan skor: ${error.message}`);
      persistingRef.current = false;
      setSaving(false);
      return;
    }
    await recordActivity(supabase, userData.user.id, { kind: 'game', title: 'Mini game: Pasangkan Kartu', detail: `Skor ${score}`, xp });
    onSaved({ game: 'pasangkan-kartu', score, xp, created_at: data?.created_at ?? new Date().toISOString() });
    setSaved(true);
    setSaving(false);
    persistingRef.current = false;
  }

  return (
    <Card className="card-pad">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-semibold text-purple-deep">Pasangkan istilah dengan artinya</h2>
        <Pill tone="white">{moves} langkah</Pill>
      </div>
      <p className="mt-1 text-xs text-ink/60">Balik dua kartu. Cocokkan istilah dengan arti yang sesuai.</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {cards.map((card, i) => {
          const isFlipped = flipped.includes(i) || matched.includes(card.match);
          const isMatched = matched.includes(card.match);
          return (
            <button
              key={`${card.text}-${i}`}
              onClick={() => {
                if (isFlipped || flipped.length === 2) return;
                setFlipped((prev) => [...prev, i]);
              }}
              className={cn(
                'min-h-[86px] rounded-2xl border p-3 text-left text-xs font-semibold transition',
                isMatched
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : isFlipped
                    ? 'border-purple bg-lavender/70 text-purple-deep'
                    : 'border-line bg-white text-transparent hover:border-purple/40 hover:bg-lavender/30',
              )}
              aria-label={isFlipped ? card.text : 'Kartu tertutup'}
            >
              {isFlipped ? card.text : <span className="grid h-full place-items-center text-2xl text-purple/40">?</span>}
            </button>
          );
        })}
      </div>
      {done && (
        <Alert tone="success" className="mt-4">
          <strong className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Semua kartu cocok!
          </strong>
          <span className="mt-1 block">
            Diselesaikan dalam {moves} langkah. {saving ? 'Menyimpan skor…' : saved ? 'Skor tersimpan di akunmu.' : ''}
          </span>
        </Alert>
      )}
      <Button
        variant="outline"
        className="mt-4"
        onClick={() => {
          setCards(
            shuffle(
              pairs.flatMap((pair) => [
                { key: pair.term, match: pair.term, text: pair.term, kind: 'term' as const },
                { key: pair.term, match: pair.term, text: pair.meaning, kind: 'meaning' as const },
              ]),
            ),
          );
          setFlipped([]);
          setMatched([]);
          setMoves(0);
          setSaved(false);
          persistingRef.current = false;
        }}
      >
        <RotateCcw className="h-4 w-4" aria-hidden /> Acak ulang
      </Button>
    </Card>
  );
}
