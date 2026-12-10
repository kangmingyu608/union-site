import Link from 'next/link';

/**
 * [필수] 개인정보 수집·이용 동의 체크박스 (모든 작성 폼의 등록 버튼 바로 위)
 * 각 폼에서 실제로 받는 항목만 적습니다.
 */
export default function ConsentBox({
  items,
  purpose,
  retention = '처리 완료 시 지체 없이 파기',
}: {
  items: string;
  purpose: string;
  retention?: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
      <label className="flex cursor-pointer items-start gap-2.5">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-navy" />
        <span className="font-semibold text-slate-800">[필수] 개인정보 수집 및 이용에 동의합니다.</span>
      </label>
      <dl className="mt-2.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 pl-6 text-[13px] text-slate-600">
        <dt className="text-slate-400">수집 항목</dt>
        <dd>{items}</dd>
        <dt className="text-slate-400">이용 목적</dt>
        <dd>{purpose}</dd>
        <dt className="text-slate-400">보유 기간</dt>
        <dd>{retention}</dd>
      </dl>
      <p className="mt-2 pl-6 text-xs text-slate-400">
        동의하지 않으실 수 있으나, 동의하지 않으면 글을 등록할 수 없습니다.{' '}
        <Link href="/privacy" target="_blank" className="underline hover:text-navy">
          개인정보처리방침 보기
        </Link>
      </p>
    </div>
  );
}
