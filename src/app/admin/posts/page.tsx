import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { Images, Paperclip, Pencil, Pin, Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Flash, adminPage } from '@/components/admin/ui';
import Pagination from '@/components/Pagination';
import Thumb from '@/components/Thumb';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import { cn, toInt } from '@/lib/utils';
import { deletePost } from '../actions';

export const metadata = { title: '게시글·자료 관리' };

const TABS: Board[] = ['notice', 'press', 'gallery', 'library', 'member', 'free'];
// 조합원게시판·자유게시판은 방문자가 쓰는 게시판이라 관리자는 삭제만 가능
const VISITOR_BOARDS: Board[] = ['member', 'free'];
const PAGE_SIZE = 20;

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ board?: string; page?: string; saved?: string; error?: string }>;
}) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const board = (TABS.includes(sp.board as Board) ? sp.board : 'notice') as Board;
  const page = toInt(sp.page);
  const { rows, total } = await dbList<Post>('posts', {
    where: { board },
    order: [['pinned', 'desc'], ['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });
  const back = `/admin/posts?board=${board}${page > 1 ? `&page=${page}` : ''}`;

  return (
    <div className={adminPage}>
      <AdminTitle title="게시글·자료 관리" desc="공지사항, 보도자료/성명서, 활동갤러리, 자료실(첨부파일)을 등록·수정·삭제합니다.">
        {!VISITOR_BOARDS.includes(board) && (
          <Link href={`/admin/posts/edit?board=${board}`} className="btn-primary">
            <Plus className="h-4 w-4" /> 새 글 등록
          </Link>
        )}
      </AdminTitle>
      <Flash saved={sp.saved} error={sp.error} />

      <div className="mb-4 flex gap-1 overflow-x-auto border-b border-slate-200">
        {TABS.map((t) => (
          <Link
            key={t}
            href={`/admin/posts?board=${t}`}
            className={cn(
              'shrink-0 border-b-2 px-4 py-2.5 text-sm',
              t === board ? 'border-navy font-bold text-navy' : 'border-transparent text-slate-500 hover:text-slate-800',
            )}
          >
            {BOARD_LABEL[t]}
          </Link>
        ))}
      </div>
      {VISITOR_BOARDS.includes(board) && <p className="mb-3 text-sm text-slate-500">{BOARD_LABEL[board]}은 방문자가 쓰는 게시판이라 부적절한 글 삭제만 가능합니다.</p>}

      <div className="card divide-y divide-slate-100">
        {rows.length === 0 && <p className="py-14 text-center text-slate-400">등록된 글이 없습니다.</p>}
        {rows.map((p) => (
          <div key={p.id} className="flex items-center gap-3 px-4 py-3">
            {board === 'gallery' && (
              <span className="h-12 w-16 shrink-0 overflow-hidden rounded-md">
                <Thumb src={p.images?.[0]} />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 truncate font-medium text-slate-900">
                {p.pinned && <Pin className="h-3.5 w-3.5 shrink-0 text-navy-500" />}
                <span className="truncate">{p.title}</span>
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-400">
                <span>{p.author}</span>
                <time>{formatDate(p.created_at)}</time>
                <span>조회 {p.views}</span>
                {p.images?.length > 0 && (
                  <span className="flex items-center gap-1">
                    <Images className="h-3 w-3" /> {p.images.length}
                  </span>
                )}
                {p.attachments?.length > 0 && (
                  <span className="flex items-center gap-1">
                    <Paperclip className="h-3 w-3" /> {p.attachments.length}
                  </span>
                )}
              </p>
            </div>
            {!VISITOR_BOARDS.includes(board) && (
              <Link href={`/admin/posts/edit?board=${board}&id=${p.id}`} className="btn-outline !px-2.5" aria-label="수정">
                <Pencil className="h-4 w-4" />
              </Link>
            )}
            <form action={deletePost}>
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="back" value={back} />
              <ConfirmButton message={`"${p.title}" 글을 삭제할까요? 첨부파일도 함께 삭제됩니다.`} className="btn-danger !px-2.5">
                <Trash2 className="h-4 w-4" />
              </ConfirmButton>
            </form>
          </div>
        ))}
      </div>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath="/admin/posts" query={{ board }} />
    </div>
  );
}
