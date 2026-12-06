'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HeroSlide {
  id: string;
  image_url: string | null;
  title: string;
  subtitle: string;
}

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count, paused]);

  const go = (n: number) => setIdx((n + count) % count);

  return (
    <section
      className="relative overflow-hidden rounded-3xl bg-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="메인 배너"
    >
      {/* 모든 슬라이드를 같은 칸에 겹쳐 두고 투명도만 바꿔서 높이가 흔들리지 않게 함 */}
      <div className="grid">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={cn(
              'col-start-1 row-start-1 grid grid-rows-[auto_1fr] transition-opacity duration-700 md:grid-cols-[1.05fr_1fr] md:grid-rows-1',
              i === idx ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
            aria-hidden={i !== idx}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
          >
            <div className="flex flex-col justify-center px-7 pb-2 pt-9 md:px-12 md:py-14">
              <h2 className="whitespace-pre-line text-[28px] font-extrabold leading-[1.25] tracking-tight text-slate-900 md:text-[44px]">
                {s.title}
              </h2>
              {s.subtitle && (
                <p className="mt-3 text-sm text-slate-700 md:mt-5 md:text-lg">{s.subtitle}</p>
              )}
            </div>
            <div className="flex min-h-[170px] items-end justify-end md:min-h-[340px]">
              {s.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.image_url}
                  alt=""
                  className="max-h-[260px] w-full object-contain object-bottom md:max-h-[420px] md:object-right-bottom"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <div className="absolute bottom-4 left-7 flex items-center gap-2 md:bottom-7 md:left-12">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`${i + 1}번 배너 보기`}
                aria-current={i === idx}
                className={cn('h-1.5 rounded-full transition-all', i === idx ? 'w-12 bg-navy-500' : 'w-8 bg-slate-300 hover:bg-slate-400')}
              />
            ))}
          </div>
          <div className="absolute right-4 top-4 hidden gap-1 md:flex">
            <button
              type="button"
              onClick={() => go(idx - 1)}
              className="rounded-full bg-white/80 p-1.5 text-slate-600 shadow hover:bg-white"
              aria-label="이전 배너"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(idx + 1)}
              className="rounded-full bg-white/80 p-1.5 text-slate-600 shadow hover:bg-white"
              aria-label="다음 배너"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
