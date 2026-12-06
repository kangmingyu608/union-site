'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { submitApplication } from '@/lib/actions';
import SubmitButton from './SubmitButton';
import { keepValues } from './keepValues';

/** 유급조합활동신청 폼 — 제출 내용은 공개되지 않고 관리자 접수 내역에서만 볼 수 있습니다 */
export default function PaidActivityForm() {
  const [state, action, pending] = useActionState(submitApplication, null);
  const [amount, setAmount] = useState('');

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

  // 숫자만 남기고 천 단위 쉼표 표시 (서버에서도 숫자만 저장)
  const onAmount = (v: string) => {
    const d = v.replace(/[^0-9]/g, '').slice(0, 10);
    setAmount(d ? Number(d).toLocaleString('ko-KR') : '');
  };

  return (
    <form onSubmit={keepValues(action)} className="space-y-5">
      <input type="hidden" name="type" value="paid" />
      {/* 스팸 봇 방지 허니팟 (사람에게는 보이지 않음) */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="flex items-start gap-2 rounded-lg bg-navy-50 p-3.5 text-sm text-slate-700">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
        작성하신 내용은 홈페이지에 공개되지 않으며, 관리자만 확인할 수 있습니다.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            이름 <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" required minLength={2} maxLength={30} className="input" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone" className="label">
            연락처 <span className="font-normal text-slate-400">(선택)</span>
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" placeholder="010-0000-0000" maxLength={20} className="input" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="region" className="label">
            소속 <span className="text-red-500">*</span>
          </label>
          <input id="region" name="region" required maxLength={100} placeholder="예) ○○지회 / ○○터미널" className="input" />
        </div>
        <div>
          <label htmlFor="position" className="label">
            직급 <span className="text-red-500">*</span>
          </label>
          <input id="position" name="position" required maxLength={50} placeholder="예) 조합원, 대의원, 지회장" className="input" />
        </div>
        <div>
          <label htmlFor="activity_date" className="label">
            활동 날짜 <span className="text-red-500">*</span>
          </label>
          <input id="activity_date" name="activity_date" type="date" required className="input" />
        </div>
        <div>
          <label htmlFor="amount" className="label">
            금액 <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="amount"
              name="amount"
              required
              inputMode="numeric"
              value={amount}
              onChange={(e) => onAmount(e.target.value)}
              placeholder="예) 50,000"
              className="input pr-10 text-right tabular-nums"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm text-slate-500">원</span>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="content" className="label">
          해당 내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          required
          maxLength={3000}
          rows={7}
          placeholder="활동 내용, 시간, 장소 등을 적어 주세요."
          className="input resize-y"
        />
      </div>

      <label className="flex items-start gap-2.5 text-sm text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-navy" />
        <span>
          <b className="text-slate-800">[필수] 개인정보 수집·이용 동의</b> — 수집 항목: 이름, 연락처, 소속, 직급 · 이용 목적: 유급조합활동 신청
          처리 · 보유 기간: 목적 달성 후 지체 없이 파기
        </span>
      </label>

      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}

      <SubmitButton pending={pending} className="btn-primary px-8 py-3 text-base">신청하기</SubmitButton>
    </form>
  );
}
