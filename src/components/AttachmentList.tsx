import { Download, Paperclip } from 'lucide-react';
import type { Attachment } from '@/lib/types';
import { downloadHref, humanSize } from '@/lib/utils';

export default function AttachmentList({ items }: { items: Attachment[] }) {
  if (!items?.length) return null;
  return (
    <ul className="space-y-2">
      {items.map((a) => (
        <li key={a.url}>
          <a
            href={downloadHref(a.url, a.name)}
            download={a.name}
            className="group inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:border-navy-500 hover:bg-navy-50"
          >
            <Paperclip className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate font-medium text-slate-700 group-hover:text-navy">{a.name}</span>
            {a.size ? <span className="shrink-0 text-xs text-slate-400">{humanSize(a.size)}</span> : null}
            <Download className="h-4 w-4 shrink-0 text-navy-500" />
          </a>
        </li>
      ))}
    </ul>
  );
}
