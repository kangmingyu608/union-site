import { NextRequest } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { dbList } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import { APPLICATION_LABEL, type Application, type ApplicationType } from '@/lib/types';

export const dynamic = 'force-dynamic';

// CSV 수식 주입 방지: = + - @ 로 시작하는 셀 앞에 ' 를 붙여 엑셀이 수식으로 실행하지 않게 함
function cell(v: unknown): string {
  let s = String(v ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

const TYPES: ApplicationType[] = ['join', 'labor', 'injury', 'paid', 'supply'];

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return new Response('Unauthorized', { status: 401 });

  const typeParam = req.nextUrl.searchParams.get('type') as ApplicationType | null;
  const type: ApplicationType = typeParam && TYPES.includes(typeParam) ? typeParam : 'join';
  const statusParam = req.nextUrl.searchParams.get('status');
  const status = statusParam === 'pending' || statusParam === 'done' ? statusParam : undefined;

  const { rows } = await dbList<Application>('applications', {
    where: { type, status },
    order: [['created_at', 'desc']],
    limit: 10000,
  });

  const st = (a: Application) => (a.status === 'done' ? (type === 'supply' ? '발송완료' : type === 'paid' ? '처리완료' : '상담완료') : '접수대기');

  let header: string[];
  let toRow: (a: Application) => unknown[];
  if (type === 'join') {
    header = ['접수일시', '이름', '연락처', '소속/지역', '추천인', '남기신 말씀', '처리상태'];
    toRow = (a) => [formatDateTime(a.created_at), a.name, a.phone, a.region, a.referrer, a.content, st(a)];
  } else if (type === 'paid') {
    header = ['접수일시', '이름', '연락처', '소속', '직급', '활동 날짜', '교육시간', '해당 내용', '처리상태'];
    toRow = (a) => [formatDateTime(a.created_at), a.name, a.phone, a.region, a.position ?? '', a.activity_date ?? '', a.edu_time ?? '', a.content, st(a)];
  } else if (type === 'supply') {
    header = ['접수일시', '지회명', '성함', '연락처', '주소', '물품', '수량', '처리상태'];
    toRow = (a) => [formatDateTime(a.created_at), a.region, a.name, a.phone, a.address ?? '', a.supply_name ?? '', a.quantity ?? '', st(a)];
  } else {
    header = ['접수일시', '이름', '연락처', '소속/지역', '제목', '내용', '비밀글', '처리상태'];
    toRow = (a) => [formatDateTime(a.created_at), a.name, a.phone, a.region, a.title, a.content, a.is_secret ? '비밀글' : '', st(a)];
  }

  const lines = rows.map((a) => toRow(a).map(cell).join(','));

  // UTF-8 BOM: 엑셀에서 한글이 깨지지 않도록
  const csv = '﻿' + [header.map(cell).join(','), ...lines].join('\r\n');
  const stamp = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  const filename = `${APPLICATION_LABEL[type]}_${stamp}.csv`;

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'Cache-Control': 'no-store',
    },
  });
}
