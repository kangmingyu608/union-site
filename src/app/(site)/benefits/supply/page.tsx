import type { Metadata } from 'next';
import { AlertCircle, Package } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import SupplyForm from '@/components/SupplyForm';
import { dbList, getSettings } from '@/lib/db';
import type { Supply } from '@/lib/types';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: '물품지원' };

export default async function SupplyPage() {
  const [{ rows }, s] = await Promise.all([
    dbList<Supply>('supplies', { where: { active: true }, order: [['sort_order', 'asc'], ['created_at', 'asc']] }),
    getSettings(),
  ]);
  const items = rows.map((r) => ({ id: r.id, name: r.name, stock: r.stock }));

  return (
    <PageContainer>
      <PageHeader section="조합원혜택" title="물품지원" desc="조합원에게 지원하는 물품입니다. 남은 수량을 확인하고 신청해 주세요. 신청한 수량만큼 바로 차감됩니다." />

      {/* 안내 문구 (관리자 > 물품 관리에서 수정) */}
      {s.supplyNotice && (
        <p role="note" className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3.5 text-[15px] font-bold text-amber-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <span className="whitespace-pre-line">{s.supplyNotice}</span>
        </p>
      )}

      {/* 상단: 물품별 남은 수량 (관리자 > 물품 관리에서 등록) */}
      <section className="mt-8" aria-label="물품별 남은 수량">
        <h2 className="mb-3 text-lg font-bold text-navy">남은 수량</h2>
        {items.length === 0 ? (
          <p className="rounded-xl bg-slate-50 py-8 text-center text-slate-400">등록된 물품이 없습니다.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((i) => (
              <li key={i.id} className={cn('card flex items-center gap-3 p-4', i.stock <= 0 && 'opacity-60')}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-500">
                  <Package className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-800">{i.name}</span>
                  {i.stock > 0 ? (
                    <span className="block whitespace-nowrap text-xl font-extrabold text-navy tabular-nums">
                      {i.stock.toLocaleString('ko-KR')}
                      <span className="ml-0.5 text-sm font-semibold text-slate-500">개</span>
                    </span>
                  ) : (
                    <span className="block text-base font-bold text-red-500">품절</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <h2 className="mb-4 mt-10 text-lg font-bold text-navy">신청서</h2>
      <SupplyForm items={items} />
    </PageContainer>
  );
}
