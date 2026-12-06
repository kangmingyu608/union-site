import type { Metadata } from 'next';
import AdminNav from '@/components/admin/AdminNav';
import LoginForm from '@/components/admin/LoginForm';
import { adminConfigured, isAdmin, usingDevPassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: { default: '관리자', template: '%s | 관리자' },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // 비밀번호 인증을 통과하지 못하면 어떤 관리자 화면도 렌더링하지 않고 로그인 폼만 보여줍니다.
  if (!(await isAdmin())) {
    return <LoginForm configured={adminConfigured()} devPassword={usingDevPassword()} />;
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      {children}
    </div>
  );
}
