import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { AlertTriangle, Database, HardDrive } from 'lucide-react';
import { AdminTitle, adminPage } from '@/components/admin/ui';
import { usingDevPassword } from '@/lib/auth';
import { dbList, isSupabase } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import { APPLICATION_LABEL, BOARD_LABEL, type Application, type Board, type Post } from '@/lib/types';

export default async function AdminDashboard() {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const [apps, pending, ...boardCounts] = await Promise.all([
    dbList<Application>('applications', { order: [['created_at', 'desc']], limit: 6 }),
    dbList<Application>('applications', { where: { status: 'pending' }, limit: 1 }),
    ...(['notice', 'press', 'gallery', 'agreement', 'law', 'education', 'free'] as Board[]).map((b) =>
      dbList<Post>('posts', { where: { board: b }, limit: 1 }),
    ),
  ]);
  const boards = ['notice', 'press', 'gallery', 'agreement', 'law', 'education', 'free'] as Board[];

  return (
    <div className={adminPage}>
      <AdminTitle title="대시보드" desc="홈페이지 현황과 최근 접수 내역입니다." />

      <div className="mb-6 space-y-3">
        <div className={`flex items-start gap-3 rounded-xl p-4 text-sm ${isSupabase ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
          {isSupabase ? <Database className="mt-0.5 h-5 w-5 shrink-0" /> : <HardDrive className="mt-0.5 h-5 w-5 shrink-0" />}
          <p>
            {isSupabase ? (
              <>
                <b>Supabase 연동 모드</b> — 데이터와 업로드 파일이 Supabase(DB·Storage)에 저장됩니다.
              </>
            ) : (
              <>
                <b>로컬 Mock 모드</b> — Supabase 환경변수가 없어 로컬 파일(<code>.data/</code>)에 임시 저장 중입니다. 실제 운영 전에
                <code> .env.local </code>에 Supabase 키를 설정하세요. (Vercel에서는 Mock 데이터가 보존되지 않습니다)
              </>
            )}
          </p>
        </div>
        {usingDevPassword() && (
          <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              임시 비밀번호(<b>admin1234</b>)를 사용 중입니다. 운영 환경에서는 <code>ADMIN_PASSWORD</code> 환경변수를 반드시 설정하세요.
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/applications" className="card p-5 hover:shadow-lg">
          <p className="text-sm text-slate-500">처리 대기 접수</p>
          <p className="mt-1 text-3xl font-extrabold text-amber-600">{pending.total}</p>
        </Link>
        {boards.slice(0, 3).map((b, i) => (
          <Link key={b} href={`/admin/posts?board=${b}`} className="card p-5 hover:shadow-lg">
            <p className="text-sm text-slate-500">{BOARD_LABEL[b]}</p>
            <p className="mt-1 text-3xl font-extrabold text-navy">{boardCounts[i].total}</p>
          </Link>
        ))}
      </div>

      <section className="card mt-8 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">최근 접수</h2>
          <Link href="/admin/applications" className="text-sm text-navy-500 hover:underline">
            전체 보기
          </Link>
        </div>
        <ul className="divide-y divide-slate-100 text-sm">
          {apps.rows.length === 0 && <li className="py-6 text-center text-slate-400">접수 내역이 없습니다.</li>}
          {apps.rows.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-2.5">
              <span className="w-28 shrink-0 font-medium text-navy">{APPLICATION_LABEL[a.type]}</span>
              <span className="flex-1 truncate">{a.name}</span>
              <time className="text-slate-400">{formatDateTime(a.created_at)}</time>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${a.status === 'done' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {a.status === 'done' ? '상담완료' : '접수대기'}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
