import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Paperclip, Pin } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

const PAGE_SIZE = 10;
const BOARDS = ['notice', 'press'] as const;

export async function generateMetadata({ params }: { params: Promise<{ board: string }> }): Promise<Metadata> {
  const { board } = await params;
  return { title: BOARD_LABEL[board as Board] ?? '소식마당' };
}

export default async function NewsListPage({
  params,
  searchParams,
}: {
  params: Promise<{ board: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { board } = await params;
  if (!BOARDS.includes(board as (typeof BOARDS)[number])) notFound();
  const sp = await searchParams;
  const page = toInt(sp.page);
  const q = sp.q?.trim().slice(0, 50);

  const { rows, total } = await dbList<Post>('posts', {
    where: { board },
    search: q ? { col: 'title', q } : undefined,
    order: [['pinned', 'desc'], ['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  const base = `/news/${board}`;
  return (
    <PageContainer>
      <PageHeader section="소식마당" title={BOARD_LABEL[board as Board]} />
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          전체 <b className="text-navy">{total}</b>건
        </p>
        <SearchBar q={q} action={base} />
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 글이 없습니다.</li>}
        {rows.map((p) => (
          <li key={p.id}>
            <Link href={`${base}/${p.id}`} className="flex items-center gap-3 px-2 py-4 hover:bg-navy-50">
              {p.pinned && <Pin className="h-4 w-4 shrink-0 text-navy-500" aria-label="상단 고정" />}
              <span className={`min-w-0 flex-1 truncate ${p.pinned ? 'font-bold' : 'font-medium'} text-slate-900`}>{p.title}</span>
              {p.attachments?.length > 0 && <Paperclip className="h-4 w-4 shrink-0 text-slate-400" aria-label="첨부파일" />}
              <time className="shrink-0 text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath={base} query={{ q }} />
    </PageContainer>
  );
}
