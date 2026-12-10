import Link from 'next/link';
import { ChevronRight, UserPlus } from 'lucide-react';
import type { ResolvedSideBanner } from '@/lib/sideBanners';

/** 좌측 배너 묶음 (사이드바와 메인 화면 4번째 칸에서 함께 사용) */
export default function SideBannerList({ banners }: { banners: ResolvedSideBanner[] }) {
  if (banners.length === 0) return null;
  return (
    <div className="space-y-3">
      {banners.map((b) => {
        const body = b.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={b.image} alt={b.label} className="block h-auto w-full" />
        ) : (
          // 이미지가 없을 때 보여주는 기본 카드
          <span className="flex items-center gap-3 bg-[#0F2547] px-4 py-3.5 text-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <UserPlus className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-extrabold">{b.label}</span>
              <span className="block text-xs text-white/75">바로가기</span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-white/70 transition group-hover:translate-x-0.5" />
          </span>
        );
        const cls = 'group block overflow-hidden rounded-xl ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md';
        return b.external ? (
          <a key={b.id} href={b.href} target="_blank" rel="noopener noreferrer" aria-label={`${b.label} (새 창)`} className={cls}>
            {body}
          </a>
        ) : (
          <Link key={b.id} href={b.href} aria-label={b.label} className={cls}>
            {body}
          </Link>
        );
      })}
    </div>
  );
}
