import type { Metadata } from 'next';
import { MailX } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '이메일무단수집거부' };

export default async function NoEmailPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader section="안내" title="이메일무단수집거부" />
      <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row md:p-8">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
          <MailX className="h-7 w-7" />
        </span>
        <div className="space-y-3 text-[15px] leading-7 text-slate-700">
          <p className="font-bold text-slate-900">
            본 홈페이지에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여 무단으로 수집되는 것을 거부합니다.
          </p>
          <p>
            이를 위반하면 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 제50조의2(전자우편주소의 무단 수집행위 등 금지)에 따라 형사처벌을 받을
            수 있습니다.
          </p>
          <p className="text-sm text-slate-500">{s.unionName}</p>
        </div>
      </div>
    </PageContainer>
  );
}
