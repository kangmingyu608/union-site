import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '위원장인사말' };

export default async function GreetingPage() {
  const s = await getSettings();
  const images = s.greetingImages.filter(Boolean);
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="위원장인사말" />
      {images.length > 0 ? (
        // 관리자가 올린 인사말 사진을 위에서부터 이어서 보여 줌
        <div className="mt-8 overflow-hidden rounded-2xl">
          {images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={i === 0 ? `${s.chairmanTitle} ${s.chairmanName} 인사말` : ''}
              className="block h-auto w-full"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      ) : (
        <>
          <div className="prose-ko mt-8">{s.greetingText}</div>
          <p className="mt-10 text-right text-slate-700">
            {s.chairmanTitle}
            <span className="ml-3 text-xl font-extrabold text-navy">{s.chairmanName}</span>
          </p>
        </>
      )}
    </PageContainer>
  );
}
