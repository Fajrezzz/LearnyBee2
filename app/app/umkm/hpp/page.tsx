import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { HppClient } from '@/components/umkm/HppClient';
import { getIdea } from '@/lib/content/ideas';
import type { HppResult } from '@/lib/types';

export const metadata: Metadata = { title: 'Kalkulator HPP' };

export default async function HppPage({ searchParams }: { searchParams: Promise<{ idea?: string }> }) {
  const { idea: ideaSlug } = await searchParams;
  const { supabase, user } = await requireMode('umkm');
  const { data } = await supabase
    .from('hpp_calculations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(12);

  const idea = ideaSlug ? getIdea(ideaSlug) : undefined;
  const prefill = idea
    ? {
        productName: idea.detail.defaults.productName,
        batchYield: idea.detail.defaults.productCount,
        labour: idea.detail.defaults.laborCost,
        overhead: idea.detail.defaults.otherCost,
        margin: idea.detail.defaults.marginPercent,
        materials: idea.detail.ingredients.map((item) => ({
          name: `${item.name} (${item.qty})`,
          qty: '1',
          unitCost: String(item.price),
        })),
      }
    : undefined;

  return (
    <HppClient
      initialSaved={((data ?? []) as { id: string; product_name: string | null; result: HppResult; created_at: string }[]) ?? []}
      prefill={prefill}
    />
  );
}
