import type { IntroAlign, IntroBlockType, IntroColor, IntroIcon, IntroSize, IntroStyle } from './types';

/** 관리자 화면 선택지 + 사이트 표시용 클래스 (한 곳에서 관리) */
export const INTRO_STYLES: { value: IntroStyle; label: string }[] = [
  { value: 'card', label: '흰 상자 (제목 + 밑줄)' },
  { value: 'tint', label: '연한 파란 상자' },
  { value: 'heading', label: '큰 제목만 (파란 밑줄)' },
];

export const INTRO_ICONS: { value: IntroIcon; label: string }[] = [
  { value: 'none', label: '없음' },
  { value: 'book', label: '책' },
  { value: 'calendar', label: '달력' },
  { value: 'bulb', label: '전구' },
  { value: 'flag', label: '깃발' },
  { value: 'users', label: '사람들' },
  { value: 'award', label: '메달' },
];

export const BLOCK_TYPES: { value: IntroBlockType; label: string }[] = [
  { value: 'text', label: '문단' },
  { value: 'title', label: '■ 소제목' },
  { value: 'date', label: '연혁 날짜' },
  { value: 'year', label: '연도 상자 시작' },
];

export const SIZES: { value: IntroSize; label: string; cls: string }[] = [
  { value: 'xl', label: '아주 크게', cls: 'text-xl md:text-2xl leading-snug' },
  { value: 'lg', label: '크게', cls: 'text-lg md:text-xl leading-snug' },
  { value: 'md', label: '보통', cls: 'text-base leading-relaxed' },
  { value: 'sm', label: '작게', cls: 'text-sm leading-relaxed' },
];

export const COLORS: { value: IntroColor; label: string; cls: string; hex: string }[] = [
  { value: 'default', label: '기본(진회색)', cls: 'text-slate-600', hex: '#475569' },
  { value: 'black', label: '검정', cls: 'text-slate-900', hex: '#0F172A' },
  { value: 'gray', label: '연회색', cls: 'text-slate-400', hex: '#94A3B8' },
  { value: 'navy', label: '남색', cls: 'text-[#1E3A8A]', hex: '#1E3A8A' },
  { value: 'blue', label: '파랑', cls: 'text-[#1D5BB5]', hex: '#1D5BB5' },
  { value: 'pink', label: '분홍', cls: 'text-[#E4007F]', hex: '#E4007F' },
  { value: 'red', label: '빨강', cls: 'text-red-600', hex: '#DC2626' },
];

export const ALIGNS: { value: IntroAlign; label: string; cls: string }[] = [
  { value: 'left', label: '왼쪽', cls: 'text-left' },
  { value: 'center', label: '가운데', cls: 'text-center' },
  { value: 'right', label: '오른쪽', cls: 'text-right' },
];

const pick = <T extends { value: string }>(list: T[], v: unknown, fallback: T): T => list.find((x) => x.value === v) ?? fallback;
export const sizeCls = (v: unknown) => pick(SIZES, v, SIZES[2]).cls;
export const colorCls = (v: unknown) => pick(COLORS, v, COLORS[0]).cls;
export const alignCls = (v: unknown) => pick(ALIGNS, v, ALIGNS[0]).cls;
export const isOneOf = <T extends { value: string }>(list: T[], v: unknown): v is T['value'] => list.some((x) => x.value === v);
