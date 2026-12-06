import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { isSupabase, mockDataDir } from '@/lib/db';
import { mimeFor } from '@/lib/storage';

// Mock 모드 전용: 로컬에 저장된 업로드 파일을 제공합니다. (Supabase 모드에서는 Storage 공개 URL 사용)
export async function GET(req: NextRequest, ctx: { params: Promise<{ name: string }> }) {
  if (isSupabase) return new Response('Not found', { status: 404 });

  const { name } = await ctx.params;
  const flat = path.basename(name); // 경로 탈출 방지
  try {
    const buf = await fs.readFile(path.join(mockDataDir(), 'uploads', flat));
    const ext = flat.split('.').pop() ?? '';
    const headers: Record<string, string> = {
      'Content-Type': mimeFor(ext),
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'",
    };
    const dl = req.nextUrl.searchParams.get('download');
    if (dl) headers['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(dl)}`;
    return new Response(new Uint8Array(buf), { headers });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
