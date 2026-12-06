import { isAdmin } from '@/lib/auth';
import { AdminTitle, Field, Flash, Section, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import FileInput from '@/components/admin/FileInput';
import { NAV } from '@/lib/nav';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { getSettings } from '@/lib/db';
import { saveSettings } from '../actions';

export const metadata = { title: '사이트 설정' };

const PAGE_OPTIONS = NAV.flatMap((sec) => sec.children.map((c) => ({ href: c.href, label: `${sec.label} > ${c.label}` })));

const ICON_OPTIONS = [
  ['phone', '전화/상담'],
  ['user', '사람/가입'],
  ['file', '문서'],
  ['calendar', '달력'],
  ['megaphone', '확성기'],
  ['image', '사진'],
];

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const s = await getSettings();

  return (
    <div className={adminPage}>
      <AdminTitle title="사이트 설정" desc="노조명·로고, 좌측 사이드바 안내, 퀵메뉴, 푸터, 각 소개 페이지의 문구를 수정합니다." />
      <Flash {...sp} />

      <form action={saveSettings}>
        <Section title="기본 정보 · 로고">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="노조명 (사이드바·푸터·브라우저 제목)">
              <input name="unionName" required maxLength={40} defaultValue={s.unionName} className="input" />
            </Field>
            <Field label="로고 이미지" hint="흰색/투명 배경 로고를 권장합니다 (사이드바 배경이 네이비입니다).">
              {s.logoUrl && (
                <div className="mb-2 inline-flex items-center gap-3 rounded-lg bg-navy p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.logoUrl} alt="현재 로고" className="h-9 w-auto" />
                  <label className="flex items-center gap-1.5 text-xs text-white/80">
                    <input type="checkbox" name="removeLogo" /> 제거
                  </label>
                </div>
              )}
              <FileInput name="logo" accept="image/*" resize maxPx={400} limitMb={UPLOAD_LIMIT_MB} label="로고 업로드" />
            </Field>
          </div>
        </Section>

        <Section title="좌측 사이드바 하단 배너 (공지 / 문의 전화번호)">
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="배너 제목">
              <input name="sidebarNoticeTitle" maxLength={40} defaultValue={s.sidebarNoticeTitle} className="input" />
            </Field>
            <Field label="전화번호">
              <input name="sidebarPhone" maxLength={30} defaultValue={s.sidebarPhone} className="input" />
            </Field>
            <Field label="안내 문구">
              <input name="sidebarNoticeText" maxLength={120} defaultValue={s.sidebarNoticeText} className="input" />
            </Field>
          </div>
        </Section>

        <Section title="메인 퀵메뉴 카드 (3개)">
          <div className="space-y-3">
            {s.quickMenus.map((q, i) => (
              <div key={i} className="grid gap-3 md:grid-cols-[1fr_1.4fr_160px]">
                <Field label={`${i + 1}번 이름`}>
                  <input name={`qm_label_${i}`} maxLength={20} defaultValue={q.label} className="input" />
                </Field>
                <Field label="이동할 메뉴">
                  <select name={`qm_href_${i}`} defaultValue={q.href} className="input">
                    {!PAGE_OPTIONS.some((o) => o.href === q.href) && <option value={q.href}>{q.href}</option>}
                    {PAGE_OPTIONS.map((o) => (
                      <option key={o.href} value={o.href}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="아이콘">
                  <select name={`qm_icon_${i}`} defaultValue={q.icon} className="input">
                    {ICON_OPTIONS.map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            ))}
          </div>
        </Section>

        <Section title="하단 푸터 · 연락처 (오시는길 페이지와 공통)">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Field label="주소">
                <input name="footerAddress" maxLength={200} defaultValue={s.footerAddress} className="input" />
              </Field>
            </div>
            <Field label="대표 전화">
              <input name="footerPhone" maxLength={30} defaultValue={s.footerPhone} className="input" />
            </Field>
            <Field label="팩스">
              <input name="footerFax" maxLength={30} defaultValue={s.footerFax} className="input" />
            </Field>
            <Field label="이메일">
              <input name="footerEmail" type="email" maxLength={100} defaultValue={s.footerEmail} className="input" />
            </Field>
            <Field label="운영 시간">
              <input name="workHours" maxLength={120} defaultValue={s.workHours} className="input" />
            </Field>
          </div>
        </Section>

        <Section title="조합비 CMS 자동이체 외부 링크 (조합가입신청 페이지 버튼)">
          <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
            <Field label="버튼 이름">
              <input name="cmsLabel" maxLength={40} defaultValue={s.cmsLabel} className="input" />
            </Field>
            <Field label="연결할 주소(URL)" hint="비워두면 버튼이 '준비중'으로 비활성화됩니다. https:// 로 시작해야 합니다.">
              <input name="cmsUrl" type="url" maxLength={500} defaultValue={s.cmsUrl} placeholder="https://" className="input" />
            </Field>
          </div>
        </Section>

        <Section title="페이지 본문 문구">
          <div className="space-y-4">
            <Field label="노조소개 본문">
              <textarea name="introText" rows={8} defaultValue={s.introText} className="input" />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="위원장 직함">
                <input name="chairmanTitle" maxLength={60} defaultValue={s.chairmanTitle} className="input" />
              </Field>
              <Field label="위원장 성함">
                <input name="chairmanName" maxLength={30} defaultValue={s.chairmanName} className="input" />
              </Field>
            </div>
            <Field label="위원장 인사말">
              <textarea name="greetingText" rows={8} defaultValue={s.greetingText} className="input" />
            </Field>
            <Field label="가입혜택 목록" hint="한 줄에 하나씩, '제목|설명' 형식으로 입력합니다.">
              <textarea name="benefitsText" rows={7} defaultValue={s.benefitsText} className="input font-mono text-sm" />
            </Field>
            <Field label="교통편 안내">
              <textarea name="directionsText" rows={4} defaultValue={s.directionsText} className="input" />
            </Field>
            <Field label="지도 임베드 주소" hint="Google 지도 → 공유 → 지도 퍼가기에서 iframe 의 src 주소(https://www.google.com/maps/embed?…)만 붙여넣으세요.">
              <input name="mapEmbedUrl" maxLength={1000} defaultValue={s.mapEmbedUrl} className="input" />
            </Field>
          </div>
        </Section>

        <div className="sticky bottom-0 -mx-4 border-t border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
          <SubmitButton className="btn-primary px-8">설정 저장</SubmitButton>
        </div>
      </form>
    </div>
  );
}
