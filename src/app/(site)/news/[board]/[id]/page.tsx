import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List } from 'lucide-react';
import AttachmentList from '@/components/AttachmentList';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbGet, dbIncrementViews } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ board: string; id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = await dbGet<Post>('posts', id);
  return { title: p?.title ?? '게시글' };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ board: string; id: string }> }) {
  const { board, id } = await params;
  if (board !== 'notice' && board !== 'press') notFound();
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== board) notFound();
  await dbIncrementViews(post.id, post.views);

  return (
    <PageContainer>
      <PageHeader section="소식마당" title={BOARD_LABEL[board as Board]} />
      <article className="mt-6">
        <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">{post.title}</h2>
        <p className="mt-2 flex gap-3 border-b border-slate-200 pb-4 text-sm text-slate-500">
          <span>{post.author}</span>
          <time>{formatDate(post.created_at)}</time>
          <span>조회 {post.views + 1}</span>
        </p>
        <div className="prose-ko min-h-40 py-8">{post.content}</div>
        {post.images?.length > 0 && (
          <div className="mb-8 space-y-3">
            {post.images.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="max-w-full rounded-lg" loading="lazy" />
            ))}
          </div>
        )}
        {post.attachments?.length > 0 && (
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="mb-2 text-sm font-bold text-slate-700">첨부파일</p>
            <AttachmentList items={post.attachments} />
          </div>
        )}
      </article>
      <div className="mt-8 flex justify-center border-t border-slate-200 pt-6">
        <Link href={`/news/${board}`} className="btn-outline px-8">
          <List className="h-4 w-4" /> 목록
        </Link>
      </div>
    </PageContainer>
  );
}
