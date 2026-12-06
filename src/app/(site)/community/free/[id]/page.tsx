import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List, Pencil } from 'lucide-react';
import DeleteForm from '@/components/DeleteForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbGet, dbIncrementViews } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import type { Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await dbGet<Post>('posts', (await params).id);
  return { title: p?.title ?? '자유게시판' };
}

export default async function FreePostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== 'free') notFound();
  await dbIncrementViews(post.id, post.views);

  return (
    <PageContainer>
      <PageHeader section="참여마당" title="자유게시판" />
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
        <Link href="/community/free" className="btn-outline">
          <List className="h-4 w-4" /> 목록
        </Link>
        <div className="flex flex-wrap items-start gap-2">
          <Link href={`/community/free/${post.id}/edit`} className="btn-outline">
            <Pencil className="h-4 w-4" /> 수정
          </Link>
          <DeleteForm id={post.id} />
        </div>
      </div>
    </PageContainer>
  );
}
