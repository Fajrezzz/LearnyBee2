import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { LedgerClient } from '@/components/umkm/LedgerClient';
import type { LedgerEntry } from '@/lib/types';

export const metadata: Metadata = { title: 'Pembukuan' };

export default async function LedgerPage() {
  const { supabase, user } = await requireMode('umkm');
  const { data } = await supabase
    .from('ledger_entries')
    .select('*')
    .eq('user_id', user.id)
    .order('entry_date', { ascending: false })
    .limit(500);
  return <LedgerClient initial={(data as LedgerEntry[]) ?? []} />;
}
