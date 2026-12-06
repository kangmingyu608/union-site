'use client';

import { useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * 관리자 파일 선택 칸.
 * - 사진은 업로드 전에 브라우저에서 긴 변 기준 maxPx 로 줄여(JPEG) 용량을 크게 줄입니다.
 * - 같은 폼의 모든 파일 합계가 limitMb 를 넘으면 선택을 취소하고 안내합니다.
 *   (Vercel 은 요청 한 번에 약 4.5MB 까지만 받기 때문)
 */
export default function FileInput({
  name,
  accept,
  multiple,
  limitMb,
  resize = false,
  maxPx = 1600,
  label,
}: {
  name: string;
  accept?: string;
  multiple?: boolean;
  limitMb: number;
  resize?: boolean;
  maxPx?: number;
  label?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function shrink(file: File): Promise<File> {
    if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') return file;
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, maxPx / Math.max(bmp.width, bmp.height));
      const keepPng = file.type === 'image/png' && file.size < 600 * 1024; // 작은 PNG(로고 등)는 투명도 유지
      if (scale === 1 && (keepPng || file.size < 500 * 1024)) return file;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      const type = keepPng ? 'image/png' : 'image/jpeg';
      const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, type, 0.85));
      if (!blob || blob.size >= file.size) return file;
      const base = file.name.replace(/\.[^.]+$/, '');
      return new File([blob], keepPng ? `${base}.png` : `${base}.jpg`, { type });
    } catch {
      return file; // 변환 불가(HEIC 등)면 원본 그대로
    }
  }

  async function onChange() {
    const input = ref.current;
    if (!input?.files?.length) {
      setMsg(null);
      return;
    }
    setBusy(true);
    let files = Array.from(input.files);
    if (resize) files = await Promise.all(files.map(shrink));
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    input.files = dt.files;

    // 같은 폼 안의 모든 파일 칸 합계 확인
    const form = input.form;
    const all = form ? Array.from(form.querySelectorAll<HTMLInputElement>('input[type=file]')) : [input];
    const total = all.reduce((sum, el) => sum + Array.from(el.files ?? []).reduce((s, f) => s + f.size, 0), 0);
    const mb = (n: number) => (n / 1048576).toFixed(1);
    if (total > limitMb * 1048576) {
      input.value = '';
      setMsg({
        ok: false,
        text: `한 번에 올릴 수 있는 파일 합계는 ${limitMb}MB입니다 (선택: ${mb(total)}MB). 파일을 나눠서 여러 번 저장해 주세요.`,
      });
    } else {
      setMsg({ ok: true, text: `${files.length}개 선택 · 합계 ${mb(total)}MB${resize ? ' (사진은 자동으로 줄였습니다)' : ''}` });
    }
    setBusy(false);
  }

  return (
    <div>
      <input
        ref={ref}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        aria-label={label}
        className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-navy-50 file:px-3.5 file:py-2 file:font-semibold file:text-navy"
      />
      {busy && (
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <Loader2 className="h-3 w-3 animate-spin" /> 사진 크기를 줄이는 중…
        </p>
      )}
      {!busy && msg && <p className={`mt-1 text-xs ${msg.ok ? 'text-slate-500' : 'font-semibold text-red-600'}`}>{msg.text}</p>}
    </div>
  );
}
