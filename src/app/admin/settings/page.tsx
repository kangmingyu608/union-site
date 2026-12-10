import Link from 'next/link';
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
            <Field label="로고 이미지" hint="흰 배경에서 잘 보이는 진한 색 또는 투명 배경 로고를 권장합니다 (사이드바 배경이 흰색입니다).">
              {s.logoUrl && (
                <div className="mb-2 inline-flex items-center gap-3 rounded-lg bg-white p-3 ring-1 ring-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.logoUrl} alt="현재 로고" className="h-9 w-auto" />
                  <label className="flex items-center gap-1.5 text-xs text-slate-500">
                    <input type="checkbox" name="removeLogo" /> 제거
                  </label>
                </div>
              )}
              <FileInput name="logo" accept="image/*" resize maxPx={400} limitMb={UPLOAD_LIMIT_MB} label="로고 업로드" />
            </Field>
          </div>
        </Section>

        <Section title="좌측 사이드바 · SNS 링크">
          <p className="mb-4 rounded-lg bg-navy-50 px-4 py-3 text-sm text-slate-700">
            조합가입신청·조직도 같은 좌측 배너는 위쪽 메뉴의{' '}
            <Link href="/admin/side-banners" className="font-semibold text-navy underline">
              좌측 배너
            </Link>
            에서 추가·수정합니다.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="유튜브 주소" hint="비워두면 유튜브 아이콘이 숨겨집니다.">
              <input name="youtubeUrl" maxLength={500} defaultValue={s.youtubeUrl} placeholder="https://www.youtube.com/@채널이름" className="input" />
            </Field>
            <Field label="페이스북 주소" hint="비워두면 페이스북 아이콘이 숨겨집니다.">
              <input name="facebookUrl" maxLength={500} defaultValue={s.facebookUrl} placeholder="https://www.facebook.com/페이지이름" className="input" />
            </Field>
          </div>
        </Section>

        <Section title="좌측 사이드바 고충상담 전화 박스">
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

        <Section title="조합가입신청 외부 주소">
          <Field
            label="조합가입신청 버튼을 누르면 열 주소"
            hint="왼쪽 메뉴 '조합가입안내 > 조합가입신청', 가입혜택안내의 신청 버튼, 이동 주소가 /join/apply 인 좌측 배너가 이 주소를 새 창으로 엽니다. 비워두면 홈페이지 안의 신청서가 열립니다."
          >
            <input name="joinApplyUrl" maxLength={500} defaultValue={s.joinApplyUrl} placeholder="https://외부-신청-주소" className="input" />
          </Field>
        </Section>

        <Section title="조합비 CMS 자동이체 외부 링크 (홈페이지 안 조합가입신청서의 버튼)">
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
            <input type="hidden" name="introText" value={s.introText} />
            <p className="rounded-lg bg-navy-50 px-4 py-3 text-sm text-slate-700">
              노조소개 페이지는 관리자 메뉴의{' '}
              <a href="/admin/intro" className="font-bold text-navy underline">
                노조소개
              </a>
              에서, 인사말 사진은{' '}
              <a href="/admin/greeting" className="font-bold text-navy underline">
                인사말 사진
              </a>
              에서 편집합니다.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="위원장 직함">
                <input name="chairmanTitle" maxLength={60} defaultValue={s.chairmanTitle} className="input" />
              </Field>
              <Field label="위원장 성함">
                <input name="chairmanName" maxLength={30} defaultValue={s.chairmanName} className="input" />
              </Field>
            </div>
            <Field label="위원장 인사말 (글)" hint="'인사말 사진'을 올리면 이 글 대신 사진이 보입니다. 사진을 모두 지우면 이 글이 다시 보입니다.">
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

        <Section title="개인정보처리방침 · 이용약관 (푸터 링크 페이지)">
          <p className="mb-4 text-sm text-slate-500">
            푸터의 개인정보처리방침에 표시됩니다. 비워두면 위원장 이름과 대표 전화·이메일이 대신 표시됩니다.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="개인정보 보호책임자 (직책 성명)">
              <input name="privacyOfficer" maxLength={60} defaultValue={s.privacyOfficer} placeholder="예) 사무처장 홍길동" className="input" />
            </Field>
            <Field label="시행일">
              <input name="policyDate" type="date" defaultValue={s.policyDate} className="input" />
            </Field>
            <Field label="보호책임자 전화">
              <input name="privacyPhone" maxLength={30} defaultValue={s.privacyPhone} placeholder={s.footerPhone} className="input" />
            </Field>
            <Field label="보호책임자 이메일">
              <input name="privacyEmail" type="email" maxLength={100} defaultValue={s.privacyEmail} placeholder={s.footerEmail} className="input" />
            </Field>
            <div className="md:col-span-2">
              <Field label="데이터 보관 지역" hint="Supabase 대시보드 > Project Settings > General 의 Region 을 적어 주세요. (예: 대한민국(서울), 일본(도쿄))">
                <input name="dataRegion" maxLength={60} defaultValue={s.dataRegion} placeholder="예) 대한민국(서울)" className="input" />
              </Field>
            </div>
          </div>
        </Section>

        <div className="sticky bottom-0 -mx-4 border-t border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
          <SubmitButton className="btn-primary px-8">설정 저장</SubmitButton>
        </div>
      </form>
    </div>
  );
}
