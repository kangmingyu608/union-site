'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { CheckCircle2, ExternalLink, Lock } from 'lucide-react';
import { submitApplication } from '@/lib/actions';
import type { ApplicationType } from '@/lib/types';
import SubmitButton from './SubmitButton';
import { keepValues } from './keepValues';

export default function ApplicationForm({
  type,
  cmsUrl,
  cmsLabel,
}: {
  type: ApplicationType;
  cmsUrl?: string;
  cmsLabel?: string;
}) {
  const [state, action, pending] = useActionState(submitApplication, null);
  const isJoin = type === 'join';

  if (state?.ok) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <p className="mt-3 text-lg font-bold text-slate-900">접수가 완료되었습니다</p>
        <p className="mt-1 text-slate-600">{state.message}</p>
        <div className="mt-6 flex justify-center gap-2">
          <Link href="/" className="btn-primary">
            홈으로
          </Link>
          <a href="" className="btn-outline">
            추가 접수
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={keepValues(action)} className="space-y-5" noValidate={false}>
      <input type="hidden" name="type" value={type} />
      {/* 스팸 봇 방지 허니팟 (사람에게는 보이지 않음) */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            이름 <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" required minLength={2} maxLength={30} className="input" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone" className="label">
            연락처 <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            placeholder="010-0000-0000"
            maxLength={20}
            className="input"
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="region" className="label">
            소속 / 지역 {isJoin && <span className="text-red-500">*</span>}
          </label>
          <input
            id="region"
            name="region"
            required={isJoin}
            maxLength={100}
            placeholder="예) ○○제조 / 경기 수원"
            className="input"
          />
        </div>
        {isJoin && (
          <div>
            <label htmlFor="referrer" className="label">
              추천인
            </label>
            <input id="referrer" name="referrer" maxLength={50} placeholder="없으면 비워두세요" className="input" />
          </div>
        )}
      </div>

      {!isJoin && (
        <>
          <div>
            <label htmlFor="title" className="label">
              상담 제목 <span className="text-red-500">*</span>
            </label>
            <input id="title" name="title" required minLength={2} maxLength={100} className="input" />
          </div>
          <div>
            <label htmlFor="content" className="label">
              상담 내용 <span className="text-red-500">*</span>
            </label>
            <textarea id="content" name="content" required minLength={5} maxLength={3000} rows={7} className="input resize-y" />
          </div>
          <label className="flex items-start gap-2.5 rounded-lg bg-navy-50 p-3.5 text-sm text-slate-700">
            <input type="checkbox" name="is_secret" className="mt-0.5 h-4 w-4 accent-navy" />
            <span>
              <span className="flex items-center gap-1 font-semibold text-navy">
                <Lock className="h-3.5 w-3.5" /> 비밀글로 접수
              </span>
              체크하면 목록에 제목이 공개되지 않으며, 담당자만 내용을 확인합니다.
            </span>
          </label>
        </>
      )}

      {isJoin && (
        <div>
          <label htmlFor="content" className="label">
            남기실 말씀
          </label>
          <textarea id="content" name="content" maxLength={1000} rows={3} className="input resize-y" />
        </div>
      )}

      <label className="flex items-start gap-2.5 text-sm text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-navy" />
        <span>
          <b className="text-slate-800">[필수] 개인정보 수집·이용 동의</b> — 수집 항목: 이름, 연락처, 소속/지역 · 이용 목적:{' '}
          {isJoin ? '조합 가입 안내 및 연락' : '상담 진행 및 연락'} · 보유 기간: 목적 달성 후 지체 없이 파기
        </span>
      </label>

      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton pending={pending} className="btn-primary px-8 py-3 text-base">{isJoin ? '가입 신청하기' : '상담 신청하기'}</SubmitButton>
        {isJoin && (
          <>
            {cmsUrl ? (
              <a href={cmsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline px-6 py-3 text-base">
                {cmsLabel || 'CMS 자동이체 신청'} <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <button type="button" disabled className="btn-outline px-6 py-3 text-base" title="관리자 페이지에서 링크를 등록하면 활성화됩니다">
                {cmsLabel || 'CMS 자동이체 신청'} (준비중)
              </button>
            )}
          </>
        )}
      </div>
    </form>
  );
}
