import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export default function PageHeader({
  section,
  title,
  desc,
}: {
  section: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="border-b border-slate-200 pb-5">
      <nav aria-label="현재 위치" className="mb-2 flex items-center gap-1 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy" aria-label="홈">
          <Home className="h-3.5 w-3.5" />
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span>{section}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="font-semibold text-slate-700">{title}</span>
      </nav>
      <h1 className="text-2xl font-extrabold text-navy md:text-3xl">{title}</h1>
      {desc && <p className="mt-2 text-sm text-slate-600 md:text-base">{desc}</p>}
    </div>
  );
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 lg:px-10 lg:py-12">{children}</div>;
}
