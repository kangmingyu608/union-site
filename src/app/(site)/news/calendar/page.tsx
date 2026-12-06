import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MonthCalendar from '@/components/MonthCalendar';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbList } from '@/lib/db';
import { monthKey, monthRange, parseYearMonth, shiftMonth, todayKst } from '@/lib/date';
import type { EventItem } from '@/lib/types';
import { EVENT_COLORS } from '@/lib/ui';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: '조합캘린더' };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ ym?: string }> }) {
  const { year, month } = parseYearMonth((await searchParams).ym);
  const { from, to } = monthRange(year, month);
  const { rows } = await dbList<EventItem>('events', { overlap: { from, to }, order: [['start_date', 'asc']] });

  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const nowKey = todayKst().slice(0, 7);

  return (
    <PageContainer>
      <PageHeader section="소식마당" title="조합캘린더" />
      <div className="mt-6 flex items-center justify-center gap-4">
        <Link href={`/news/calendar?ym=${monthKey(prev.year, prev.month)}`} className="rounded-full p-2 hover:bg-slate-100" aria-label="이전 달">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <h2 className="min-w-36 text-center text-xl font-extrabold text-navy">
          {year}년 {month}월
        </h2>
        <Link href={`/news/calendar?ym=${monthKey(next.year, next.month)}`} className="rounded-full p-2 hover:bg-slate-100" aria-label="다음 달">
          <ChevronRight className="h-5 w-5" />
        </Link>
        {monthKey(year, month) !== nowKey && (
          <Link href="/news/calendar" className="btn-outline !px-3 !py-1.5 text-xs">
            오늘
          </Link>
        )}
      </div>

      <div className="card mt-4 overflow-hidden p-2 md:p-4">
        <MonthCalendar year={year} month={month} events={rows} />
      </div>

      <h3 className="mb-3 mt-10 text-lg font-bold text-navy">{month}월 일정</h3>
      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {rows.length === 0 && <li className="py-8 text-center text-slate-400">등록된 일정이 없습니다.</li>}
        {rows.map((e) => (
          <li key={e.id} className="flex gap-4 py-3.5">
            <span className={cn('mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full', EVENT_COLORS[e.color]?.dot)} />
            <div>
              <p className="font-semibold text-slate-900">{e.title}</p>
              <p className="text-sm text-slate-500">
                {e.start_date.replaceAll('-', '.')}
                {e.end_date !== e.start_date && ` ~ ${e.end_date.replaceAll('-', '.')}`}
              </p>
              {e.description && <p className="mt-1 text-sm text-slate-600">{e.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
