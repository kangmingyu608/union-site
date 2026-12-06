import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import PaidActivityForm from '@/components/PaidActivityForm';

export const metadata: Metadata = { title: '유급조합활동신청' };

export default function PaidActivityPage() {
  return (
    <PageContainer>
      <PageHeader
        section="유급조합활동"
        title="유급조합활동신청"
        desc="소속, 직급, 활동 날짜, 교육시간과 해당 내용을 적어 제출해 주세요. 담당자가 확인 후 처리합니다."
      />
      <div className="mt-8">
        <PaidActivityForm />
      </div>
    </PageContainer>
  );
}
