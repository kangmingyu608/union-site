import { randomUUID } from 'node:crypto';
import { hashPassword } from './auth';
import { DEFAULT_SETTINGS } from './defaults';
import { kstNow, ymd } from './date';
import type { Application, Banner, EventItem, Faq, Post, Settings, Supply } from './types';

export interface MockData {
  settings: Settings;
  banners: Banner[];
  posts: Post[];
  faqs: Faq[];
  events: EventItem[];
  applications: Application[];
  supplies: Supply[];
}

const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

function post(
  board: Post['board'],
  title: string,
  content: string,
  ago: number,
  extra: Partial<Post> = {},
): Post {
  return {
    id: randomUUID(),
    board,
    title,
    content,
    author: '관리자',
    images: [],
    attachments: [],
    pinned: false,
    views: Math.floor(Math.random() * 200) + 10,
    created_at: daysAgo(ago),
    ...extra,
  };
}

export function buildSeed(): MockData {
  const now = kstNow();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth() + 1;

  const sample = [{ name: '샘플_첨부파일.txt', url: '/mock/sample.txt', size: 120 }];

  return {
    settings: { ...DEFAULT_SETTINGS },
    banners: [
      {
        id: randomUUID(),
        image_url: '/mock/hero-people.png',
        title: '노동자의 권리를 지키는\n든든한 동반자',
        subtitle: '우리는 하나가 되어 더 나은 내일을 만듭니다',
        sort_order: 1,
        active: true,
      },
      {
        id: randomUUID(),
        image_url: '/mock/hero-people.png',
        title: '혼자 고민하지 마세요\n함께 해결합니다',
        subtitle: '임금체불·부당해고·산재, 지금 바로 고충상담을 신청하세요',
        sort_order: 2,
        active: true,
      },
    ],
    posts: [
      post('notice', '[중요] 2027년 정기 대의원대회 개최 안내', '정기 대의원대회를 아래와 같이 개최하오니 대의원 여러분의 많은 참석 바랍니다.\n\n일시: 추후 공지\n장소: 노동회관 대강당', 1, { pinned: true }),
      post('notice', '조합원 교육 프로그램 신청 안내', '2027년 상반기 조합원 교육 프로그램 신청을 받습니다.', 3),
      post('notice', '연말연시 사무실 운영 안내', '연말연시 휴무 일정을 안내드립니다.', 5),
      post('notice', '노동법률 상담 요일 변경 안내', '매주 화·목 오후 상담이 진행됩니다.', 8),
      post('notice', '조합비 CMS 자동이체 신청 안내', '조합비 CMS 자동이체 신청 방법을 안내합니다.', 12),
      post('notice', '조합 홈페이지가 새롭게 개편되었습니다', '더 쉽고 편리한 홈페이지로 새롭게 찾아뵙습니다.', 15),
      post('notice', '산재 상담 창구 운영 안내', '산재 신청·권리구제 상담 창구를 운영합니다.', 20),
      post('press', '[성명서] 노동자의 안전한 일터를 위한 중대재해 예방 대책을 촉구한다', '일터에서 노동자가 더 이상 목숨을 잃지 않도록 실효성 있는 대책을 촉구합니다.', 2),
      post('press', '[보도자료] 전국노동조합, 노동환경 실태조사 결과 발표', '조합원 설문조사를 통해 노동환경 실태를 분석한 결과를 발표합니다.', 9),
      post('press', '[성명서] 최저임금 현실화를 촉구하는 노동계 공동성명', '물가 상승을 반영한 최저임금 현실화를 촉구합니다.', 18),
      post('gallery', '2026 정기 조합원 대회', '정기 조합원 대회 현장 사진입니다.', 4),
      post('gallery', '노동법 교육 세미나', '노동법 교육 세미나 현장입니다.', 11),
      post('gallery', '지역 간담회', '지역 조합원 간담회 사진입니다.', 19),
      post('gallery', '연대 집회 현장', '연대 집회 사진입니다.', 27),
      post('library', '표준 단체협약(안) 2026', '단체교섭 시 참고할 수 있는 표준 단체협약(안)입니다.', 6, { attachments: sample }),
      post('library', '조합 규약', '전국노동조합 규약 전문입니다.', 40, { attachments: sample }),
      post('library', '근로기준법 핵심 해설', '임금, 근로시간, 휴가 등 핵심 조항을 쉽게 정리했습니다.', 7, { attachments: sample }),
      post('library', '산업재해보상보험법 신청 가이드', '산재 신청 절차와 필요 서류를 안내합니다.', 22, { attachments: sample }),
      post('library', '신규 조합원 교육 자료', '신규 조합원을 위한 기초 교육 자료입니다.', 10, { attachments: sample }),
      post('member', '○○지회 정기 모임 안내드립니다', '이번 달 지회 모임은 셋째 주 금요일 저녁입니다.', 1, { author: '○○지회', password_hash: hashPassword('1234') }),
      post('free', '안녕하세요, 신규 가입했습니다', '앞으로 잘 부탁드립니다!', 2, { author: '새내기', password_hash: hashPassword('1234') }),
      post('free', '교육 신청 문의드려요', '상반기 교육은 언제부터 신청 가능한가요?', 6, { author: '궁금이', password_hash: hashPassword('1234') }),
    ],
    faqs: [
      { id: randomUUID(), question: '조합 가입 자격이 어떻게 되나요?', answer: '업종과 고용형태에 관계없이 일하는 모든 노동자가 가입할 수 있습니다. 조합가입신청 메뉴에서 신청해 주세요.', sort_order: 1 },
      { id: randomUUID(), question: '조합비는 얼마인가요?', answer: '조합비는 규약에 따라 정해지며, CMS 자동이체로 편리하게 납부할 수 있습니다. 자세한 사항은 사무실로 문의해 주세요.', sort_order: 2 },
      { id: randomUUID(), question: '상담 내용은 비밀이 보장되나요?', answer: '네. 상담 신청 시 "비밀글"로 설정하면 담당자만 내용을 확인하며, 상담 내용은 본인 동의 없이 외부에 공개되지 않습니다.', sort_order: 3 },
      { id: randomUUID(), question: '산재 신청도 도와주나요?', answer: '산재상담/지원 메뉴에서 상담을 신청하시면 신청 절차 안내와 권리구제를 도와드립니다.', sort_order: 4 },
    ],
    events: [
      { id: randomUUID(), title: '정기 운영위원회', start_date: ymd(y, m, 3), end_date: ymd(y, m, 3), color: 'purple', description: '' },
      { id: randomUUID(), title: '조합원 교육', start_date: ymd(y, m, 9), end_date: ymd(y, m, 10), color: 'blue', description: '노동법 기초 교육' },
      { id: randomUUID(), title: '단체교섭', start_date: ymd(y, m, 14), end_date: ymd(y, m, 14), color: 'red', description: '' },
      { id: randomUUID(), title: '지역 간담회', start_date: ymd(y, m, 21), end_date: ymd(y, m, 22), color: 'green', description: '' },
      { id: randomUUID(), title: '연말 조합원 모임', start_date: ymd(y, m, 28), end_date: ymd(y, m, 28), color: 'orange', description: '' },
    ],
    supplies: [
      { id: randomUUID(), name: '우비', stock: 50, sort_order: 1, active: true, created_at: daysAgo(3) },
      { id: randomUUID(), name: '생수 (1박스)', stock: 30, sort_order: 2, active: true, created_at: daysAgo(3) },
      { id: randomUUID(), name: '핫팩 (10개입)', stock: 0, sort_order: 3, active: true, created_at: daysAgo(3) },
    ],
    applications: [
      { id: randomUUID(), type: 'join', name: '김철수', phone: '010-1234-5678', region: '서울 / ○○제조', referrer: '이영희', title: '', content: '', is_secret: false, status: 'pending', created_at: daysAgo(1) },
      { id: randomUUID(), type: 'labor', name: '박민수', phone: '010-2222-3333', region: '경기', referrer: '', title: '퇴직금 관련 문의', content: '퇴직금을 받지 못했습니다. 어떻게 해야 하나요?', is_secret: true, status: 'pending', created_at: daysAgo(2) },
      { id: randomUUID(), type: 'injury', name: '최지은', phone: '010-4444-5555', region: '인천', referrer: '', title: '업무 중 부상 산재 신청', content: '작업 중 다쳐서 산재 신청을 하고 싶습니다.', is_secret: false, status: 'done', created_at: daysAgo(5) },
      { id: randomUUID(), type: 'paid', name: '정우성', phone: '010-7777-8888', region: '○○지회', referrer: '', title: '', content: '정기 대의원대회 참석 (09:00~18:00)', is_secret: true, status: 'pending', created_at: daysAgo(1), position: '대의원', activity_date: ymd(y, m, 3), edu_time: '09:00~18:00 (8시간)' },
    ],
  };
}
