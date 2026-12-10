import type { Metadata } from 'next';
import { BoardListPage } from '@/components/community/BoardPages';

export const metadata: Metadata = { title: '자유게시판' };

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string; q?: string }> }) {
  return <BoardListPage board="free" searchParams={await searchParams} />;
}
