import type { IntroBlock, IntroSection, Settings } from './types';

/** 노조소개 기본 줄 만들기 도우미 */
const b = (type: IntroBlock['type'], text: string, o: Partial<IntroBlock> = {}): IntroBlock => ({
  type,
  text,
  size: type === 'title' ? 'lg' : 'md',
  color: type === 'title' ? 'blue' : 'default',
  align: 'left',
  bold: type !== 'text',
  ...o,
});

export const DEFAULT_INTRO_SECTIONS: IntroSection[] = [
  {
    id: 'intro-head',
    title: '한국노총 전국택배산업노동조합이 걸어온 길',
    icon: 'book',
    style: 'heading',
    blocks: [],
  },
  {
    id: 'intro-lead',
    title: '',
    icon: 'none',
    style: 'tint',
    blocks: [
      b('text', '현장을 바꾸고, 제도를 바꾸고, 노동자의 권리를 지켜온 길', { size: 'xl', color: 'navy', align: 'center', bold: true }),
      b('text', '한국노총 전국택배산업노동조합은 택배노동자의 생명과 안전, 노동기본권 보장을 최우선 가치로 삼아 현장의 작은 목소리부터 국가 정책과 제도 개선까지 함께 만들어 왔습니다.', { color: 'black' }),
      b('text', '우리는 단순히 문제를 제기하는 노동조합이 아니라, 사회적 대화와 교섭을 통해 실질적인 변화를 만들어내는 정책노조, 상생과 협력을 통해 지속 가능한 택배산업을 만드는 책임 있는 노동조합을 지향하고 있습니다. 과로사 방지 대책, 사회적 합의, 단체협약 체결, 주5일 배송제 추진, 적정수수료 확보, 노동기본권 보장, 복지 확대, 사회공헌 활동까지 노동자의 삶을 바꾸는 모든 변화의 중심에는 한국노총 전국택배산업노동조합이 함께했습니다.'),
    ],
  },
  {
    id: 'intro-history',
    title: '조합 연혁',
    icon: 'calendar',
    style: 'card',
    blocks: [
      b('date', '2020년 12월'),
      b('text', '전국택배연합노동조합 설립 신고'),
      b('date', '2021년 1월'),
      b('text', '강원지부 출범을 시작으로 충청·서울경기·경상·호남지부를 잇달아 설립하며 전국 조직망 구축'),
      b('date', '2021년 2월'),
      b('text', '한국노총 전국연대노동조합 산하 「택배산업본부」 출범 및 각 지역 지부(충청, 서울·경기, 경상, 호남) 발족'),
      b('date', '2025년 10월'),
      b('text', '노동조합 명칭을 한국노총 전국택배산업노동조합으로 변경'),
      b('date', '2025년 12월'),
      b('text', '한국노총 전국연대노동조합 지부 편입 및 설립신고사항 변경 완료'),
    ],
  },
  {
    id: 'intro-achieve',
    title: '주요 활동 및 성과',
    icon: 'bulb',
    style: 'card',
    blocks: [
      b('year', '2021'),
      b('title', '택배 과로사 방지 사회적 합의 이끌어내다'),
      b('text', '국회와 정부, 택배업계가 참여한 사회적 논의 과정에서 분류작업은 택배노동자의 본연의 업무가 아니라는 원칙을 사회적으로 확립하는 데 기여하였습니다. 이를 통해 장시간 노동 개선의 첫 출발점을 마련했습니다.'),
      b('title', '한국노총 택배산업본부 공식 출범'),
      b('text', '"과로사 없는 택배현장"과 "노동기본권 보장"을 목표로 전국 조직을 본격적으로 확대하며 노동자의 권익 보호 활동을 시작했습니다.'),
    ],
  },
];


