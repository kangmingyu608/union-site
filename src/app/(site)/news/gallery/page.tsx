import type { Metadata } from 'next';
import Link from 'next/link';
import { Images } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import Thumb from '@/components/Thumb';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

export const metadata: Metadata = { title: '조합활동갤러리' };
const PAGE_SIZE = 12;

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = toInt((await searchParams).page);
  const { rows, total } = await dbList<Post>('posts', {
    where: { board: 'gallery' },
    order: [['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  return (
    <PageContainer>
      <PageHeader section="소식마당" title="조합활동갤러리" desc="조합의 다양한 활동 사진을 만나보세요." />
      {rows.length === 0 && <p className="py-20 text-center text-slate-400">등록된 사진이 없습니다.</p>}
      <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {rows.map((p) => (
          <li key={p.id}>
            <Link href={`/news/gallery/${p.id}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-black/5">
                <Thumb src={p.images?.[0]} alt={p.title} className="transition duration-300 group-hover:scale-105" />
                {p.images?.length > 1 && (
                  <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
                    <Images className="h-3 w-3" /> {p.images.length}
                  </span>
                )}
              </div>
              <p className="mt-2 truncate font-semibold text-slate-900 group-hover:text-navy-500">{p.title}</p>
              <time className="text-xs text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath="/news/gallery" />
    </PageContainer>
  );
}
