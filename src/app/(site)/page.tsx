import Link from 'next/link';
import { Calendar, ChevronRight, FileText, Image as ImageIcon, Megaphone, Phone, UserCheck } from 'lucide-react';
import HeroSlider, { type HeroSlide } from '@/components/HeroSlider';
import MonthCalendar from '@/components/MonthCalendar';
import Thumb from '@/components/Thumb';
import { dbList, getSettings } from '@/lib/db';
import { formatDate, monthRange, parseYearMonth } from '@/lib/date';
import type { Banner, EventItem, Post, QuickIcon } from '@/lib/types';

const ICONS: Record<QuickIcon, React.ComponentType<{ className?: string }>> = {
  phone: Phone,
  user: UserCheck,
  file: FileText,
  calendar: Calendar,
  megaphone: Megaphone,
  image: ImageIcon,
};

function Widget({ title, href, more = '더보기', children }: { title: string; href: string; more?: string; children: React.ReactNode }) {
  return (
    <section className="card flex flex-col p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-slate-900">{title}</h2>
        <Link href={href} className="flex items-center text-xs text-slate-500 hover:text-navy">
          {more} <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      {children}
    </section>
  );
}

export default async function HomePage() {
  const { year, month } = parseYearMonth();
  const { from, to } = monthRange(year, month);

  const [s, banners, notices, press, gallery, events] = await Promise.all([
    getSettings(),
    dbList<Banner>('banners', { where: { active: true }, order: [['sort_order', 'asc']] }),
    dbList<Post>('posts', { where: { board: 'notice' }, order: [['pinned', 'desc'], ['created_at', 'desc']], limit: 6 }),
    dbList<Post>('posts', { where: { board: 'press' }, order: [['created_at', 'desc']], limit: 3 }),
    dbList<Post>('posts', { where: { board: 'gallery' }, order: [['created_at', 'desc']], limit: 4 }),
    dbList<EventItem>('events', { overlap: { from, to }, order: [['start_date', 'asc']] }),
  ]);

  const slides: HeroSlide[] = banners.rows.length
    ? banners.rows.map((b) => ({ id: b.id, image_url: b.image_url, title: b.title, subtitle: b.subtitle }))
    : [{ id: 'default', image_url: null, title: `${s.unionName}\n든든한 동반자`, subtitle: '우리는 하나가 되어 더 나은 내일을 만듭니다' }];

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pb-8 pt-6 md:px-8 lg:px-10 lg:pt-10">
        <HeroSlider slides={slides} />

        {/* 퀵메뉴 카드 */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {s.quickMenus.map((q) => {
            const Icon = ICONS[q.icon] ?? FileText;
            return (
              <Link
                key={q.label + q.href}
                href={q.href}
                className="card group flex items-center gap-4 px-6 py-5 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-500 transition group-hover:bg-navy group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="text-xl font-extrabold text-slate-900">{q.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 하단 4단 요약 위젯 */}
      <div className="bg-slate-50">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 py-8 md:grid-cols-2 md:px-8 xl:grid-cols-4 lg:px-10">
          <Widget title="공지사항" href="/news/notice" more="최근">
            <ul className="divide-y divide-slate-100 text-sm">
              {notices.rows.length === 0 && <li className="py-6 text-center text-slate-400">등록된 글이 없습니다.</li>}
              {notices.rows.map((p) => (
                <li key={p.id}>
                  <Link href={`/news/notice/${p.id}`} className="flex items-center justify-between gap-3 py-2 hover:text-navy-500">
                    <span className="truncate">{p.title}</span>
                    <time className="shrink-0 text-xs text-slate-400">{formatDate(p.created_at).slice(2)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </Widget>

          <Widget title="보도자료/성명서" href="/news/press" more="전체">
            <ul className="divide-y divide-slate-100 text-sm">
              {press.rows.length === 0 && <li className="py-6 text-center text-slate-400">등록된 글이 없습니다.</li>}
              {press.rows.map((p) => (
                <li key={p.id}>
                  <Link href={`/news/press/${p.id}`} className="block py-2.5 hover:text-navy-500">
                    <span className="line-clamp-2 font-medium leading-snug">{p.title}</span>
                    <time className="mt-1 block text-xs text-slate-400">{formatDate(p.created_at)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </Widget>

          <Widget title="활동 갤러리" href="/news/gallery" more="더보기">
            {gallery.rows.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">등록된 사진이 없습니다.</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {gallery.rows.map((p) => (
                  <Link
                    key={p.id}
                    href={`/news/gallery/${p.id}`}
                    title={p.title}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 ring-1 ring-black/5 transition hover:opacity-90"
                  >
                    <Thumb src={p.images?.[0]} alt={p.title} />
                  </Link>
                ))}
              </div>
            )}
          </Widget>

          <Widget title={`${month}월 조합 일정`} href={`/news/calendar`} more="전체">
            <MonthCalendar year={year} month={month} events={events.rows} compact />
            <ul className="mt-2 space-y-1 border-t border-slate-100 pt-2 text-xs text-slate-600">
              {events.rows.slice(0, 3).map((e) => (
                <li key={e.id} className="truncate">
                  <b className="mr-1.5 text-navy">{Number(e.start_date.slice(8))}일</b>
                  {e.title}
                </li>
              ))}
              {events.rows.length === 0 && <li className="text-slate-400">이번 달 일정이 없습니다.</li>}
            </ul>
          </Widget>
        </div>
      </div>
    </>
  );
}
