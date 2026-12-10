export interface NavChild {
  label: string;
  href: string;
}
export interface NavSection {
  key: string;
  label: string;
  children: NavChild[];
}

export const NAV: NavSection[] = [
  {
    key: 'about',
    label: '노동조합소개',
    children: [
      { label: '노조소개', href: '/about/intro' },
      { label: '위원장인사말', href: '/about/greeting' },
      { label: '자주하는질문', href: '/about/faq' },
      { label: '오시는길', href: '/about/location' },
    ],
  },
  {
    key: 'join',
    label: '조합가입안내',
    children: [
      { label: '가입혜택안내', href: '/join/benefits' },
      { label: '조합가입신청', href: '/join/apply' },
    ],
  },
  {
    key: 'news',
    label: '소식마당',
    children: [
      { label: '공지사항', href: '/news/notice' },
      { label: '보도자료/성명서', href: '/news/press' },
      { label: '조합활동갤러리', href: '/news/gallery' },
    ],
  },
  {
    key: 'archive',
    label: '자료실',
    children: [{ label: '자료실 게시판', href: '/archive/library' }],
  },
  {
    key: 'counsel',
    label: '고충상담',
    children: [{ label: '고충게시판', href: '/counsel/board' }],
  },
  {
    key: 'activity',
    label: '유급조합활동',
    children: [{ label: '유급조합활동신청', href: '/activity/paid' }],
  },
  {
    key: 'benefit',
    label: '조합원혜택',
    children: [{ label: '물품지원', href: '/benefits/supply' }],
  },
  {
    key: 'community',
    label: '자유게시판',
    children: [
      { label: '조합원게시판', href: '/community/member' },
      { label: '자유게시판', href: '/community/free' },
    ],
  },
];

export function findSection(pathname: string): NavSection | undefined {
  return NAV.find((s) => s.children.some((c) => pathname === c.href || pathname.startsWith(c.href + '/')));
}
