'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NAV, findSection } from '@/lib/nav';
import { cn } from '@/lib/utils';

interface Props {
  unionName: string;
  logoUrl: string;
  noticeTitle: string;
  phone: string;
  noticeText: string;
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
    <Link href="/" className="flex items-center gap-2.5 text-white" aria-label={`${unionName} 홈`}>
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="" className="h-9 w-auto max-w-[56px] object-contain" />
      ) : (
        <LogoMark className="h-9 w-9 shrink-0" />
      )}
      <span className="text-xl font-extrabold tracking-tight">{unionName}</span>
    </Link>
  );
}

export default function Sidebar({ unionName, logoUrl, noticeTitle, phone, noticeText }: Props) {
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

  return (
    <>
      {/* 모바일 상단바 */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between bg-navy px-4 lg:hidden">
        <Brand unionName={unionName} logoUrl={logoUrl} />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-2 text-white hover:bg-white/10"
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
          'fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden
      />

      <aside
        id="site-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-navy text-white transition-transform duration-300',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="주 메뉴"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-6 pt-2 lg:h-24 lg:pt-4">
          <Brand unionName={unionName} logoUrl={logoUrl} />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-2 hover:bg-white/10 lg:hidden"
            aria-label="메뉴 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 pb-4">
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
                    className="flex w-full items-center justify-between rounded-md py-3 text-left text-[19px] font-bold hover:text-navy-300"
                  >
                    {section.label}
                    <ChevronDown
                      className={cn('h-4 w-4 text-white/60 transition-transform duration-300', open && 'rotate-180')}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <ul className="ml-1 overflow-hidden border-l border-white/20" inert={!open}>
                      {section.children.map((c) => {
                        const active = pathname === c.href || pathname.startsWith(c.href + '/');
                        return (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={active ? 'page' : undefined}
                              className={cn(
                                'block py-2 pl-4 pr-2 text-[16px] transition-colors',
                                active
                                  ? 'border-l-2 border-white -ml-px font-bold text-white'
                                  : 'text-white/75 hover:text-white',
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

        {/* 좌측 배너 공지 / 문의 전화번호 (관리자에서 수정) */}
        <div className="m-5 mt-2 rounded-xl bg-white/10 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-300">
            <Phone className="h-3.5 w-3.5" /> {noticeTitle}
          </p>
          <a
            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
            className="mt-1 block text-2xl font-extrabold tracking-tight hover:underline"
          >
            {phone}
          </a>
          <p className="mt-1 text-xs leading-relaxed text-white/70">{noticeText}</p>
        </div>
      </aside>
    </>
  );
}
