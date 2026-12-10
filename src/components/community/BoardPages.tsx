import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List, PenLine, Pencil } from 'lucide-react';
import DeleteForm from '@/components/DeleteForm';
import FreePostForm from '@/components/FreePostForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { COMMUNITY_BOARDS, SECTION_LABEL, type CommunityBoard } from '@/lib/community';
import { dbGet, dbIncrementViews, dbList } from '@/lib/db';
import { formatDate, formatDateTime } from '@/lib/date';
import type { Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

const PAGE_SIZE = 15;

/** 게시판 목록 */
export async function BoardListPage({ board, searchParams }: { board: CommunityBoard; searchParams: { page?: string; q?: string } }) {
  const cfg = COMMUNITY_BOARDS[board];
  const base = `/community/${board}`;
  const page = toInt(searchParams.page);
  const q = searchParams.q?.trim().slice(0, 50);
  const offset = (page - 1) * PAGE_SIZE;

  const { rows, total } = await dbList<Post>('posts', {
    where: { board },
    search: q ? { col: 'title', q } : undefined,
    order: [['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset,
  });

  return (
    <PageContainer>
      <PageHeader section={SECTION_LABEL} title={cfg.label} desc={cfg.desc} />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <SearchBar q={q} action={base} />
        <Link href={`${base}/new`} className="btn-primary">
          <PenLine className="h-4 w-4" /> 글쓰기
        </Link>
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 글이 없습니다.</li>}
        {rows.map((p, i) => (
          <li key={p.id}>
            <Link href={`${base}/${p.id}`} className="flex items-center gap-3 px-2 py-3.5 hover:bg-navy-50">
              <span className="hidden w-10 shrink-0 text-center text-sm text-slate-400 sm:block">{total - offset - i}</span>
              <span className="min-w-0 flex-1 truncate font-medium text-slate-900">{p.title}</span>
              <span className="hidden w-24 shrink-0 truncate text-sm text-slate-600 sm:block">{p.author}</span>
              <time className="shrink-0 text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath={base} query={{ q }} />
    </PageContainer>
  );
}

/** 글쓰기 */
export function BoardNewPage({ board }: { board: CommunityBoard }) {
  return (
    <PageContainer>
      <PageHeader section={SECTION_LABEL} title={`${COMMUNITY_BOARDS[board].label} 글쓰기`} />
      <div className="mt-8">
        <FreePostForm mode="create" board={board} />
      </div>
    </PageContainer>
  );
}

/** 글 보기 */
export async function BoardPostPage({ board, id }: { board: CommunityBoard; id: string }) {
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== board) notFound();
  await dbIncrementViews(post.id, post.views);
  const base = `/community/${board}`;

  return (
    <PageContainer>
      <PageHeader section={SECTION_LABEL} title={COMMUNITY_BOARDS[board].label} />
      <article className="mt-6">
        <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">{post.title}</h2>
        <p className="mt-2 flex flex-wrap gap-x-3 border-b border-slate-200 pb-4 text-sm text-slate-500">
          <span className="font-medium text-slate-700">{post.author}</span>
          <time>{formatDateTime(post.created_at)}</time>
          <span>조회 {post.views + 1}</span>
        </p>
        <div className="prose-ko min-h-40 py-8">{post.content}</div>
      </article>
      <div className="flex flex-wrap items-start justify-between gap-3 border-t border-slate-200 pt-6">
        <Link href={base} className="btn-outline">
          <List className="h-4 w-4" /> 목록
        </Link>
        <div className="flex flex-wrap items-start gap-2">
          <Link href={`${base}/${post.id}/edit`} className="btn-outline">
            <Pencil className="h-4 w-4" /> 수정
          </Link>
          <DeleteForm id={post.id} />
        </div>
      </div>
    </PageContainer>
  );
}

/** 글 수정 */
export async function BoardEditPage({ board, id }: { board: CommunityBoard; id: string }) {
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== board) notFound();
  // password_hash 는 클라이언트 컴포넌트로 넘기지 않고 필요한 필드만 전달
  const safe = { id: post.id, author: post.author, title: post.title, content: post.content };
  return (
    <PageContainer>
      <PageHeader section={SECTION_LABEL} title="글 수정" desc="글 작성 시 입력한 비밀번호가 일치해야 수정됩니다." />
      <div className="mt-8">
        <FreePostForm mode="edit" board={board} post={safe} />
      </div>
    </PageContainer>
  );
}
