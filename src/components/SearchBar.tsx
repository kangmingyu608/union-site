import { Search } from 'lucide-react';

/** GET 방식 검색 폼 (서버 컴포넌트, 자바스크립트 불필요) */
export default function SearchBar({ q, action }: { q?: string; action: string }) {
  return (
    <form action={action} method="get" role="search" className="flex gap-2">
      <input
        type="search"
        name="q"
        defaultValue={q}
        placeholder="제목 검색"
        aria-label="제목 검색"
        className="input !w-44 !py-2 sm:!w-60"
      />
      <button type="submit" className="btn-primary !px-3.5" aria-label="검색">
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
