// 모든 날짜 처리는 한국 표준시(KST, UTC+9) 기준으로 합니다.
const KST_OFFSET = 9 * 60 * 60 * 1000;

export function kstNow(): Date {
  return new Date(Date.now() + KST_OFFSET);
}

/** 'YYYY-MM-DD' (KST) */
export function todayKst(): string {
  return kstNow().toISOString().slice(0, 10);
}

export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function ymd(y: number, m: number, d: number): string {
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** ISO 타임스탬프 → 'YYYY.MM.DD' (KST) */
export function formatDate(iso: string): string {
  const d = new Date(new Date(iso).getTime() + KST_OFFSET);
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(new Date(iso).getTime() + KST_OFFSET);
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())} ${pad(
    d.getUTCHours(),
  )}:${pad(d.getUTCMinutes())}`;
}

/** 'YYYY-MM' 파싱. 잘못된 값이면 이번 달 */
export function parseYearMonth(value?: string): { year: number; month: number } {
  const m = /^(\d{4})-(\d{1,2})$/.exec(value ?? '');
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    if (year >= 2000 && year <= 2100 && month >= 1 && month <= 12) return { year, month };
  }
  const n = kstNow();
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1 };
}

export function shiftMonth(year: number, month: number, delta: number) {
  const idx = year * 12 + (month - 1) + delta;
  return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
}

export function monthKey(year: number, month: number): string {
  return `${year}-${pad(month)}`;
}

export function monthRange(year: number, month: number): { from: string; to: string } {
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return { from: ymd(year, month, 1), to: ymd(year, month, last) };
}

/** 달력 격자: 주 단위 배열, 빈 칸은 null (일요일 시작) */
export function monthMatrix(year: number, month: number): (string | null)[][] {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(ymd(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (string | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
