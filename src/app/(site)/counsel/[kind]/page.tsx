import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { Lock } from 'lucide-react';
import ApplicationForm from '@/components/ApplicationForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '고충게시판' };

/** 고충게시판: 누구나 글을 남기고, 내용은 관리자 > 접수 내역에서만 볼 수 있습니다 */
export default async function CounselPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  // 예전 주소(일반노무상담·산재상담)로 들어오면 고충게시판으로 이동
  if (kind === 'labor' || kind === 'injury') redirect('/counsel/board');
  if (kind !== 'board') notFound();

  const s = await getSettings();

  return (
    <PageContainer>
      <PageHeader
        section="고충상담"
        title="고충게시판"
        desc="임금체불, 부당해고, 산업재해, 직장 내 괴롭힘 등 일터의 고충을 남겨주세요. 담당자가 확인 후 연락드립니다."
      />

      <p className="mt-6 flex items-start gap-2 rounded-xl bg-navy-50 p-4 text-sm text-slate-700">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
        <span>
          작성하신 글은 홈페이지에 공개되지 않으며, 관리자만 확인할 수 있습니다. 전화 상담: <b className="text-navy">{s.sidebarPhone}</b> ·{' '}
          {s.workHours}
        </span>
      </p>

      <div className="mt-8">
        <ApplicationForm type="labor" />
      </div>
    </PageContainer>
  );
}
