import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { TutorClient } from '@/components/student/TutorClient';
import { modeInfo } from '@/lib/ai/provider';
import { Alert } from '@/components/ui/Feedback';

export const metadata: Metadata = { title: 'Tutor Bee' };

export default async function TutorPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { profile } = await requireMode('student');
  const { topic } = await searchParams;
  const info = modeInfo();
  return (
    <div className="space-y-4">
      {info.mode === 'extractive' && (
        <Alert tone="warning" title="Tutor AI belum aktif">
          Kunci API model bahasa belum dikonfigurasi di server. Bee berjalan dalam mode panduan belajar otomatis yang membantu
          menyusun langkah pengerjaan, bukan generatif AI. Setiap balasan diberi label keterbatasan.
        </Alert>
      )}
      <TutorClient initialTopic={topic} levelDefault={profile.education_level ?? 'smp'} />
    </div>
  );
}
