import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isSupabase, mockDataDir, supabase } from './db';
import type { Attachment } from './types';

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'uploads';
const MAX_BYTES = 25 * 1024 * 1024;

/** 관리자 폼 한 번에 올릴 수 있는 파일 합계(MB). Vercel 서버리스 요청 본문 한도(약 4.5MB)에 맞춤 */
export const UPLOAD_LIMIT_MB = process.env.VERCEL ? 4 : 20;

// 업로드 허용 확장자 (실행 파일/스크립트/HTML 등은 차단)
const ALLOWED_EXT = new Set([
  'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg',
  'pdf', 'hwp', 'hwpx', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv', 'zip',
]);

const MIME: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp',
  svg: 'image/svg+xml', pdf: 'application/pdf', txt: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8',
};

export function mimeFor(ext: string): string {
  return MIME[ext.toLowerCase()] ?? 'application/octet-stream';
}

function extOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i >= 0 ? name.slice(i + 1).toLowerCase() : '';
}

export function isFile(v: FormDataEntryValue | null): v is File {
  return typeof v === 'object' && v !== null && 'arrayBuffer' in v && (v as File).size > 0;
}

/** 파일 1개 업로드 → 공개 URL 반환. 저장 키는 랜덤(한글 파일명 안전), 원본 이름은 Attachment.name 에 보관 */
export async function uploadFile(file: File, folder = 'files'): Promise<Attachment> {
  const ext = extOf(file.name);
  if (!ALLOWED_EXT.has(ext)) {
    throw new Error(`허용되지 않는 파일 형식입니다: .${ext || '?'} (이미지, PDF, 한글, 오피스 문서, 압축파일만 가능)`);
  }
  if (file.size > MAX_BYTES) throw new Error(`파일이 너무 큽니다 (최대 25MB): ${file.name}`);

  const key = `${folder}/${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());

  if (isSupabase) {
    const { error } = await supabase().storage.from(BUCKET).upload(key, buf, {
      contentType: file.type || mimeFor(ext),
      upsert: false,
    });
    if (error) throw new Error(`파일 업로드 실패: ${error.message}`);
    const { data } = supabase().storage.from(BUCKET).getPublicUrl(key);
    return { name: file.name, url: data.publicUrl, size: file.size };
  }

  // Mock: .data/uploads/<flat-name> 에 저장하고 /api/files/<flat-name> 으로 제공
  const flat = key.replace('/', '__');
  const dir = path.join(mockDataDir(), 'uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, flat), buf);
  return { name: file.name, url: `/api/files/${flat}`, size: file.size };
}

export async function uploadMany(files: FormDataEntryValue[], folder: string): Promise<Attachment[]> {
  const out: Attachment[] = [];
  for (const f of files) if (isFile(f)) out.push(await uploadFile(f, folder));
  return out;
}

/** 업로드된 파일 삭제 (실패해도 무시) */
export async function removeFile(url: string): Promise<void> {
  try {
    if (isSupabase) {
      const marker = `/object/public/${BUCKET}/`;
      const i = url.indexOf(marker);
      if (i >= 0) await supabase().storage.from(BUCKET).remove([decodeURIComponent(url.slice(i + marker.length))]);
    } else if (url.startsWith('/api/files/')) {
      const flat = path.basename(url.slice('/api/files/'.length).split('?')[0]);
      await fs.rm(path.join(mockDataDir(), 'uploads', flat), { force: true });
    }
  } catch {
    /* ignore */
  }
}
