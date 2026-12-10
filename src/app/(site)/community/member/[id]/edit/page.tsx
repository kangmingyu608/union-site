import type { Metadata } from 'next';
import { BoardEditPage } from '@/components/community/BoardPages';

export const metadata: Metadata = { title: '글 수정' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <BoardEditPage board="member" id={(await params).id} />;
}
