import type { Metadata } from 'next';
import Link from 'next/link';
import { PenLine } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

export const metadata: Metadata = { title: '자유게시판' };
const PAGE_SIZE = 15;

export default async function FreeBoardPage({ searchParams }: { searchParams: Promise<{ page?: string; q?: string }> }) {
  const sp = await searchParams;
  const page = toInt(sp.page);
  const q = sp.q?.trim().slice(0, 50);
  const offset = (page - 1) * PAGE_SIZE;

  const { rows, total } = await dbList<Post>('posts', {
    where: { board: 'free' },
    search: q ? { col: 'title', q } : undefined,
    order: [['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset,
  });

  return (
    <PageContainer>
      <PageHeader section="참여마당" title="자유게시판" desc="조합원과 방문자 누구나 자유롭게 의견을 나눌 수 있습니다. 로그인 없이 닉네임과 비밀번호만으로 글을 쓰고 수정·삭제할 수 있습니다." />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <SearchBar q={q} action="/community/free" />
        <Link href="/community/free/new" className="btn-primary">
          <PenLine className="h-4 w-4" /> 글쓰기
        </Link>
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 글이 없습니다.</li>}
        {rows.map((p, i) => (
          <li key={p.id}>
            <Link href={`/community/free/${p.id}`} className="flex items-center gap-3 px-2 py-3.5 hover:bg-navy-50">
              <span className="hidden w-10 shrink-0 text-center text-sm text-slate-400 sm:block">{total - offset - i}</span>
              <span className="min-w-0 flex-1 truncate font-medium text-slate-900">{p.title}</span>
              <span className="hidden w-24 shrink-0 truncate text-sm text-slate-600 sm:block">{p.author}</span>
              <time className="shrink-0 text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath="/community/free" query={{ q }} />
    </PageContainer>
  );
}
