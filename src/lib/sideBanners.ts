import type { Settings } from './types';
import { safeHref } from './utils';

export interface ResolvedSideBanner {
  id: string;
  image: string;
  label: string;
  href: string;
  external: boolean; // true 면 새 창으로 열기
}

/** 좌측 배너 링크 정리: '/join/apply' 이고 관리자가 외부 가입신청 주소를 넣었으면 그 주소로 연결 */
export function resolveSideBanners(s: Settings): ResolvedSideBanner[] {
  const applyUrl = safeHref(s.joinApplyUrl);
  return (s.sideBanners ?? []).map((b) => {
    let href = safeHref(b.link) || '/join/apply';
    if (href === '/join/apply' && /^https?:\/\//i.test(applyUrl)) href = applyUrl;
    return { id: b.id, image: b.image, label: b.label || '배너', href, external: /^https?:\/\//i.test(href) };
  });
}
