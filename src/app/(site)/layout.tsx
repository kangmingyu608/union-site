import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import { getSettings } from '@/lib/db';
import { resolveSideBanners } from '@/lib/sideBanners';
import { safeHref } from '@/lib/utils';

// 관리자 수정이 즉시 반영되도록 모든 공개 페이지를 동적 렌더링
export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();

  return (
    <div className="min-h-screen bg-white">
      <Sidebar
        unionName={s.unionName}
        logoUrl={s.logoUrl}
        noticeTitle={s.sidebarNoticeTitle}
        phone={s.sidebarPhone}
        noticeText={s.sidebarNoticeText}
        sideBanners={resolveSideBanners(s)}
        youtubeUrl={safeHref(s.youtubeUrl)}
        facebookUrl={safeHref(s.facebookUrl)}
        joinApplyUrl={safeHref(s.joinApplyUrl)}
      />
      <div className="flex min-h-screen flex-col pt-14 lg:ml-72 lg:pt-0">
        <main className="flex-1">{children}</main>
        <Footer s={s} />
      </div>
    </div>
  );
}
