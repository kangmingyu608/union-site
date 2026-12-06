export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function humanSize(bytes?: number): string {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

/** 첨부파일 다운로드 링크 (Supabase Storage / 로컬 Mock 라우트 모두 ?download= 지원) */
export function downloadHref(url: string, name: string): string {
  if (!url.startsWith('http') && !url.startsWith('/api/files/')) return url; // 정적 파일
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}download=${encodeURIComponent(name)}`;
}

export function toInt(value: string | undefined, fallback = 1): number {
  const n = parseInt(value ?? '', 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/** 외부 링크 안전성 검사: http(s) 와 사이트 내부 경로만 허용 */
export function safeHref(value: string): string {
  const v = value.trim();
  if (v.startsWith('/') && !v.startsWith('//')) return v;
  if (/^https?:\/\//i.test(v)) return v;
  return '';
}
