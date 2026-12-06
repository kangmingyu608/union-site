import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Pagination({
  page,
  total,
  pageSize,
  basePath,
  query = {},
}: {
  page: number;
  total: number;
  pageSize: number;
  basePath: string;
  query?: Record<string, string | undefined>;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;

  const href = (p: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) if (v) sp.set(k, v);
    if (p > 1) sp.set('page', String(p));
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const nums = Array.from({ length: Math.min(5, pages) }, (_, i) => start + i);

  const item = 'inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-sm';
  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="페이지 이동">
      {page > 1 && (
        <Link href={href(page - 1)} className={cn(item, 'border-slate-200 hover:bg-slate-50')} aria-label="이전">
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
      {nums.map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? 'page' : undefined}
          className={cn(item, n === page ? 'border-navy bg-navy font-bold text-white' : 'border-slate-200 hover:bg-slate-50')}
        >
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className={cn(item, 'border-slate-200 hover:bg-slate-50')} aria-label="다음">
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  );
}
