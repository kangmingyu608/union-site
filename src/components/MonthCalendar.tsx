import { monthMatrix, todayKst } from '@/lib/date';
import type { EventItem } from '@/lib/types';
import { EVENT_COLORS } from '@/lib/ui';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export default function MonthCalendar({
  year,
  month,
  events,
  compact = false,
}: {
  year: number;
  month: number;
  events: EventItem[];
  compact?: boolean;
}) {
  const weeks = monthMatrix(year, month);
  const today = todayKst();
  const on = (d: string) => events.filter((e) => e.start_date <= d && e.end_date >= d);

  return (
    <div role="grid" aria-label={`${year}년 ${month}월 달력`}>
      <div role="row" className="grid grid-cols-7 text-center text-xs font-semibold">
        {WEEKDAYS.map((w, i) => (
          <div
            key={w}
            role="columnheader"
            className={cn('py-1.5', i === 0 ? 'text-red-500' : i === 6 ? 'text-sky-600' : 'text-slate-500')}
          >
            {w}
          </div>
        ))}
      </div>
      {weeks.map((week, wi) => (
        <div role="row" key={wi} className="grid grid-cols-7 border-t border-slate-200">
          {week.map((d, di) => {
            if (!d) return <div role="gridcell" key={di} className={compact ? 'h-9' : 'min-h-24 bg-slate-50/60'} />;
            const evs = on(d);
            const dayNum = Number(d.slice(8));
            const isToday = d === today;
            const numColor = di === 0 ? 'text-red-500' : di === 6 ? 'text-sky-600' : 'text-slate-700';

            if (compact) {
              return (
                <div
                  role="gridcell"
                  key={d}
                  className="flex h-9 flex-col items-center justify-center"
                  title={evs.map((e) => e.title).join(', ') || undefined}
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 items-center justify-center rounded-full text-[11px]',
                      isToday ? 'bg-navy font-bold text-white' : numColor,
                    )}
                  >
                    {dayNum}
                  </span>
                  <span className="mt-0.5 flex h-1 gap-0.5">
                    {evs.slice(0, 3).map((e) => (
                      <span key={e.id} className={cn('h-1 w-1 rounded-full', EVENT_COLORS[e.color]?.dot ?? 'bg-sky-500')} />
                    ))}
                  </span>
                </div>
              );
            }

            return (
              <div role="gridcell" key={d} className="min-h-20 border-l border-slate-100 p-1 first:border-l-0 md:min-h-28 md:p-1.5">
                <span
                  className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold md:text-sm',
                    isToday ? 'bg-navy text-white' : numColor,
                  )}
                >
                  {dayNum}
                </span>
                <div className="mt-1 space-y-0.5">
                  {evs.slice(0, 3).map((e) => (
                    <div
                      key={e.id}
                      title={e.title}
                      className={cn('truncate rounded px-1 py-0.5 text-[10px] font-medium md:text-xs', EVENT_COLORS[e.color]?.chip ?? EVENT_COLORS.blue.chip)}
                    >
                      {e.title}
                    </div>
                  ))}
                  {evs.length > 3 && <div className="px-1 text-[10px] text-slate-400">+{evs.length - 3}건</div>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
