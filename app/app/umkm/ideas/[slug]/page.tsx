import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireMode } from '@/lib/auth';
import { IdeaDetail } from '@/components/umkm/IdeaDetail';
import { IDEAS, getIdea } from '@/lib/content/ideas';

export function generateStaticParams() {
  return IDEAS.map((idea) => ({ slug: idea.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const idea = getIdea(slug);
  return { title: idea ? `Ide Bisnis: ${idea.name}` : 'Ide Bisnis' };
}

export default async function IdeaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idea = getIdea(slug);
  if (!idea) notFound();
  const { supabase, user } = await requireMode('umkm');
  const { data } = await supabase
    .from('idea_favorites')
    .select('idea_slug')
    .eq('user_id', user.id)
    .eq('idea_slug', slug)
    .maybeSingle();

  const ingredientTotal = idea.detail.ingredients.reduce((sum, item) => sum + item.price, 0);
  const { productCount, laborCost, otherCost, marginPercent } = idea.detail.defaults;
  const totalCost = ingredientTotal + laborCost + otherCost;
  const units = Math.max(1, productCount);
  const hppPerUnit = Math.round(totalCost / units);
  const suggestedPrice = Math.ceil(hppPerUnit / (1 - marginPercent / 100) / 500) * 500;

  return (
    <IdeaDetail
      idea={idea}
      isFavorite={!!data}
      ingredientTotal={ingredientTotal}
      hppPerUnit={hppPerUnit}
      suggestedPrice={suggestedPrice}
    />
  );
}
