import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';
import ApplicationForm from '@/components/ApplicationForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbList, getSettings } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { APPLICATION_LABEL, type Application, type ApplicationType } from '@/lib/types';
import { cn } from '@/lib/utils';

const KINDS = ['labor', 'injury'];
const DESC: Record<string, string> = {
  labor: '임금체불, 부당해고, 직장 내 괴롭힘 등 일터의 고충을 남겨주세요. 담당자가 확인 후 연락드립니다.',
  injury: '업무 중 사고·질병으로 어려움을 겪고 계신가요? 산재 신청 절차 안내와 권리구제를 도와드립니다.',
};

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }): Promise<Metadata> {
  return { title: APPLICATION_LABEL[(await params).kind as ApplicationType] ?? '고충상담' };
}

const mask = (name: string) => (name.length <= 1 ? name : name[0] + '○'.repeat(name.length - 1));

export default async function CounselPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.includes(kind)) notFound();

  const [s, recent] = await Promise.all([
    getSettings(),
    dbList<Application>('applications', { where: { type: kind }, order: [['created_at', 'desc']], limit: 8 }),
  ]);

  return (
    <PageContainer>
      <PageHeader section="고충상담" title={APPLICATION_LABEL[kind as ApplicationType]} desc={DESC[kind]} />

      <div className="mt-6 rounded-xl bg-navy-50 p-4 text-sm text-slate-700">
        전화 상담: <b className="text-navy">{s.sidebarPhone}</b> · {s.workHours}
      </div>

      <div className="mt-8">
        <ApplicationForm type={kind as ApplicationType} />
      </div>

      <h2 className="mb-3 mt-14 text-lg font-bold text-navy">최근 상담 접수 현황</h2>
      <ul className="divide-y divide-slate-200 border-y-2 border-navy text-sm">
        {recent.rows.length === 0 && <li className="py-8 text-center text-slate-400">접수 내역이 없습니다.</li>}
        {recent.rows.map((a) => (
          <li key={a.id} className="flex items-center gap-3 px-2 py-3.5">
            <span className="min-w-0 flex-1 truncate">
              {a.is_secret ? (
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Lock className="h-3.5 w-3.5" /> 비밀글입니다.
                </span>
              ) : (
                <span className="font-medium text-slate-800">{a.title}</span>
              )}
            </span>
            <span className="hidden text-slate-500 sm:block">{mask(a.name)}</span>
            <time className="text-slate-400">{formatDate(a.created_at)}</time>
            <span
              className={cn(
                'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                a.status === 'done' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
              )}
            >
              {a.status === 'done' ? '상담완료' : '접수대기'}
            </span>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
