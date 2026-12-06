import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone, Printer } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '오시는길' };

export default async function LocationPage() {
  const s = await getSettings();
  // Google/Naver 지도 임베드 주소 중 https 만 허용
  const map = /^https:\/\//.test(s.mapEmbedUrl) ? s.mapEmbedUrl : '';

  const rows = [
    { icon: MapPin, label: '주소', value: s.footerAddress },
    { icon: Phone, label: '전화', value: s.footerPhone, href: `tel:${s.footerPhone.replace(/[^0-9+]/g, '')}` },
    { icon: Printer, label: '팩스', value: s.footerFax },
    { icon: Mail, label: '이메일', value: s.footerEmail, href: `mailto:${s.footerEmail}` },
    { icon: Clock, label: '운영시간', value: s.workHours },
  ].filter((r) => r.value);

  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="오시는길" />
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-[#e8eef5] ring-1 ring-slate-200">
        {map ? (
          <iframe src={map} title="오시는 길 지도" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        ) : (
          <>
            {/* 지도 임베드 주소가 없을 때 보여주는 약도 그림 */}
            <svg viewBox="0 0 640 360" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="640" height="360" fill="#e8eef5" />
              <path d="M0 250 C160 230 260 290 400 260 S580 200 640 220 V360 H0Z" fill="#cfe1f2" />
              {[90, 200, 330, 470, 560].map((x) => (
                <rect key={x} x={x} y="0" width="14" height="360" fill="#fff" />
              ))}
              {[70, 160, 300].map((y) => (
                <rect key={y} x="0" y={y} width="640" height="12" fill="#fff" />
              ))}
              <rect x="330" y="0" width="22" height="360" fill="#fbe7b5" />
              <rect x="0" y="160" width="640" height="18" fill="#fbe7b5" />
              {[
                [110, 90, 80, 60],
                [220, 20, 90, 40],
                [380, 90, 70, 60],
                [490, 190, 60, 90],
                [110, 190, 70, 90],
                [220, 190, 90, 50],
              ].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#d8dee8" />
              ))}
              <g transform="translate(341 150)">
                <circle r="30" fill="#0F294A" opacity=".12" />
                <path d="M0 8c-9-10-14-17-14-24a14 14 0 0 1 28 0c0 7-5 14-14 24Z" fill="#0F294A" />
                <circle cy="-16" r="5" fill="#fff" />
              </g>
            </svg>
            <a
              href={`https://map.naver.com/p/search/${encodeURIComponent(s.footerAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow hover:bg-white"
            >
              <MapPin className="h-3.5 w-3.5" /> 네이버 지도에서 보기
            </a>
          </>
        )}
      </div>

      <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
        {rows.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex gap-4 py-3.5">
            <dt className="flex w-24 shrink-0 items-center gap-2 text-sm font-semibold text-slate-500">
              <Icon className="h-4 w-4" /> {label}
            </dt>
            <dd className="text-slate-800">
              {href ? (
                <a href={href} className="hover:text-navy-500 hover:underline">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>

      {s.directionsText && (
        <div className="mt-8">
          <h2 className="mb-2 text-lg font-bold text-navy">교통편 안내</h2>
          <p className="prose-ko">{s.directionsText}</p>
        </div>
      )}
    </PageContainer>
  );
}
