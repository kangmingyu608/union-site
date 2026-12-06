import type { Metadata } from 'next';
import { ChevronDown } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbList } from '@/lib/db';
import type { Faq } from '@/lib/types';

export const metadata: Metadata = { title: '자주하는질문' };

export default async function FaqPage() {
  const { rows } = await dbList<Faq>('faqs', { order: [['sort_order', 'asc'], ['created_at', 'asc']] });
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="자주하는질문(FAQ)" desc="자주 문의하시는 내용을 모았습니다. 원하는 답을 찾지 못하셨다면 고충상담을 이용해 주세요." />
      <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {rows.length === 0 && <p className="py-12 text-center text-slate-400">등록된 질문이 없습니다.</p>}
        {rows.map((f) => (
          <details key={f.id} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 py-4 pr-1 [&::-webkit-details-marker]:hidden">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">Q</span>
              <span className="flex-1 font-semibold text-slate-900">{f.question}</span>
              <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="mb-4 flex gap-3 rounded-xl bg-slate-50 p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-500 text-sm font-bold text-white">A</span>
              <p className="prose-ko !leading-7">{f.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </PageContainer>
  );
}
