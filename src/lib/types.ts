export type Board =
  | 'notice'
  | 'press'
  | 'gallery'
  | 'agreement'
  | 'law'
  | 'education'
  | 'free'
  | 'library' // 자료실 게시판
  | 'member'; // 조합원게시판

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

export type ApplicationType = 'join' | 'labor' | 'injury' | 'paid' | 'supply';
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
  // 물품지원신청 전용 (region = 지회명)
  address?: string; // 주소
  supply_id?: string | null; // 신청한 물품
  supply_name?: string; // 신청 당시 물품 이름
  quantity?: number | null; // 신청 수량
}

/** 조합원혜택 > 물품지원 물품 (관리자가 이름·수량 관리, 신청 시 자동 차감) */
export interface Supply {
  id: string;
  name: string;
  stock: number; // 남은 수량
  sort_order: number;
  active: boolean;
  created_at?: string;
}

export type QuickIcon = 'phone' | 'user' | 'file' | 'calendar' | 'megaphone' | 'image';

/** 좌측 사이드바 배너 (조합가입신청, 조직도 등). 메인 화면 4번째 칸에도 같이 표시 */
export interface SideBanner {
  id: string;
  image: string; // 비어 있으면 남색 기본 카드에 label 표시
  link: string; // /사이트경로 또는 https:// 외부 주소
  label: string; // 이미지 설명 겸 기본 카드 글자
}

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
  // 좌측 사이드바 배너 목록 (관리자 > 좌측 배너에서 추가·수정)
  sideBanners: SideBanner[];
  /** @deprecated 예전 단일 가입 배너 (sideBanners 가 없을 때 자동 변환용) */
  joinBannerImage?: string;
  /** @deprecated */
  joinBannerLink?: string;
  youtubeUrl: string; // 비어 있으면 아이콘 숨김
  facebookUrl: string; // 비어 있으면 아이콘 숨김
  // 메인 배너 자동 넘김 간격(초). 0 이면 자동으로 넘기지 않음
  bannerIntervalSec: number;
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
  // 위원장 인사말 사진 (위에서부터 차례로 표시). 하나라도 있으면 글 대신 사진을 보여 줌
  greetingImages: string[];
  // 노조소개 페이지를 이루는 상자(섹션)들. 관리자 > 노조소개 에서 편집
  introSections: IntroSection[];
  benefitsText: string; // 한 줄에 하나: "제목|설명"
  directionsText: string;
  mapEmbedUrl: string;
  workHours: string;
  // 개인정보처리방침·이용약관 (비어 있으면 위원장/대표 연락처로 표시)
  privacyOfficer: string; // 개인정보 보호책임자 (직책 성명)
  privacyPhone: string;
  privacyEmail: string;
  dataRegion: string; // 데이터 보관 지역 (Supabase 프로젝트 지역)
  policyDate: string; // 시행일 YYYY-MM-DD
  supplyNotice: string; // 물품지원 화면 맨 위 안내 문구 (비우면 숨김)
}

// ───────────── 노조소개 페이지 편집 ─────────────
export type IntroStyle = 'heading' | 'tint' | 'card';
export type IntroIcon = 'book' | 'calendar' | 'bulb' | 'flag' | 'users' | 'award' | 'none';
/** text: 일반 문단 / title: ■ 소제목 / date: 연혁 날짜 / year: 연도 표시(아래 줄들을 왼쪽 띠 상자로 묶음) */
export type IntroBlockType = 'text' | 'title' | 'date' | 'year';
export type IntroSize = 'xl' | 'lg' | 'md' | 'sm';
export type IntroColor = 'default' | 'navy' | 'blue' | 'pink' | 'black' | 'gray' | 'red';
export type IntroAlign = 'left' | 'center' | 'right';

export interface IntroBlock {
  type: IntroBlockType;
  text: string;
  size: IntroSize;
  color: IntroColor;
  align: IntroAlign;
  bold: boolean;
}

export interface IntroSection {
  id: string;
  title: string; // 상자 제목 (비워 두면 제목 없이 내용만)
  icon: IntroIcon;
  style: IntroStyle; // heading: 큰 제목+파란 밑줄 / tint: 연한 파란 상자 / card: 흰 상자
  blocks: IntroBlock[];
}

export const BOARD_LABEL: Record<Board, string> = {
  notice: '공지사항',
  press: '보도자료/성명서',
  gallery: '조합활동갤러리',
  agreement: '단체협약/규약',
  law: '노동법률자료',
  education: '교육자료',
  free: '자유게시판',
  library: '자료실',
  member: '조합원게시판',
};

export const APPLICATION_LABEL: Record<ApplicationType, string> = {
  join: '조합가입신청',
  labor: '고충게시판',
  injury: '산재상담/지원(이전 접수)',
  paid: '유급조합활동신청',
  supply: '물품지원신청',
};
