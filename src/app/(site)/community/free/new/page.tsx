import type { Metadata } from 'next';
import FreePostForm from '@/components/FreePostForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';

export const metadata: Metadata = { title: '자유게시판 글쓰기' };

export default function NewFreePostPage() {
  return (
    <PageContainer>
      <PageHeader section="참여마당" title="글쓰기" />
      <div className="mt-8">
        <FreePostForm mode="create" />
      </div>
    </PageContainer>
  );
}