export const DEFAULT_SETTINGS: Settings = {
  unionName: '전국노동조합',
  logoUrl: '',
  sidebarNoticeTitle: '고충상담 전화',
  sidebarPhone: '02-1234-5678',
  sidebarNoticeText: '평일 09:00 ~ 18:00 · 상담 내용은 비밀이 보장됩니다.',
  sideBanners: [{ id: 'join', image: '', link: '/join/apply', label: '조합가입신청' }],
  youtubeUrl: '',
  facebookUrl: '',
  bannerIntervalSec: 5,
  quickMenus: [
    { label: '고충상담', href: '/counsel/board', icon: 'phone' },
    { label: '조합가입안내', href: '/join/benefits', icon: 'user' },
    { label: '자료실', href: '/archive/library', icon: 'file' },
  ],
  footerAddress: '서울특별시 ○○구 ○○로 123, 노동회관 5층',
  footerPhone: '02-1234-5678',
  footerFax: '02-1234-5679',
  footerEmail: 'union@example.org',
  joinApplyUrl: '',
  cmsLabel: 'CMS 자동이체 신청',
  cmsUrl: '',
  introText:
    '전국노동조합은 노동자의 권리를 지키고, 더 나은 일터와 내일을 만들기 위해 모인 노동자들의 자주적 단결체입니다.\n\n' +
    '우리는 업종·고용형태·성별·연령에 관계없이 일하는 모든 사람이 존엄하게 일할 수 있는 사회를 목표로 합니다. ' +
    '임금·근로시간·안전보건·고용안정 등 일터의 문제를 함께 해결하고, 단체교섭과 노동법 개정 활동, 교육·상담 사업을 펼치고 있습니다.\n\n' +
    '주요 활동\n' +
    '· 단체교섭 및 단체협약 체결 지원\n' +
    '· 노동·산재 상담 및 권리구제 지원\n' +
    '· 조합원 교육 및 노동법률 정보 제공\n' +
    '· 노동환경 개선을 위한 정책 제안과 연대 활동',
  chairmanName: '홍길동',
  chairmanTitle: '전국노동조합 위원장',
  greetingText:
    '조합원 여러분, 그리고 홈페이지를 찾아주신 모든 분께 인사드립니다.\n\n' +
    '노동조합은 혼자서는 해결하기 어려운 일터의 문제를 함께 풀어가는 가장 든든한 울타리입니다. ' +
    '우리는 작은 목소리도 소중히 듣고, 그 목소리가 모여 변화를 만든다고 믿습니다.\n\n' +
    '앞으로도 투명하고 민주적인 운영으로 조합원 여러분의 권리를 지키고, ' +
    '함께 일하는 모든 사람이 존중받는 일터를 만들어 가겠습니다. 많은 관심과 참여 부탁드립니다.\n\n' +
    '감사합니다.',
  greetingImages: [],
  introSections: DEFAULT_INTRO_SECTIONS,
  benefitsText:
    '무료 노무·법률 상담|임금체불, 부당해고, 직장 내 괴롭힘 등 노동 문제를 전문 상담원이 안내합니다.\n' +
    '산재 신청 지원|산재 신청 절차 안내부터 승인 이후 권리구제까지 함께합니다.\n' +
    '단체협약 지원|사업장 단체교섭과 협약 체결에 필요한 자료와 자문을 제공합니다.\n' +
    '교육·강좌 참여|노동법, 안전보건, 조합 리더십 등 조합원 대상 교육에 참여할 수 있습니다.\n' +
    '조합원 복지 소식|제휴 혜택과 복지 정보를 가장 먼저 안내해 드립니다.\n' +
    '연대와 소통|공지, 성명서, 활동 소식을 통해 조합 활동을 투명하게 공유합니다.',
  directionsText:
    '지하철: ○호선 ○○역 3번 출구에서 도보 5분\n버스: ○○○, ○○○번 ○○정류장 하차\n주차: 건물 지하 주차장 이용 (방문 시 안내데스크 문의)',
  mapEmbedUrl: '',
  workHours: '평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00, 주말·공휴일 휴무)',
  privacyOfficer: '',
  privacyPhone: '',
  privacyEmail: '',
  dataRegion: '',
  policyDate: '2026-12-10',
  supplyNotice: '개인 지원은 불가합니다. 지회를 통해 지원해 주세요.',
};
