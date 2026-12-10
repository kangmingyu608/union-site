import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { Settings } from '@/lib/types';

export default function Footer({ s }: { s: Settings }) {
  return (
    <footer className="bg-navy-950 text-sm text-white/70">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <nav aria-label="정책 안내" className="mb-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-white/10 pb-4 text-[13px]">
          <Link href="/privacy" className="font-bold text-white hover:underline">
            개인정보처리방침
          </Link>
          <Link href="/terms" className="hover:text-white hover:underline">
            이용약관
          </Link>
          <Link href="/no-email" className="hover:text-white hover:underline">
            이메일무단수집거부
          </Link>
        </nav>
        <p className="text-base font-bold text-white">{s.unionName}</p>
        <ul className="mt-3 space-y-1.5">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {s.footerAddress}
          </li>
          <li className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> 전화 {s.footerPhone}
            </span>
            {s.footerFax && <span>팩스 {s.footerFax}</span>}
          </li>
          {s.footerEmail && (
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> {s.footerEmail}
            </li>
          )}
        </ul>
        <p className="mt-5 text-xs text-white/50">
          © {new Date().getFullYear()} {s.unionName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
