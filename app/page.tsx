import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import {
  FaqTeaser,
  FeatureSection,
  FinalCta,
  Hero,
  HowItWorks,
  ProgramSection,
  TrustStrip,
  WhySection,
} from '@/components/marketing/LandingSections';
import { getSessionUser } from '@/lib/supabase/server';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'LearnyBee — From learning to doing.', description: 'Platform pembelajaran dan pengembangan bisnis untuk pelajar, mahasiswa, dan pelaku UMKM. Temukan cara belajarmu, lalu wujudkan idemu.', path: '/' });

export default async function LandingPage() {
  const { user } = await getSessionUser();
  return (
    <>
      <SiteHeader signedIn={Boolean(user)} />
      <main>
        <Hero />
        <TrustStrip />
        <ProgramSection />
        <FeatureSection />
        <WhySection />
        <HowItWorks />
        <FaqTeaser />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
