import type { Metadata } from 'next';
import { BoardPostPage } from '@/components/community/BoardPages';
import { dbGet } from '@/lib/db';
import type { Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await dbGet<Post>('posts', (await params).id);
  return { title: p?.title ?? '조합원게시판' };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <BoardPostPage board="member" id={(await params).id} />;
}
