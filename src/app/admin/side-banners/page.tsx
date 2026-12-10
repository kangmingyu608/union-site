import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import FileInput from '@/components/admin/FileInput';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { isAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/db';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import type { SideBanner } from '@/lib/types';
import { deleteSideBanner, moveSideBanner, saveSideBanner } from '../actions';

export const metadata = { title: '좌측 배너' };

function BannerFields({ b }: { b?: SideBanner }) {
  return (
    <div className="grid gap-5 md:grid-cols-[260px_minmax(0,1fr)]">
      <div>
        <span className="label">배너 이미지</span>
        {/* 사이드바와 같은 폭으로 미리보기 */}
        <div className="mb-2 overflow-hidden rounded-xl ring-1 ring-slate-200">
          {b?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={b.image} alt="" className="block h-auto w-full" />
          ) : (
            <div className="bg-[#0F2547] px-4 py-3.5 text-sm font-bold text-white">
              {b?.label || '배너 이름'} <span className="font-normal text-white/70">(이미지 없으면 이 기본 카드)</span>
            </div>
          )}
        </div>
        {b?.image && (
          <label className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <input type="checkbox" name="removeImage" className="accent-navy" /> 이미지 지우고 기본 카드로
          </label>
        )}
        <FileInput name="image" accept="image/*" resize maxPx={960} limitMb={UPLOAD_LIMIT_MB} label="좌측 배너 이미지 업로드" />
        <p className="mt-1 text-xs text-slate-400">가로 480px 정도 권장 (예: 480×200px). 세로 길이는 자유입니다.</p>
      </div>
      <div className="space-y-4">
        <Field label="배너 이름" hint="이미지 설명 겸, 이미지가 없을 때 카드에 보이는 글자입니다. (예: 조합가입신청, 조직도)">
          <input name="label" required maxLength={40} defaultValue={b?.label} placeholder="예) 조직도" className="input" />
        </Field>
        <Field
          label="누르면 이동할 주소"
          hint="사이트 안 경로(/about/intro 등)는 같은 창, https:// 외부 주소는 새 창으로 열립니다. /join/apply 로 두면 사이트 설정의 '조합가입신청 외부 주소'로 연결됩니다."
        >
          <input name="link" maxLength={500} defaultValue={b?.link} placeholder="/join/apply 또는 https://…" className="input" />
        </Field>
      </div>
    </div>
  );
}

export default async function SideBannersPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { sideBanners: list } = await getSettings();

  return (
    <div className={adminPage}>
      <AdminTitle
        title="좌측 배너 관리"
        desc="왼쪽 메뉴 아래와 메인 화면 4번째 칸(휴대폰에서는 메인 화면 아래쪽)에 보이는 배너입니다. 조합가입신청, 조직도 등을 추가할 수 있습니다."
      />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 좌측 배너 추가
        </h2>
        <form action={saveSideBanner} className="space-y-4">
          <BannerFields />
          <SubmitButton>배너 추가</SubmitButton>
        </form>
      </section>

      <div className="space-y-5">
        {list.length === 0 && <p className="py-10 text-center text-slate-400">등록된 좌측 배너가 없습니다.</p>}
        {list.map((b, i) => (
          <section key={b.id} className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-slate-900">
                {i + 1}. {b.label}
              </h2>
              <div className="flex gap-1">
                <form action={moveSideBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="위로">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                <form action={moveSideBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={i === list.length - 1} className="btn-outline !px-2.5" aria-label="아래로">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </form>
                <form action={deleteSideBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <ConfirmButton message={`"${b.label}" 배너를 삭제할까요?`} className="btn-danger !px-2.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <form action={saveSideBanner} className="space-y-4">
              <input type="hidden" name="id" value={b.id} />
              <BannerFields b={b} />
              <SubmitButton>저장</SubmitButton>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
