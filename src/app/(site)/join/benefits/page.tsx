import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '가입혜택안내' };

export default async function BenefitsPage() {
  const s = await getSettings();
  // 관리자에서 "제목|설명" 형식으로 한 줄씩 입력
  const items = s.benefitsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [title, ...rest] = l.split('|');
      return { title: title.trim(), desc: rest.join('|').trim() };
    });

  return (
    <PageContainer>
      <PageHeader section="조합가입안내" title="가입혜택안내" desc="조합원이 되시면 다음과 같은 혜택과 지원을 받으실 수 있습니다." />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((b) => (
          <div key={b.title} className="card flex gap-3 p-5">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-navy-500" />
            <div>
              <h2 className="font-bold text-slate-900">{b.title}</h2>
              {b.desc && <p className="mt-1 text-sm leading-6 text-slate-600">{b.desc}</p>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/join/apply" className="btn-primary px-10 py-3.5 text-base">
          조합 가입 신청하기
        </Link>
      </div>
    </PageContainer>
  );
}
