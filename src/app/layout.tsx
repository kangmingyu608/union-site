import type { Metadata, Viewport } from 'next';
import './globals.css';
import { getSettings } from '@/lib/db';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F294A' };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: s.unionName, template: `%s | ${s.unionName}` },
    description: `${s.unionName} 공식 홈페이지 — 노동자의 권리를 지키는 든든한 동반자`,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
