import { Award, BookOpen, CalendarDays, Flag, Lightbulb, Users } from 'lucide-react';
import { alignCls, colorCls, sizeCls } from '@/lib/intro';
import type { IntroBlock, IntroIcon, IntroSection } from '@/lib/types';
import { cn } from '@/lib/utils';

const ICONS: Record<Exclude<IntroIcon, 'none'>, typeof BookOpen> = {
  book: BookOpen,
  calendar: CalendarDays,
  bulb: Lightbulb,
  flag: Flag,
  users: Users,
  award: Award,
};

function Icon({ name, className }: { name: IntroIcon; className?: string }) {
  if (name === 'none' || !ICONS[name]) return null;
  const C = ICONS[name];
  return <C className={cn('shrink-0 text-[#E4007F]', className)} aria-hidden />;
}

function Block({ b }: { b: IntroBlock }) {
  const base = cn('whitespace-pre-line break-keep', sizeCls(b.size), colorCls(b.color), alignCls(b.align), b.bold && 'font-bold');
  if (b.type === 'title') return <h3 className={cn(base, 'mt-6 first:mt-0')}>■ {b.text}</h3>;
  if (b.type === 'date') return <p className={cn(base, 'mt-6 first:mt-0')}>{b.text}</p>;
  return <p className={cn(base, 'mt-3 first:mt-0')}>{b.text}</p>;
}

/** 줄 목록을 그리되, '연도 상자 시작' 줄을 만나면 다음 연도 줄 전까지를 왼쪽 띠 상자로 묶음 */
function Blocks({ blocks }: { blocks: IntroBlock[] }) {
  const groups: { year?: IntroBlock; items: IntroBlock[] }[] = [{ items: [] }];
  for (const b of blocks) {
    if (b.type === 'year') groups.push({ year: b, items: [] });
    else groups[groups.length - 1].items.push(b);
  }
  return (
    <>
      {groups.map((g, i) =>
        g.year ? (
          <div key={i} className="mt-6 rounded-xl border border-slate-100 border-l-[6px] border-l-[#1E3A8A] bg-slate-50/70 p-5 first:mt-0 md:p-7">
            <span
              className={cn(
                'inline-block rounded-md bg-slate-200/70 px-4 py-1.5',
                sizeCls(g.year.size),
                colorCls(g.year.color === 'default' ? 'navy' : g.year.color),
                g.year.bold && 'font-bold',
              )}
            >
              {g.year.text}
            </span>
            <div className="mt-5">
              {g.items.map((b, k) => (
                <Block key={k} b={b} />
              ))}
            </div>
          </div>
        ) : (
          g.items.length > 0 && (
            <div key={i} className="first:mt-0">
              {g.items.map((b, k) => (
                <Block key={k} b={b} />
              ))}
            </div>
          )
        ),
      )}
    </>
  );
}

export default function IntroSections({ sections }: { sections: IntroSection[] }) {
  return (
    <div className="space-y-8">
      {sections.map((s) => {
        if (s.style === 'heading') {
          return (
            <section key={s.id}>
              {s.title && (
                <h2 className="flex items-center gap-3 border-b-[3px] border-[#1D5BB5] pb-4 text-2xl font-extrabold text-[#1D5BB5] md:text-3xl">
                  <Icon name={s.icon} className="h-7 w-7" />
                  <span className="break-keep">{s.title}</span>
                </h2>
              )}
              {s.blocks.length > 0 && (
                <div className="mt-6">
                  <Blocks blocks={s.blocks} />
                </div>
              )}
            </section>
          );
        }
        const tint = s.style === 'tint';
        return (
          <section
            key={s.id}
            className={cn('rounded-2xl border p-5 md:p-8', tint ? 'border-slate-200 bg-[#EEF2F8]' : 'border-slate-200 bg-white')}
          >
            {s.title && (
              <h2
                className={cn(
                  'mb-6 flex items-center gap-3 pb-4 text-xl font-extrabold text-[#1D5BB5] md:text-2xl',
                  !tint && 'border-b-2 border-slate-100',
                )}
              >
                <Icon name={s.icon} className="h-6 w-6" />
                <span className="break-keep">{s.title}</span>
              </h2>
            )}
            <div className={cn(tint && 'md:px-4')}>
              <Blocks blocks={s.blocks} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
