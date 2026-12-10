/** 정책 안내 페이지(개인정보처리방침·이용약관 등) 공통 조각 */
export function PolicySection({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-slate-200 py-6 first:border-t-0">
      <h2 className="mb-3 text-lg font-bold text-navy">
        제{n}조 {title}
      </h2>
      <div className="space-y-2 text-[15px] leading-7 text-slate-700">{children}</div>
    </section>
  );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

export function EffectiveDate({ date }: { date: string }) {
  return <p className="mt-8 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600">시행일: {date.replaceAll('-', '. ')}.</p>;
}
