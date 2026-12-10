import Link from 'next/link';
import { ArrowDown, ArrowUp, ExternalLink, Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { isAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/db';
import { ALIGNS, BLOCK_TYPES, COLORS, INTRO_ICONS, INTRO_STYLES, SIZES, alignCls, colorCls } from '@/lib/intro';
import type { IntroBlock, IntroSection } from '@/lib/types';
import { cn } from '@/lib/utils';
import { deleteIntroSection, moveIntroSection, saveIntroSection } from '../actions';

export const metadata = { title: '노조소개 편집' };

const EMPTY_ROWS = 3;
const sel = 'input !py-1.5 !text-sm';

function Row({ b, i, order }: { b?: IntroBlock; i: number; order: number }) {
  return (
    <div className={cn('rounded-lg border p-3', b ? 'border-slate-200 bg-white' : 'border-dashed border-slate-300 bg-slate-50')}>
      <div className="flex flex-wrap items-end gap-2">
        <label className="w-16">
          <span className="mb-0.5 block text-[11px] text-slate-500">순서</span>
          <input name="b_order" type="number" step="any" defaultValue={order} className={sel} />
        </label>
        <label className="min-w-[8.5rem] flex-1 sm:flex-none">
          <span className="mb-0.5 block text-[11px] text-slate-500">종류</span>
          <select name="b_type" defaultValue={b?.type ?? 'text'} className={sel}>
            {BLOCK_TYPES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-0.5 block text-[11px] text-slate-500">글씨 크기</span>
          <select name="b_size" defaultValue={b?.size ?? 'md'} className={sel}>
            {SIZES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-0.5 block text-[11px] text-slate-500">글씨 색</span>
          <select name="b_color" defaultValue={b?.color ?? 'default'} className={sel}>
            {COLORS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-0.5 block text-[11px] text-slate-500">정렬</span>
          <select name="b_align" defaultValue={b?.align ?? 'left'} className={sel}>
            {ALIGNS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 pb-2 text-sm text-slate-700">
          <input type="checkbox" name="b_bold" value={i} defaultChecked={b?.bold ?? false} className="accent-navy" /> 굵게
        </label>
      </div>
      <textarea
        name="b_text"
        rows={b && b.text.length > 80 ? 4 : 2}
        defaultValue={b?.text}
        placeholder={b ? '' : '새 줄 내용 (비워 두면 추가되지 않습니다)'}
        className={cn('input mt-2', b && colorCls(b.color), b && alignCls(b.align), b?.bold && 'font-bold')}
      />
    </div>
  );
}

function SectionForm({ s }: { s?: IntroSection }) {
  const blocks = s?.blocks ?? [];
  const total = blocks.length + EMPTY_ROWS;
  return (
    <form action={saveIntroSection} className="space-y-4">
      {s && <input type="hidden" name="id" value={s.id} />}
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_140px]">
        <label>
          <span className="label">상자 제목</span>
          <input name="title" maxLength={100} defaultValue={s?.title} placeholder="예) 조합 연혁 (비워 두면 제목 없이 내용만)" className="input" />
        </label>
        <label>
          <span className="label">상자 모양</span>
          <select name="style" defaultValue={s?.style ?? 'card'} className="input">
            {INTRO_STYLES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="label">제목 아이콘</span>
          <select name="icon" defaultValue={s?.icon ?? 'none'} className="input">
            {INTRO_ICONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div>
        <span className="label">내용 줄</span>
        <div className="space-y-2">
          {Array.from({ length: total }, (_, i) => (
            <Row key={i} i={i} b={blocks[i]} order={i + 1} />
          ))}
        </div>
      </div>
      <SubmitButton>{s ? '이 상자 저장' : '상자 추가'}</SubmitButton>
    </form>
  );
}

export default async function IntroAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { introSections: list } = await getSettings();

  return (
    <div className={adminPage}>
      <AdminTitle title="노조소개 편집" desc="노조소개 페이지를 여러 상자로 나눠 꾸밉니다. 상자마다 따로 저장합니다.">
        <Link href="/about/intro" target="_blank" className="btn-outline">
          <ExternalLink className="h-4 w-4" /> 사이트에서 보기
        </Link>
      </AdminTitle>
      <Flash {...sp} />

      <section className="card mb-6 bg-navy-50 p-5 text-sm leading-relaxed text-slate-700">
        <p className="mb-2 font-bold text-navy">사용 방법</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <b>상자 모양</b>: 흰 상자(조합 연혁처럼), 연한 파란 상자(맨 위 소개글처럼), 큰 제목만(“…걸어온 길”처럼 파란 밑줄 제목).
          </li>
          <li>
            <b>종류</b>: 문단 · ■ 소제목 · 연혁 날짜(굵은 날짜) · <b>연도 상자 시작</b>(예: 2021 — 그 아래 줄들이 왼쪽 남색 띠 상자로 묶입니다. 다음
            연도 줄이 나오면 새 상자가 시작됩니다).
          </li>
          <li>줄마다 글씨 크기, 색, 정렬(가운데 등), 굵게를 고를 수 있습니다.</li>
          <li>
            줄을 <b>지우려면 내용을 비우고</b> 저장하세요. 줄 위치를 바꾸려면 <b>순서 숫자</b>를 바꿉니다 (2번과 3번 사이에 넣으려면 2.5).
          </li>
          <li>빈 줄은 3개씩 보입니다. 더 필요하면 저장한 뒤 다시 3줄이 생깁니다.</li>
        </ul>
      </section>

      <div className="space-y-6">
        {list.length === 0 && <p className="py-10 text-center text-slate-400">상자가 없습니다. 아래에서 추가해 주세요.</p>}
        {list.map((s, i) => (
          <section key={s.id} className="card p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-bold text-slate-900">
                {i + 1}. {s.title || '(제목 없는 상자)'}
              </h2>
              <div className="flex shrink-0 gap-1">
                <form action={moveIntroSection}>
                  <input type="hidden" name="id" value={s.id} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="상자 위로">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                <form action={moveIntroSection}>
                  <input type="hidden" name="id" value={s.id} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={i === list.length - 1} className="btn-outline !px-2.5" aria-label="상자 아래로">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </form>
                <form action={deleteIntroSection}>
                  <input type="hidden" name="id" value={s.id} />
                  <ConfirmButton message={`"${s.title || '제목 없는 상자'}" 상자를 통째로 삭제할까요?`} className="btn-danger !px-2.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <SectionForm s={s} />
          </section>
        ))}
      </div>

      <section className="card mt-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 상자 추가 (맨 아래에 붙습니다)
        </h2>
        <SectionForm />
      </section>
    </div>
  );
}
