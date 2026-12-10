'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, CircleHelp, FileText, Image as ImageIcon, Inbox, LayoutDashboard, LogOut, Package, PenLine, PanelLeft, Settings } from 'lucide-react';
import { adminLogout } from '@/app/admin/actions';
import { cn } from '@/lib/utils';

const ITEMS = [
  { href: '/admin', label: '대시보드', icon: LayoutDashboard, exact: true },
  { href: '/admin/banners', label: '메인 배너', icon: ImageIcon },
  { href: '/admin/side-banners', label: '좌측 배너', icon: PanelLeft },
  { href: '/admin/settings', label: '사이트 설정', icon: Settings },
  { href: '/admin/intro', label: '노조소개', icon: BookOpen },
  { href: '/admin/greeting', label: '인사말 사진', icon: PenLine },
  { href: '/admin/posts', label: '게시글·자료', icon: FileText },
  { href: '/admin/faq', label: 'FAQ', icon: CircleHelp },
  { href: '/admin/supplies', label: '물품 관리', icon: Package },
  { href: '/admin/applications', label: '접수 내역', icon: Inbox },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 bg-navy text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4">
        <Link href="/admin" className="shrink-0 py-3 text-base font-extrabold">
          관리자
        </Link>
        <nav className="flex flex-1 gap-1 overflow-x-auto py-2" aria-label="관리자 메뉴">
          {ITEMS.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-sm',
                  active ? 'bg-white/20 font-bold' : 'text-white/75 hover:bg-white/10 hover:text-white',
                )}
              >
                <Icon className="h-4 w-4" /> {label}
              </Link>
            );
          })}
        </nav>
        <Link href="/" target="_blank" className="hidden shrink-0 text-xs text-white/70 hover:text-white sm:block">
          사이트 보기 ↗
        </Link>
        <form action={adminLogout}>
          <button type="submit" className="flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-white/80 hover:bg-white/10">
            <LogOut className="h-4 w-4" /> 로그아웃
          </button>
        </form>
      </div>
    </header>
  );
}
