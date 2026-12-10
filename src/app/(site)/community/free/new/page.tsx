import type { Metadata } from 'next';
import { BoardNewPage } from '@/components/community/BoardPages';

export const metadata: Metadata = { title: '자유게시판 글쓰기' };

export default function Page() {
  return <BoardNewPage board="free" />;
}
