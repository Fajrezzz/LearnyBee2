import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { SummarizeClient } from '@/components/student/SummarizeClient';
import { modeInfo } from '@/lib/ai/provider';
import { Alert } from '@/components/ui/Feedback';

export const metadata: Metadata = { title: 'Ringkas Materi' };

export default async function SummarizePage() {
  const { supabase, user } = await requireMode('student');
  const { data: history } = await supabase
    .from('summaries')
    .select('id, source_title, engine, created_at, content')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(6);
  const info = modeInfo();

  return (
    <div className="space-y-5">
      {info.mode === 'extractive' && (
        <Alert tone="warning" title="Fitur AI belum aktif">
          Kunci API model bahasa belum dikonfigurasi di server (<code className="rounded bg-white/70 px-1">AI_API_KEY</code>). Ringkasan
          tetap dapat dibuat menggunakan peringkas ekstraktif otomatis yang mengambil kalimat utama dari materi. Aplikasi tidak akan
          menampilkan hasil AI palsu. Untuk mengaktifkan AI generatif, administrator perlu menetapkan variabel lingkungan tersebut.
        </Alert>
      )}
      <SummarizeClient history={history ?? []} />
    </div>
  );
}
