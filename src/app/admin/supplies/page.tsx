import { Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { isAdmin } from '@/lib/auth';
import { dbList, getSettings } from '@/lib/db';
import type { Supply } from '@/lib/types';
import { cn } from '@/lib/utils';
import { deleteSupply, saveSupply, saveSupplyNotice } from '../actions';

export const metadata = { title: '물품 관리' };

export default async function SuppliesPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const [{ rows }, settings] = await Promise.all([
    dbList<Supply>('supplies', { order: [['sort_order', 'asc'], ['created_at', 'asc']] }),
    getSettings(),
  ]);

  return (
    <div className={`${adminPage} max-w-4xl`}>
      <AdminTitle
        title="물품 관리"
        desc="조합원혜택 > 물품지원에 보이는 물품입니다. 조합원이 신청하면 신청 수량만큼 남은 수량이 자동으로 줄어듭니다. 물건을 더 들여오면 남은 수량을 고쳐 저장하세요."
      />
      <Flash {...sp} />

      <form action={saveSupplyNotice} className="card mb-6 space-y-3 p-5">
        <Field label="물품지원 화면 맨 위 안내 문구" hint="노란 안내 상자로 표시됩니다. 비워두면 안내 상자가 숨겨집니다.">
          <textarea name="supplyNotice" rows={2} maxLength={300} defaultValue={settings.supplyNotice} className="input" />
        </Field>
        <SubmitButton className="btn-outline">문구 저장</SubmitButton>
      </form>

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 물품 등록
        </h2>
        <form action={saveSupply} className="flex flex-wrap items-end gap-3">
          <div className="min-w-48 flex-1">
            <Field label="물품 이름">
              <input name="name" required maxLength={50} placeholder="예) 우비" className="input" />
            </Field>
          </div>
          <div className="w-36">
            <Field label="수량">
              <input name="stock" type="number" required min={0} max={1000000} step={1} defaultValue={0} className="input text-right" />
            </Field>
          </div>
          <SubmitButton>등록</SubmitButton>
        </form>
      </section>

      <div className="card divide-y divide-slate-100">
        {rows.length === 0 && <p className="py-12 text-center text-slate-400">등록된 물품이 없습니다.</p>}
        {rows.map((s) => (
          <div key={s.id} className="flex flex-wrap items-end gap-3 p-4">
            <form action={saveSupply} className="flex flex-1 flex-wrap items-end gap-3">
              <input type="hidden" name="id" value={s.id} />
              <div className="min-w-40 flex-1">
                <Field label="물품 이름">
                  <input name="name" required maxLength={50} defaultValue={s.name} className="input" />
                </Field>
              </div>
              <div className="w-32">
                <Field label="남은 수량">
                  <input
                    name="stock"
                    type="number"
                    required
                    min={0}
                    max={1000000}
                    step={1}
                    defaultValue={s.stock}
                    className={cn('input text-right font-bold', s.stock <= 0 && 'text-red-600')}
                  />
                </Field>
              </div>
              <label className="flex items-center gap-1.5 pb-3 text-sm">
                <input type="checkbox" name="active" defaultChecked={s.active} className="h-4 w-4 accent-navy" /> 화면에 표시
              </label>
              <SubmitButton className="btn-outline">저장</SubmitButton>
            </form>
            <form action={deleteSupply} className="pb-0.5">
              <input type="hidden" name="id" value={s.id} />
              <ConfirmButton message={`"${s.name}" 물품을 삭제할까요? (이미 접수된 신청 내역은 남습니다)`} className="btn-danger !px-2.5">
                <Trash2 className="h-4 w-4" />
              </ConfirmButton>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
