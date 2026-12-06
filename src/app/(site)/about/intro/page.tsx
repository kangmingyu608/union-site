import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '노조소개' };

export default async function IntroPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="노조소개" />
      <div className="mt-8 rounded-2xl bg-navy-50 p-6 md:p-8">
        <p className="text-sm font-bold text-navy-500">{s.unionName}</p>
        <p className="mt-1 text-xl font-extrabold text-navy md:text-2xl">노동자의 권리를 지키는 든든한 동반자</p>
      </div>
      <div className="prose-ko mt-8">{s.introText}</div>
    </PageContainer>
  );
}
