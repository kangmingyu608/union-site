import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FreePostForm from '@/components/FreePostForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbGet } from '@/lib/db';
import type { Post } from '@/lib/types';

export const metadata: Metadata = { title: '글 수정' };

export default async function EditFreePostPage({ params }: { params: Promise<{ id: string }> }) {
  const post = await dbGet<Post>('posts', (await params).id);
  if (!post || post.board !== 'free') notFound();
  // password_hash 는 클라이언트 컴포넌트로 넘기지 않고 필요한 필드만 전달
  const safe = { id: post.id, author: post.author, title: post.title, content: post.content };
  return (
    <PageContainer>
      <PageHeader section="참여마당" title="글 수정" desc="글 작성 시 입력한 비밀번호가 일치해야 수정됩니다." />
      <div className="mt-8">
        <FreePostForm mode="edit" post={safe} />
      </div>
    </PageContainer>
  );
}
