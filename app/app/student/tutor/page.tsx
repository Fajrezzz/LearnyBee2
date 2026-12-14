import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { TutorClient } from '@/components/student/TutorClient';
import { modeInfo } from '@/lib/ai/provider';
import type { TutorConversation } from '@/components/student/TutorClient';
import { Alert } from '@/components/ui/Feedback';

export const metadata: Metadata = { title: 'Tutor Bee' };

export default async function TutorPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { supabase, user, profile } = await requireMode('student');
  const { topic } = await searchParams;
  const info = modeInfo();
  const { data: conversations } = await supabase
    .from('ai_conversations')
    .select('id, title, messages, updated_at')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(8);
  return (
    <div className="space-y-4">
      {info.mode === 'extractive' && (
        <Alert tone="warning" title="Tutor AI belum aktif">
          Kunci API model bahasa belum dikonfigurasi di server. Tambahkan{' '}
          <code className="rounded bg-white/70 px-1">GEMINI_API_KEY</code> (gratis dari Google AI Studio) atau{' '}
          <code className="rounded bg-white/70 px-1">AI_API_KEY</code> di Vercel, lalu redeploy. Untuk sementara Bee berjalan
          dalam mode panduan belajar otomatis, bukan generatif AI.
        </Alert>
      )}
      <TutorClient
        initialTopic={topic}
        levelDefault={profile.education_level ?? 'smp'}
        conversations={(conversations ?? []) as TutorConversation[]}
      />
    </div>
  );
}
