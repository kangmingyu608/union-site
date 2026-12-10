import type { Metadata } from 'next';
import IntroSections from '@/components/intro/IntroSections';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '노조소개' };

export default async function IntroPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="노조소개" />
      <div className="mt-8">
        <IntroSections sections={s.introSections} />
      </div>
    </PageContainer>
  );
}
