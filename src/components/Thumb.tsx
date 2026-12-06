import { Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** 이미지가 없을 때는 그라데이션 자리표시자를 보여줍니다 */
export default function Thumb({ src, alt = '', className }: { src?: string | null; alt?: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" className={cn('h-full w-full object-cover', className)} />;
  }
  return (
    <div
      className={cn('flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-100 to-slate-200', className)}
      aria-hidden
    >
      <ImageIcon className="h-8 w-8 text-navy-300" />
    </div>
  );
}
