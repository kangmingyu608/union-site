import type { EventColor } from './types';

export const EVENT_COLORS: Record<EventColor, { chip: string; dot: string; label: string }> = {
  navy: { chip: 'bg-navy text-white', dot: 'bg-navy', label: '네이비' },
  blue: { chip: 'bg-sky-100 text-sky-800', dot: 'bg-sky-500', label: '파랑' },
  red: { chip: 'bg-red-100 text-red-700', dot: 'bg-red-500', label: '빨강' },
  green: { chip: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500', label: '초록' },
  purple: { chip: 'bg-violet-100 text-violet-800', dot: 'bg-violet-500', label: '보라' },
  orange: { chip: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500', label: '주황' },
};
