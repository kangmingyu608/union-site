'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HeroSlide {
  id: string;
  image_url: string;
}

/**
 * 메인 히어로 배너: 글자 없이 사진만 가로 전체를 채워서 보여줍니다.
 * 모든 배너를 같은 비율(가로 768 : 세로 200)로 맞춰, 슬라이드가 바뀌어도 높이가 흔들리지 않습니다.
 * 권장 사진 크기: 768×200px (선명하게 하려면 2배인 1536×400px). 비율이 다르면 위아래 또는 좌우가 잘립니다.
 */
export default function HeroSlider({ slides, intervalSec = 5 }: { slides: HeroSlide[]; intervalSec?: number }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    // 배너가 2장 이상이고, 간격이 0보다 크고, 마우스를 올려두지 않았을 때만 자동으로 넘김
    if (count < 2 || paused || intervalSec <= 0) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % count), intervalSec * 1000);
    return () => clearInterval(t);
  }, [count, paused, intervalSec]);

  if (count === 0) return null;
  const go = (n: number) => setIdx((n + count) % count);

  return (
    <section
      className="relative aspect-[768/200] overflow-hidden rounded-2xl bg-cream md:rounded-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="메인 배너"
    >
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.id}
          src={s.image_url}
          alt={`메인 배너 ${i + 1}`}
          aria-hidden={i !== idx}
          loading={i === 0 ? 'eager' : 'lazy'}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
            i === idx ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        />
      ))}

      {count > 1 && (
        <>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 md:bottom-5">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`${i + 1}번 배너 보기`}
                aria-current={i === idx}
                className={cn(
                  'h-1.5 rounded-full shadow transition-all',
                  i === idx ? 'w-10 bg-white' : 'w-6 bg-white/50 hover:bg-white/80',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(idx - 1)}
            className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/80 p-1.5 text-slate-700 shadow hover:bg-white md:block"
            aria-label="이전 배너"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(idx + 1)}
            className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/80 p-1.5 text-slate-700 shadow hover:bg-white md:block"
            aria-label="다음 배너"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </section>
  );
}
