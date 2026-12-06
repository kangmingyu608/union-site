import { isAdmin } from '@/lib/auth';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import ConfirmButton from '@/components/admin/ConfirmButton';
import SubmitButton from '@/components/SubmitButton';
import FileInput from '@/components/admin/FileInput';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { dbList } from '@/lib/db';
import type { Banner } from '@/lib/types';
import { deleteBanner, moveBanner, saveBanner } from '../actions';

export const metadata = { title: '메인 배너' };

function BannerFields({ b }: { b?: Banner }) {
  return (
    <div className="grid gap-4 md:grid-cols-[220px_1fr]">
      <div>
        <Field label="배너 이미지" hint="가로형, 배경이 크림색/투명한 인물·일러스트 권장 · 큰 사진은 자동으로 줄여집니다">
          <div className="mb-2 flex aspect-[4/3] items-end justify-end overflow-hidden rounded-lg bg-cream ring-1 ring-slate-200">
            {b?.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.image_url} alt="" className="max-h-full w-full object-contain object-bottom" />
            ) : (
              <span className="m-auto text-xs text-slate-400">이미지 없음</span>
            )}
          </div>
          <FileInput name="image" accept="image/*" resize maxPx={1400} limitMb={UPLOAD_LIMIT_MB} label="배너 이미지 업로드" />
          {b?.image_url && (
            <label className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <input type="checkbox" name="removeImage" className="accent-navy" /> 이미지 제거
            </label>
          )}
        </Field>
      </div>
      <div className="space-y-4">
        <Field label="메인 타이틀" hint="줄바꿈(Enter)이 그대로 반영됩니다.">
          <textarea name="title" rows={2} required maxLength={200} defaultValue={b?.title} className="input" />
        </Field>
        <Field label="서브 문구">
          <input name="subtitle" maxLength={300} defaultValue={b?.subtitle} className="input" />
        </Field>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="active" defaultChecked={b ? b.active : true} className="h-4 w-4 accent-navy" /> 메인에 노출
        </label>
      </div>
    </div>
  );
}

export default async function BannersPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { rows } = await dbList<Banner>('banners', { order: [['sort_order', 'asc'], ['created_at', 'asc']] });

  return (
    <div className={adminPage}>
      <AdminTitle title="메인 배너 관리" desc="메인 화면 상단 슬라이드 배너를 추가·수정·삭제하고 순서를 바꿉니다." />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 배너 추가
        </h2>
        <form action={saveBanner} className="space-y-4">
          <BannerFields />
          <SubmitButton>배너 추가</SubmitButton>
        </form>
      </section>

      <div className="space-y-5">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 배너가 없습니다.</p>}
        {rows.map((b, i) => (
          <section key={b.id} className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-slate-900">
                배너 {i + 1} {!b.active && <span className="ml-2 rounded bg-slate-200 px-1.5 py-0.5 text-xs font-medium text-slate-600">숨김</span>}
              </h2>
              <div className="flex gap-1">
                <form action={moveBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="위로">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                <form action={moveBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={i === rows.length - 1} className="btn-outline !px-2.5" aria-label="아래로">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </form>
                <form action={deleteBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <ConfirmButton message="이 배너를 삭제할까요?" className="btn-danger !px-2.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <form action={saveBanner} className="space-y-4">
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
