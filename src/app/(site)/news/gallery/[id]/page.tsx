import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List } from 'lucide-react';
import AttachmentList from '@/components/AttachmentList';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Thumb from '@/components/Thumb';
import { dbGet, dbIncrementViews } from '@/lib/db';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await dbGet<Post>('posts', (await params).id);
  return { title: p?.title ?? '조합활동갤러리' };
}

export default async function GalleryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== 'gallery') notFound();
  await dbIncrementViews(post.id, post.views);

  return (
    <PageContainer>
      <PageHeader section="소식마당" title="조합활동갤러리" />
      <article className="mt-6">
        <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">{post.title}</h2>
        <p className="mt-2 border-b border-slate-200 pb-4 text-sm text-slate-500">
          <time>{formatDate(post.created_at)}</time> · 조회 {post.views + 1}
        </p>
        {post.content && <p className="prose-ko py-6">{post.content}</p>}
        {post.images?.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {post.images.map((src) => (
              <li key={src} className="overflow-hidden rounded-xl bg-slate-100">
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label="원본 이미지 보기">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={post.title} loading="lazy" className="w-full object-cover" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 aspect-[16/9] overflow-hidden rounded-xl">
            <Thumb />
          </div>
        )}
        {post.attachments?.length > 0 && (
          <div className="mt-6">
            <AttachmentList items={post.attachments} />
          </div>
        )}
      </article>
      <div className="mt-8 flex justify-center border-t border-slate-200 pt-6">
        <Link href="/news/gallery" className="btn-outline px-8">
          <List className="h-4 w-4" /> 목록
        </Link>
      </div>
    </PageContainer>
  );
}
