import { isAdmin } from '@/lib/auth';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import ConfirmButton from '@/components/admin/ConfirmButton';
import SubmitButton from '@/components/SubmitButton';
import FileInput from '@/components/admin/FileInput';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { dbList, getSettings } from '@/lib/db';
import type { Banner } from '@/lib/types';
import { deleteBanner, moveBanner, saveBanner, saveBannerInterval } from '../actions';

export const metadata = { title: '메인 배너' };

const HINT = '권장 크기 768×200px (더 선명하게는 1536×400px). 비율이 다르면 위아래나 좌우가 잘리니 위 미리보기로 확인하세요. 큰 사진은 자동으로 줄여집니다.';

function BannerFields({ b }: { b?: Banner }) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_240px] md:items-end">
      <div>
        <span className="label">{b ? '현재 사진 (메인 화면과 같은 비율로 미리보기)' : '배너 사진'}</span>
        {/* 메인 화면과 똑같은 비율·자르기로 미리보기 */}
        <div className="mb-2 aspect-[768/200] overflow-hidden rounded-xl bg-cream ring-1 ring-slate-200">
          {b?.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={b.image_url} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center text-sm text-slate-400">
              {b ? '사진 없음 (메인에 표시되지 않습니다)' : '아래에서 사진을 선택하세요'}
            </span>
          )}
        </div>
        <Field label={b ? '사진 바꾸기' : '사진 선택'} hint={HINT}>
          <FileInput name="image" accept="image/*" resize maxPx={1920} limitMb={UPLOAD_LIMIT_MB} label="배너 사진 업로드" />
        </Field>
      </div>
      <label className="flex items-center gap-2 pb-1 text-sm">
        <input type="checkbox" name="active" defaultChecked={b ? b.active : true} className="h-4 w-4 accent-navy" /> 메인에 노출
      </label>
    </div>
  );
}

export default async function BannersPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const [{ rows }, settings] = await Promise.all([
    dbList<Banner>('banners', { order: [['sort_order', 'asc'], ['created_at', 'asc']] }),
    getSettings(),
  ]);

  return (
    <div className={adminPage}>
      <AdminTitle title="메인 배너 관리" desc="메인 화면 맨 위에 사진만 슬라이드로 보여줍니다. 사진을 추가·교체·삭제하고 순서를 바꿀 수 있습니다." />
      <Flash {...sp} />

      {/* 자동 넘김 시간 */}
      <form action={saveBannerInterval} className="card mb-6 flex flex-wrap items-end gap-3 p-5">
        <div>
          <label htmlFor="bannerIntervalSec" className="label">
            배너 자동 넘김 시간
          </label>
          <div className="flex items-center gap-2">
            <input
              id="bannerIntervalSec"
              name="bannerIntervalSec"
              type="number"
              min={0}
              max={60}
              step={1}
              required
              defaultValue={settings.bannerIntervalSec}
              className="input !w-24 text-right"
            />
            <span className="text-sm text-slate-600">초마다 다음 배너로</span>
          </div>
        </div>
        <SubmitButton className="btn-outline">시간 저장</SubmitButton>
        <p className="w-full text-xs text-slate-400">
          2~60초 사이로 정할 수 있습니다. 0을 넣으면 자동으로 넘기지 않고 좌우 화살표로만 넘깁니다. 배너가 2장 이상일 때만 넘어가며,
          마우스를 배너 위에 올려두면 잠시 멈춥니다.
        </p>
      </form>

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 배너 사진 추가
        </h2>
        <form action={saveBanner} className="space-y-4">
          <BannerFields />
          <SubmitButton>배너 추가</SubmitButton>
        </form>
      </section>

      <div className="space-y-5">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 배너가 없습니다. 배너가 없으면 메인 화면에서 배너 영역이 숨겨집니다.</p>}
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
