import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '위원장인사말' };

export default async function GreetingPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="위원장인사말" />
      <div className="prose-ko mt-8">{s.greetingText}</div>
      <p className="mt-10 text-right text-slate-700">
        {s.chairmanTitle}
        <span className="ml-3 text-xl font-extrabold text-navy">{s.chairmanName}</span>
      </p>
    </PageContainer>
  );
}
