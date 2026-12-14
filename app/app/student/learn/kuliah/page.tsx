import type { Metadata } from 'next';
import { requireMode } from '@/lib/auth';
import { MajorPicker } from '@/components/student/MajorPicker';

export const metadata: Metadata = { title: 'Mahasiswa · Pilih Jurusan' };

export default async function CollegePage() {
  await requireMode('student');
  return <MajorPicker />;
}
