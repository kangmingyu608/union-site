import { isAdmin } from '@/lib/auth';
import { Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { dbList } from '@/lib/db';
import { todayKst } from '@/lib/date';
import type { EventItem } from '@/lib/types';
import { EVENT_COLORS } from '@/lib/ui';
import { deleteEvent, saveEvent } from '../actions';

export const metadata = { title: '캘린더 일정 관리' };

function EventFields({ e }: { e?: EventItem }) {
  return (
    <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_120px]">
      <Field label="일정 제목">
        <input name="title" required maxLength={100} defaultValue={e?.title} className="input" />
      </Field>
      <Field label="시작일">
        <input type="date" name="start_date" required defaultValue={e?.start_date ?? todayKst()} className="input" />
      </Field>
      <Field label="종료일" hint="하루 일정이면 시작일과 같게">
        <input type="date" name="end_date" required defaultValue={e?.end_date ?? todayKst()} className="input" />
      </Field>
      <Field label="색상">
        <select name="color" defaultValue={e?.color ?? 'blue'} className="input">
          {Object.entries(EVENT_COLORS).map(([k, v]) => (
            <option key={k} value={k}>
              {v.label}
            </option>
          ))}
        </select>
      </Field>
      <div className="md:col-span-4">
        <Field label="설명 (선택)">
          <input name="description" maxLength={500} defaultValue={e?.description} className="input" />
        </Field>
      </div>
    </div>
  );
}

export default async function AdminEventsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { rows } = await dbList<EventItem>('events', { order: [['start_date', 'desc']] });
  const today = todayKst();

  return (
    <div className={`${adminPage} max-w-4xl`}>
      <AdminTitle title="캘린더 일정 관리" desc="조합 캘린더와 메인 화면 '이번 달 조합 일정'에 표시됩니다." />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 일정 등록
        </h2>
        <form action={saveEvent} className="space-y-4">
          <EventFields />
          <SubmitButton>일정 등록</SubmitButton>
        </form>
      </section>

      <div className="space-y-4">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 일정이 없습니다.</p>}
        {rows.map((e) => (
          <section key={e.id} className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className={`h-2.5 w-2.5 rounded-full ${EVENT_COLORS[e.color]?.dot}`} />
                {e.title}
                {e.end_date < today && <span className="rounded bg-slate-200 px-1.5 py-0.5 text-xs font-medium text-slate-500">지난 일정</span>}
              </p>
              <form action={deleteEvent}>
                <input type="hidden" name="id" value={e.id} />
                <ConfirmButton message="이 일정을 삭제할까요?" className="btn-danger !px-2.5">
                  <Trash2 className="h-4 w-4" />
                </ConfirmButton>
              </form>
            </div>
            <form action={saveEvent} className="space-y-3">
              <input type="hidden" name="id" value={e.id} />
              <EventFields e={e} />
              <SubmitButton>저장</SubmitButton>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
