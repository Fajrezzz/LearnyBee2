'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Search, SlidersHorizontal } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/Field';
import { EmptyState } from '@/components/ui/Feedback';
import { createClient } from '@/lib/supabase/client';
import { CATEGORIES, IDEAS } from '@/lib/content/ideas';
import { formatIDR } from '@/lib/utils';

export function IdeasIndex({ favorites }: { favorites: string[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [favs, setFavs] = useState<string[]>(favorites);

  const filtered = useMemo(() => {
    return IDEAS.filter((idea) => {
      if (category !== 'all' && idea.category !== category) return false;
      if (difficulty !== 'all' && idea.difficulty !== difficulty) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return `${idea.name} ${idea.description} ${idea.subcategory} ${idea.tags.join(' ')}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [query, category, difficulty]);

  async function toggleFavorite(slug: string) {
    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    if (!authUser.user) return;
    if (favs.includes(slug)) {
      setFavs((prev) => prev.filter((s) => s !== slug));
      await supabase.from('idea_favorites').delete().eq('user_id', authUser.user.id).eq('idea_slug', slug);
    } else {
      setFavs((prev) => [...prev, slug]);
      await supabase.from('idea_favorites').insert({ user_id: authUser.user.id, idea_slug: slug });
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="h-serif-lg">Ide Bisnis</h1>
        <p className="lead mt-1 max-w-2xl">
          {IDEAS.length} ide usaha dalam {CATEGORIES.length} kategori, masing-masing dengan resep atau rincian bahan, modal awal, langkah
          eksekusi, dan tips pemasaran.
        </p>
      </div>

      <Card className="card-pad">
        <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden />
            <Input
              className="pl-9"
              placeholder="Cari ide, misalnya dimsum atau kopi…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari ide bisnis"
            />
          </div>
          <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Kategori">
            <option value="all">Semua kategori</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Tingkat kesulitan">
            <option value="all">Semua kesulitan</option>
            <option value="Mudah">Mudah</option>
            <option value="Sedang">Sedang</option>
            <option value="Menantang">Menantang</option>
          </Select>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-ink/55">
          <SlidersHorizontal className="h-3 w-3" aria-hidden /> Menampilkan {filtered.length} dari {IDEAS.length} ide
        </p>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" aria-hidden />}
          title="Ide tidak ditemukan"
          description="Coba kata kunci lain atau pilih kategori berbeda."
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((idea) => (
            <Card key={idea.slug} className="card-pad flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-wider text-purple/70">
                    {idea.category} · {idea.subcategory}
                  </p>
                  <h2 className="mt-1 font-serif text-lg font-semibold text-purple-deep">{idea.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavorite(idea.slug)}
                  aria-label={favs.includes(idea.slug) ? `Hapus ${idea.name} dari favorit` : `Simpan ${idea.name} ke favorit`}
                  aria-pressed={favs.includes(idea.slug)}
                  className={`rounded-full p-1.5 transition ${favs.includes(idea.slug) ? 'bg-rose-50 text-rose-500' : 'text-ink/30 hover:bg-lavender hover:text-purple'}`}
                >
                  <Heart className={`h-4 w-4 ${favs.includes(idea.slug) ? 'fill-current' : ''}`} aria-hidden />
                </button>
              </div>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink/70">{idea.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="pill bg-lavender text-purple-deep">Modal {formatIDR(idea.capital)}</span>
                <span className="pill bg-honey/40 text-[#6b4f00]">Margin ≈{idea.margin}%</span>
                <span className="pill bg-white text-ink/60">{idea.difficulty}</span>
              </div>
              <Link
                href={`/app/umkm/ideas/${idea.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple hover:underline"
              >
                Lihat detail <ArrowRight className="h-3 w-3 flip" aria-hidden />
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
