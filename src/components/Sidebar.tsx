'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Facebook, Menu, Phone, UserPlus, X, Youtube } from 'lucide-react';
import { NAV, findSection } from '@/lib/nav';
import { cn } from '@/lib/utils';

interface Props {
  unionName: string;
  logoUrl: string;
  noticeTitle: string;
  phone: string;
  noticeText: string;
  joinBannerImage: string;
  joinBannerLink: string;
  youtubeUrl: string;
  facebookUrl: string;
  joinApplyUrl: string; // 조합가입신청 메뉴를 누르면 열 외부 주소 (비어 있으면 사이트 안 신청 폼)
}

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
      <path
        d="M8 21c4-1 6-5 8-11 2 6 4 10 8 11"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Brand({ unionName, logoUrl }: { unionName: string; logoUrl: string }) {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 text-[#0F2547]" aria-label={`${unionName} 홈`}>
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="" className="h-9 w-auto max-w-[56px] shrink-0 object-contain" />
      ) : (
        <LogoMark className="h-9 w-9 shrink-0" />
      )}
      {/* 이름이 길면 글자를 조금 줄이고 띄어쓰기 자리에서 두 줄로 나눔 (말줄임 없음)
          예) "한국노총 전국택배산업노동조합" → 한국노총 / 전국택배산업노동조합 */}
      <span
        className={cn(
          'min-w-0 font-extrabold leading-tight tracking-tight [word-break:keep-all]',
          unionName.length > 9 ? 'text-[15px] lg:text-[17px]' : 'text-xl',
        )}
      >
        {unionName}
      </span>
    </Link>
  );
}

/** 외부 주소(http…)는 새 창, 사이트 내부 경로(/…)는 같은 창으로 이동 */
function SmartLink({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className} aria-label={label}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label ? `${label} (새 창)` : undefined}>
      {children}
    </a>
  );
}

export default function Sidebar({
  unionName,
  logoUrl,
  noticeTitle,
  phone,
  noticeText,
  joinBannerImage,
  joinBannerLink,
  youtubeUrl,
  facebookUrl,
  joinApplyUrl,
}: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  // 아코디언: 한 번에 하나만 펼침. 현재 페이지가 속한 대분류(홈이면 첫 번째)가 기본으로 열림
  const [openKey, setOpenKey] = useState<string | null>(findSection(pathname)?.key ?? NAV[0].key);

  useEffect(() => {
    setMobileOpen(false);
    const sec = findSection(pathname);
    if (sec) setOpenKey(sec.key);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const hasSns = Boolean(youtubeUrl || facebookUrl);

  return (
    <>
      {/* 모바일 상단바 */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-slate-200 bg-white pl-4 pr-2 lg:hidden">
        <Brand unionName={unionName} logoUrl={logoUrl} />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-2.5 text-[#0F2547] hover:bg-slate-100"
          aria-label="메뉴 열기"
          aria-expanded={mobileOpen}
          aria-controls="site-sidebar"
        >
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {/* 모바일 오버레이 */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-slate-900/40 transition-opacity lg:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden
      />

      {/* 사이드바 전체가 한 덩어리로 스크롤: 화면이 낮아도 메뉴가 하단 배너에 가려지지 않음 */}
      <aside
        id="site-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[86vw] flex-col overflow-y-auto border-r border-slate-200 bg-white text-[#1E293B] transition-transform duration-300',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full',
        )}
        aria-label="주 메뉴"
      >
        <div className="flex min-h-16 shrink-0 items-center justify-between gap-2 py-3 pl-5 pr-3 lg:min-h-24 lg:px-6 lg:pt-5">
          <Brand unionName={unionName} logoUrl={logoUrl} />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 rounded-md p-1.5 text-[#0F2547] hover:bg-slate-100 lg:hidden"
            aria-label="메뉴 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="shrink-0 px-6 pb-4">
          <ul className="space-y-1">
            {NAV.map((section) => {
              const open = openKey === section.key;
              const panelId = `nav-${section.key}`;
              return (
                <li key={section.key}>
                  <button
                    type="button"
                    onClick={() => setOpenKey(open ? null : section.key)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between rounded-md py-3 text-left text-[19px] font-bold text-[#0F2547] hover:text-navy-500"
                  >
                    {section.label}
                    <ChevronDown
                      className={cn('h-4 w-4 text-slate-400 transition-transform duration-300', open && 'rotate-180')}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <ul className="ml-1 overflow-hidden border-l border-slate-200" inert={!open}>
                      {section.children.map((c) => {
                        const active = pathname === c.href || pathname.startsWith(c.href + '/');
                        // 조합가입신청: 관리자가 외부 주소를 넣었으면 새 창으로 열기
                        if (c.href === '/join/apply' && /^https?:\/\//i.test(joinApplyUrl)) {
                          return (
                            <li key={c.href}>
                              <a
                                href={joinApplyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${c.label} (새 창)`}
                                className="flex items-center gap-1.5 py-2 pl-4 pr-2 text-[16px] text-[#1E293B]/75 transition-colors hover:text-[#0F2547]"
                              >
                                {c.label}
                                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                              </a>
                            </li>
                          );
                        }
                        return (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={active ? 'page' : undefined}
                              className={cn(
                                'block py-2 pl-4 pr-2 text-[16px] transition-colors',
                                active
                                  ? '-ml-px border-l-2 border-[#0F2547] font-bold text-[#0F2547]'
                                  : 'text-[#1E293B]/75 hover:text-[#0F2547]',
                              )}
                            >
                              {c.label}
                            </Link>
                          </li>
                        );
                      })}
                      <li aria-hidden className="h-2" />
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 하단 영역: 가입 배너 → SNS → 고충상담 전화 (관리자 > 사이트 설정에서 수정) */}
        <div className="mt-auto space-y-3 px-5 pb-5 pt-2">
          <SmartLink
            href={joinBannerLink}
            label="조합가입신청"
            className="group block overflow-hidden rounded-xl ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {joinBannerImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={joinBannerImage} alt="조합가입신청" className="block h-auto max-h-40 w-full object-cover" />
            ) : (
              // 배너 이미지가 없을 때 보여주는 기본 카드
              <span className="flex items-center gap-3 bg-[#0F2547] px-4 py-3.5 text-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <UserPlus className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-extrabold">조합가입신청</span>
                  <span className="block text-xs text-white/75">지금 가입하고 함께하세요</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-white/70 transition group-hover:translate-x-0.5" />
              </span>
            )}
          </SmartLink>

          {hasSns && (
            <div className="flex gap-2">
              {youtubeUrl && (
                <SmartLink
                  href={youtubeUrl}
                  label="유튜브"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-semibold text-[#1E293B] transition hover:border-[#FF0000]/40 hover:bg-red-50 hover:text-[#FF0000]"
                >
                  <Youtube className="h-5 w-5" /> 유튜브
                </SmartLink>
              )}
              {facebookUrl && (
                <SmartLink
                  href={facebookUrl}
                  label="페이스북"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-semibold text-[#1E293B] transition hover:border-[#1877F2]/40 hover:bg-blue-50 hover:text-[#1877F2]"
                >
                  <Facebook className="h-5 w-5" /> 페이스북
                </SmartLink>
              )}
            </div>
          )}

          <div className="rounded-xl bg-[#F1F5F9] p-4 text-[#0F2547]">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-500">
              <Phone className="h-3.5 w-3.5" /> {noticeTitle}
            </p>
            <a
              href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
              className="mt-1 block text-2xl font-extrabold tracking-tight hover:underline"
            >
              {phone}
            </a>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{noticeText}</p>
          </div>
        </div>
      </aside>
    </>
  );
}
