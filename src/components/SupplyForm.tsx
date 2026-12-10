'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { submitSupply } from '@/lib/actions';
import SubmitButton from './SubmitButton';
import { keepValues } from './keepValues';
import ConsentBox from './ConsentBox';

interface Item {
  id: string;
  name: string;
  stock: number;
}

/** 물품지원 신청서 — 신청하면 남은 수량에서 자동 차감, 내용은 관리자만 확인 */
export default function SupplyForm({ items }: { items: Item[] }) {
  const [state, action, pending] = useActionState(submitSupply, null);
  const available = items.filter((i) => i.stock > 0);
  const [supplyId, setSupplyId] = useState(available[0]?.id ?? '');
  const max = items.find((i) => i.id === supplyId)?.stock ?? 0;

  if (state?.ok) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <p className="mt-3 text-lg font-bold text-slate-900">신청이 접수되었습니다</p>
        <p className="mt-1 text-slate-600">{state.message}</p>
        <div className="mt-6 flex justify-center gap-2">
          <Link href="/" className="btn-primary">
            홈으로
          </Link>
          <a href="" className="btn-outline">
            추가 신청
          </a>
        </div>
      </div>
    );
  }

  if (available.length === 0) {
    return <p className="rounded-xl bg-slate-50 py-10 text-center text-slate-500">지금은 신청할 수 있는 물품이 없습니다.</p>;
  }

  return (
    <form onSubmit={keepValues(action)} className="space-y-5">
      {/* 스팸 봇 방지 허니팟 (사람에게는 보이지 않음) */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="flex items-start gap-2 rounded-lg bg-navy-50 p-3.5 text-sm text-slate-700">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
        작성하신 내용은 홈페이지에 공개되지 않으며, 관리자만 확인할 수 있습니다.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="branch" className="label">
            지회명 <span className="text-red-500">*</span>
          </label>
          <input id="branch" name="branch" required maxLength={100} placeholder="예) ○○지회" className="input" />
        </div>
        <div>
          <label htmlFor="name" className="label">
            성함 <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" required minLength={2} maxLength={30} className="input" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone" className="label">
            연락처 <span className="text-red-500">*</span>
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" required placeholder="010-0000-0000" maxLength={20} className="input" autoComplete="tel" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="address" className="label">
            주소 <span className="text-red-500">*</span>
          </label>
          <input id="address" name="address" required maxLength={200} placeholder="물품을 받으실 주소" className="input" autoComplete="street-address" />
        </div>
        <div>
          <label htmlFor="supply_id" className="label">
            원하는 물품 <span className="text-red-500">*</span>
          </label>
          <select id="supply_id" name="supply_id" required value={supplyId} onChange={(e) => setSupplyId(e.target.value)} className="input">
            {items.map((i) => (
              <option key={i.id} value={i.id} disabled={i.stock <= 0}>
                {i.name} {i.stock > 0 ? `(남은 수량 ${i.stock.toLocaleString('ko-KR')})` : '(품절)'}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quantity" className="label">
            수량 <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="quantity"
              name="quantity"
              type="number"
              inputMode="numeric"
              required
              min={1}
              max={max || undefined}
              step={1}
              defaultValue={1}
              className="input pr-10 text-right tabular-nums"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm text-slate-500">개</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">최대 {max.toLocaleString('ko-KR')}개까지 신청할 수 있습니다.</p>
        </div>
      </div>

      <ConsentBox items="지회명, 성함, 연락처, 주소" purpose="물품 지원·배송 및 본인 확인" />

      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}

      <SubmitButton pending={pending} className="btn-primary px-8 py-3 text-base">
        신청하기
      </SubmitButton>
    </form>
  );
}
