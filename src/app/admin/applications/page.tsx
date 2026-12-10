import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { Download, Lock, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Flash, adminPage } from '@/components/admin/ui';
import Pagination from '@/components/Pagination';
import { dbList } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import { APPLICATION_LABEL, type Application, type ApplicationType } from '@/lib/types';
import { cn, toInt } from '@/lib/utils';
import { deleteApplication, updateApplicationStatus } from '../actions';

export const metadata = { title: '접수 내역' };

// 산재상담(injury)은 예전 메뉴라 예전 접수가 남아 있을 때만 탭을 보여줌
const TYPES: ApplicationType[] = ['join', 'labor', 'paid', 'supply', 'injury'];
const PAGE_SIZE = 20;

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; status?: string; page?: string; saved?: string; error?: string }>;
}) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const type = (TYPES.includes(sp.type as ApplicationType) ? sp.type : 'join') as ApplicationType;
  const status = sp.status === 'pending' || sp.status === 'done' ? sp.status : undefined;
  const page = toInt(sp.page);

  const [list, pending, injuryAll] = await Promise.all([
    dbList<Application>('applications', {
      where: { type, status },
      order: [['created_at', 'desc']],
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
    }),
    dbList<Application>('applications', { where: { status: 'pending' }, limit: 1000 }),
    dbList<Application>('applications', { where: { type: 'injury' }, limit: 1 }),
  ]);
  const tabs = TYPES.filter((t) => t !== 'injury' || injuryAll.total > 0 || type === 'injury');
  const pendingBy = (t: ApplicationType) => pending.rows.filter((r) => r.type === t).length;
  const isJoin = type === 'join';
  const isPaid = type === 'paid';
  const isSupply = type === 'supply';
  const doneLabel = isSupply ? '발송완료' : isPaid ? '처리완료' : '상담완료';
  const back = `/admin/applications?type=${type}${status ? `&status=${status}` : ''}${page > 1 ? `&page=${page}` : ''}`;
  const exportHref = `/admin/applications/export?type=${type}${status ? `&status=${status}` : ''}`;

  return (
    <div className={adminPage}>
      <AdminTitle title="접수 내역" desc="조합가입신청, 고충게시판, 유급조합활동신청 접수 목록입니다. 모두 관리자만 볼 수 있습니다. 처리 상태를 바꾸고 엑셀(CSV)로 내려받을 수 있습니다.">
        <a href={exportHref} className="btn-primary">
          <Download className="h-4 w-4" /> 엑셀(CSV) 다운로드
        </a>
      </AdminTitle>
      <Flash saved={sp.saved} error={sp.error} />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 overflow-x-auto border-b border-slate-200">
          {tabs.map((t) => (
            <Link
              key={t}
              href={`/admin/applications?type=${t}`}
              className={cn(
                'flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm',
                t === type ? 'border-navy font-bold text-navy' : 'border-transparent text-slate-500 hover:text-slate-800',
              )}
            >
              {APPLICATION_LABEL[t]}
              {pendingBy(t) > 0 && <span className="rounded-full bg-amber-500 px-1.5 text-xs font-bold text-white">{pendingBy(t)}</span>}
            </Link>
          ))}
        </div>
        <div className="flex gap-1 text-sm">
          {[
            [undefined, '전체'],
            ['pending', '접수대기'],
            ['done', doneLabel],
          ].map(([v, l]) => (
            <Link
              key={l}
              href={`/admin/applications?type=${type}${v ? `&status=${v}` : ''}`}
              className={cn('rounded-full px-3 py-1', v === status ? 'bg-navy text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50')}
            >
              {l}
            </Link>
          ))}
        </div>
      </div>

      <p className="mb-2 text-sm text-slate-500">
        총 <b className="text-navy">{list.total}</b>건
      </p>
      <div className="space-y-3">
        {list.rows.length === 0 && <p className="card py-14 text-center text-slate-400">접수 내역이 없습니다.</p>}
        {list.rows.map((a) => (
          <article key={a.id} className="card p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <b className="text-base text-slate-900">{a.name}</b>
                  {a.phone && (
                    <a href={`tel:${a.phone}`} className="text-sm text-navy-500 hover:underline">
                      {a.phone}
                    </a>
                  )}
                  <time className="text-xs text-slate-400">접수 {formatDateTime(a.created_at)}</time>
                  {a.is_secret && type === 'injury' && (
                    <span className="flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                      <Lock className="h-3 w-3" /> 비밀글
                    </span>
                  )}
                </p>
                {isSupply ? (
                  <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-[auto_auto_minmax(0,1fr)]">
                    <div>
                      <dt className="text-xs text-slate-400">지회명</dt>
                      <dd className="font-medium text-slate-800">{a.region || '-'}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">신청 물품</dt>
                      <dd className="whitespace-nowrap font-bold text-navy">
                        {a.supply_name || '-'} × {a.quantity ?? '-'}개
                      </dd>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <dt className="text-xs text-slate-400">주소</dt>
                      <dd className="font-medium text-slate-800">{a.address || '-'}</dd>
                    </div>
                  </dl>
                ) : isPaid ? (
                  <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
                    <div>
                      <dt className="text-xs text-slate-400">소속</dt>
                      <dd className="font-medium text-slate-800">{a.region || '-'}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">직급</dt>
                      <dd className="font-medium text-slate-800">{a.position || '-'}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">활동 날짜</dt>
                      <dd className="font-medium text-slate-800">{a.activity_date ? a.activity_date.replaceAll('-', '.') : '-'}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-400">교육시간</dt>
                      <dd className="font-bold text-navy">{a.edu_time || '-'}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-1 text-sm text-slate-600">
                    {a.region && <span>소속/지역: {a.region}</span>}
                    {isJoin && a.referrer && <span className="ml-3">추천인: {a.referrer}</span>}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* 버튼 하나로 바로 상태 변경: 버튼마다 작은 폼을 두어 상태값을 확실히 전송 */}
                <div className="inline-flex overflow-hidden rounded-lg border border-slate-300 text-sm font-semibold" role="group" aria-label="처리 상태">
                  {(
                    [
                      ['pending', '접수대기', 'bg-amber-500'],
                      ['done', doneLabel, 'bg-emerald-600'],
                    ] as const
                  ).map(([v, l, c]) => (
                    <form key={v} action={updateApplicationStatus}>
                      <input type="hidden" name="id" value={a.id} />
                      <input type="hidden" name="back" value={back} />
                      <input type="hidden" name="status" value={v} />
                      <button
                        type="submit"
                        disabled={a.status === v}
                        aria-pressed={a.status === v}
                        className={cn('h-full px-3 py-1.5', a.status === v ? `${c} text-white` : 'bg-white text-slate-500 hover:bg-slate-50')}
                      >
                        {l}
                      </button>
                    </form>
                  ))}
                </div>
                <form action={deleteApplication}>
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="back" value={back} />
                  <ConfirmButton message="이 접수 내역을 삭제할까요? 되돌릴 수 없습니다." className="btn-danger !px-2.5 !py-1.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>

            {(a.title || a.content) && (
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                {isPaid && <p className="mb-1 text-xs text-slate-400">해당 내용</p>}
                {a.title && <p className="font-semibold text-slate-800">{a.title}</p>}
                {a.content && <p className="mt-1 whitespace-pre-line leading-6 text-slate-600">{a.content}</p>}
              </div>
            )}
          </article>
        ))}
      </div>
      <Pagination page={page} total={list.total} pageSize={PAGE_SIZE} basePath="/admin/applications" query={{ type, status }} />
    </div>
  );
}
