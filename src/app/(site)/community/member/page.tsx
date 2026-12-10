import type { Metadata } from 'next';
import { BoardListPage } from '@/components/community/BoardPages';

export const metadata: Metadata = { title: '조합원게시판' };

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string; q?: string }> }) {
  return <BoardListPage board="member" searchParams={await searchParams} />;
}
