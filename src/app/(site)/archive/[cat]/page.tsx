import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AttachmentList from '@/components/AttachmentList';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

const PAGE_SIZE = 10;
const CATS = ['agreement', 'law', 'education'];

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  return { title: BOARD_LABEL[(await params).cat as Board] ?? '자료실' };
}

export default async function ArchivePage({
  params,
  searchParams,
}: {
  params: Promise<{ cat: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { cat } = await params;
  if (!CATS.includes(cat)) notFound();
  const sp = await searchParams;
  const page = toInt(sp.page);
  const q = sp.q?.trim().slice(0, 50);

  const { rows, total } = await dbList<Post>('posts', {
    where: { board: cat },
    search: q ? { col: 'title', q } : undefined,
    order: [['pinned', 'desc'], ['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  return (
    <PageContainer>
      <PageHeader section="자료실" title={BOARD_LABEL[cat as Board]} />
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          전체 <b className="text-navy">{total}</b>건
        </p>
        <SearchBar q={q} action={`/archive/${cat}`} />
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 자료가 없습니다.</li>}
        {rows.map((p) => (
          <li key={p.id} className="px-2 py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 md:text-lg">{p.title}</h2>
              <time className="text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </div>
            {p.content && <p className="mt-1.5 line-clamp-3 whitespace-pre-line text-sm leading-6 text-slate-600">{p.content}</p>}
            <div className="mt-3">
              <AttachmentList items={p.attachments} />
            </div>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath={`/archive/${cat}`} query={{ q }} />
    </PageContainer>
  );
}
