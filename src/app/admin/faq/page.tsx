import { isAdmin } from '@/lib/auth';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { dbList } from '@/lib/db';
import type { Faq } from '@/lib/types';
import { deleteFaq, moveFaq, saveFaq } from '../actions';

export const metadata = { title: 'FAQ 관리' };

export default async function AdminFaqPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { rows } = await dbList<Faq>('faqs', { order: [['sort_order', 'asc'], ['created_at', 'asc']] });

  return (
    <div className={`${adminPage} max-w-4xl`}>
      <AdminTitle title="자주하는질문(FAQ) 관리" desc="등록한 순서(또는 위·아래 버튼으로 바꾼 순서)대로 사이트에 표시됩니다." />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 질문 등록
        </h2>
        <form action={saveFaq} className="space-y-4">
          <Field label="질문">
            <input name="question" required maxLength={200} className="input" />
          </Field>
          <Field label="답변">
            <textarea name="answer" rows={4} className="input" />
          </Field>
          <SubmitButton>등록</SubmitButton>
        </form>
      </section>

      <div className="space-y-4">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 질문이 없습니다.</p>}
        {rows.map((f, i) => (
          <section key={f.id} className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">#{i + 1}</span>
              <div className="flex gap-1">
                <form action={moveFaq}>
                  <input type="hidden" name="id" value={f.id} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="위로">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                <form action={moveFaq}>
                  <input type="hidden" name="id" value={f.id} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={i === rows.length - 1} className="btn-outline !px-2.5" aria-label="아래로">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </form>
                <form action={deleteFaq}>
                  <input type="hidden" name="id" value={f.id} />
                  <ConfirmButton message="이 질문을 삭제할까요?" className="btn-danger !px-2.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <form action={saveFaq} className="space-y-3">
              <input type="hidden" name="id" value={f.id} />
              <input name="question" required maxLength={200} defaultValue={f.question} className="input font-semibold" aria-label="질문" />
              <textarea name="answer" rows={3} defaultValue={f.answer} className="input" aria-label="답변" />
              <SubmitButton>저장</SubmitButton>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
