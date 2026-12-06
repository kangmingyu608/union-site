import Link from 'next/link';
import { PageContainer } from '@/components/PageHeader';

export default function NotFound() {
  return (
    <PageContainer>
      <div className="py-24 text-center">
        <p className="text-6xl font-extrabold text-navy-100">404</p>
        <h1 className="mt-4 text-xl font-bold text-slate-900">페이지를 찾을 수 없습니다</h1>
        <p className="mt-2 text-slate-500">주소가 잘못되었거나 삭제된 페이지입니다.</p>
        <Link href="/" className="btn-primary mt-8">
          홈으로 돌아가기
        </Link>
      </div>
    </PageContainer>
  );
}
