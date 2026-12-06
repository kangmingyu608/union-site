import type { Metadata } from 'next';
import ApplicationForm from '@/components/ApplicationForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';
import { safeHref } from '@/lib/utils';

export const metadata: Metadata = { title: '조합가입신청' };

export default async function ApplyPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader
        section="조합가입안내"
        title="조합가입신청"
        desc="아래 내용을 작성해 제출하시면 담당자가 확인 후 연락드립니다. 조합비 납부는 CMS 자동이체 버튼으로 신청하실 수 있습니다."
      />
      <div className="mt-8">
        <ApplicationForm type="join" cmsUrl={safeHref(s.cmsUrl)} cmsLabel={s.cmsLabel} />
      </div>
    </PageContainer>
  );
}
