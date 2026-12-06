export type Board =
  | 'notice'
  | 'press'
  | 'gallery'
  | 'agreement'
  | 'law'
  | 'education'
  | 'free';

export interface Attachment {
  name: string;
  url: string;
  size?: number;
}

export interface Post {
  id: string;
  board: Board;
  title: string;
  content: string;
  author: string;
  /** 자유게시판 전용 — 절대 클라이언트 컴포넌트로 넘기지 마세요 */
  password_hash?: string | null;
  images: string[];
  attachments: Attachment[];
  pinned: boolean;
  views: number;
  created_at: string;
}

export interface Banner {
  id: string;
  image_url: string | null;
  title: string;
  subtitle: string;
  sort_order: number;
  active: boolean;
  created_at?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export type EventColor = 'navy' | 'blue' | 'red' | 'green' | 'purple' | 'orange';

export interface EventItem {
  id: string;
  title: string;
  start_date: string; // YYYY-MM-DD
  end_date: string; // YYYY-MM-DD
  color: EventColor;
  description: string;
}

export type ApplicationType = 'join' | 'labor' | 'injury' | 'paid';
export type ApplicationStatus = 'pending' | 'done';

export interface Application {
  id: string;
  type: ApplicationType;
  name: string;
  phone: string;
  region: string;
  referrer: string;
  title: string;
  content: string;
  is_secret: boolean;
  status: ApplicationStatus;
  created_at: string;
  // 유급조합활동신청 전용 (region = 소속, content = 해당 내용)
  position?: string; // 직급
  activity_date?: string | null; // 활동 날짜 YYYY-MM-DD
  edu_time?: string; // 교육시간 (예: 13:00~17:00, 4시간)
}

export type QuickIcon = 'phone' | 'user' | 'file' | 'calendar' | 'megaphone' | 'image';

export interface QuickMenu {
  label: string;
  href: string;
  icon: QuickIcon;
}

export interface Settings {
  unionName: string;
  logoUrl: string;
  // 좌측 사이드바 하단 안내 배너
  sidebarNoticeTitle: string;
  sidebarPhone: string;
  sidebarNoticeText: string;
  // 좌측 사이드바 조합가입신청 배너 / SNS 링크
  joinBannerImage: string; // 비어 있으면 기본 카드 표시
  joinBannerLink: string; // 비어 있으면 /join/apply
  youtubeUrl: string; // 비어 있으면 아이콘 숨김
  facebookUrl: string; // 비어 있으면 아이콘 숨김
  // 퀵메뉴 카드 (3개)
  quickMenus: QuickMenu[];
  // 푸터
  footerAddress: string;
  footerPhone: string;
  footerFax: string;
  footerEmail: string;
  // 조합가입신청 외부 주소 (비어 있으면 사이트 안 신청 폼 사용)
  joinApplyUrl: string;
  // CMS 자동이체 외부 링크
  cmsLabel: string;
  cmsUrl: string;
  // 페이지 본문
  introText: string;
  chairmanName: string;
  chairmanTitle: string;
  greetingText: string;
  benefitsText: string; // 한 줄에 하나: "제목|설명"
  directionsText: string;
  mapEmbedUrl: string;
  workHours: string;
}

export const BOARD_LABEL: Record<Board, string> = {
  notice: '공지사항',
  press: '보도자료/성명서',
  gallery: '조합활동갤러리',
  agreement: '단체협약/규약',
  law: '노동법률자료',
  education: '교육자료',
  free: '자유게시판',
};

export const APPLICATION_LABEL: Record<ApplicationType, string> = {
  join: '조합가입신청',
  labor: '일반노무상담',
  injury: '산재상담/지원',
  paid: '유급조합활동신청',
};
