'use server';

import { redirect } from 'next/navigation';
import { logout, requireAdmin, tryLogin } from '@/lib/auth';
import { dbDelete, dbGet, dbInsert, dbList, dbUpdate, getSettings, saveSettings as persistSettings, type TableName } from '@/lib/db';
import { isFile, removeFile, uploadFile, uploadMany } from '@/lib/storage';
import type {
  Application,
  Attachment,
  Banner,
  Board,
  EventItem,
  Faq,
  Post,
  QuickIcon,
  Settings,
} from '@/lib/types';
import { safeHref } from '@/lib/utils';

type LoginState = { ok: boolean; message: string } | null;

const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? '').trim().slice(0, max);
const text = (fd: FormData, k: string, max = 20000) => String(fd.get(k) ?? '').replace(/\r\n/g, '\n').trim().slice(0, max);

// ───────────── 로그인 / 로그아웃 ─────────────
export async function adminLogin(_prev: LoginState, fd: FormData): Promise<LoginState> {
  const r = await tryLogin(String(fd.get('password') ?? ''));
  if (!r.ok) return { ok: false, message: r.message ?? '로그인에 실패했습니다.' };
  redirect('/admin');
}

export async function adminLogout(): Promise<void> {
  await logout();
  redirect('/admin');
}

// ───────────── 공통 처리: 인증 → 실행 → 결과 메시지와 함께 원래 페이지로 이동 ─────────────
function withParam(path: string, key: 'saved' | 'error', value: string): string {
  const u = new URL(path, 'http://x');
  u.searchParams.delete('saved');
  u.searchParams.delete('error');
  u.searchParams.set(key, value);
  return u.pathname + u.search;
}

async function run(fd: FormData, fallback: string, fn: () => Promise<void>): Promise<never> {
  await requireAdmin();
  let err = '';
  try {
    await fn();
  } catch (e) {
    console.error('[admin]', e);
    err = e instanceof Error ? e.message : '처리 중 오류가 발생했습니다.';
  }
  const raw = String(fd.get('back') ?? '');
  const back = raw.startsWith('/admin') ? raw : fallback;
  redirect(err ? withParam(back, 'error', err) : withParam(back, 'saved', '1'));
}

const isUploaded = (url?: string | null) => !!url && !url.startsWith('/mock/');

// ───────────── 사이트 설정 (노조명·로고·사이드바·퀵메뉴·푸터·페이지 문구) ─────────────
const ICONS: QuickIcon[] = ['phone', 'user', 'file', 'calendar', 'megaphone', 'image'];

/** 링크 입력값 정리: 비어 있으면 '', https:// 없이 쓴 주소는 자동으로 붙이고, 이상한 값은 오류로 알림 */
function linkField(fd: FormData, key: string, label: string): string {
  const v = str(fd, key, 500);
  if (!v) return '';
  const withScheme = /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(v) ? `https://${v}` : v;
  const ok = safeHref(withScheme);
  if (!ok) throw new Error(`${label} 주소가 올바르지 않습니다. https:// 로 시작하는 주소나 /join/apply 같은 사이트 내부 경로를 입력해 주세요.`);
  return ok;
}

export async function saveSettings(fd: FormData): Promise<void> {
  await run(fd, '/admin/settings', async () => {
    const cur = await getSettings();
    const next: Settings = {
      ...cur,
      unionName: str(fd, 'unionName', 40) || cur.unionName,
      sidebarNoticeTitle: str(fd, 'sidebarNoticeTitle', 40),
      sidebarPhone: str(fd, 'sidebarPhone', 30),
      sidebarNoticeText: str(fd, 'sidebarNoticeText', 120),
      joinBannerLink: linkField(fd, 'joinBannerLink', '조합가입신청 배너') || '/join/apply',
      youtubeUrl: linkField(fd, 'youtubeUrl', '유튜브'),
      facebookUrl: linkField(fd, 'facebookUrl', '페이스북'),
      footerAddress: str(fd, 'footerAddress', 200),
      footerPhone: str(fd, 'footerPhone', 30),
      footerFax: str(fd, 'footerFax', 30),
      footerEmail: str(fd, 'footerEmail', 100),
      cmsLabel: str(fd, 'cmsLabel', 40) || 'CMS 자동이체 신청',
      cmsUrl: safeHref(str(fd, 'cmsUrl', 500)),
      introText: text(fd, 'introText'),
      chairmanName: str(fd, 'chairmanName', 30),
      chairmanTitle: str(fd, 'chairmanTitle', 60),
      greetingText: text(fd, 'greetingText'),
      benefitsText: text(fd, 'benefitsText'),
      directionsText: text(fd, 'directionsText', 3000),
      mapEmbedUrl: /^https:\/\//.test(str(fd, 'mapEmbedUrl', 1000)) ? str(fd, 'mapEmbedUrl', 1000) : '',
      workHours: str(fd, 'workHours', 120),
      quickMenus: cur.quickMenus.map((q, i) => {
        const icon = str(fd, `qm_icon_${i}`) as QuickIcon;
        return {
          label: str(fd, `qm_label_${i}`, 20) || q.label,
          href: safeHref(str(fd, `qm_href_${i}`, 300)) || q.href,
          icon: ICONS.includes(icon) ? icon : q.icon,
        };
      }),
    };

    const logo = fd.get('logo');
    if (isFile(logo)) {
      const up = await uploadFile(logo, 'branding');
      if (isUploaded(cur.logoUrl)) await removeFile(cur.logoUrl);
      next.logoUrl = up.url;
    } else if (fd.get('removeLogo') === 'on') {
      if (isUploaded(cur.logoUrl)) await removeFile(cur.logoUrl);
      next.logoUrl = '';
    }

    // 조합가입신청 배너 이미지 (Supabase Storage uploads 버킷의 branding/ 폴더)
    const joinBanner = fd.get('joinBanner');
    if (isFile(joinBanner)) {
      const up = await uploadFile(joinBanner, 'branding');
      if (isUploaded(cur.joinBannerImage)) await removeFile(cur.joinBannerImage);
      next.joinBannerImage = up.url;
    } else if (fd.get('removeJoinBanner') === 'on') {
      if (isUploaded(cur.joinBannerImage)) await removeFile(cur.joinBannerImage);
      next.joinBannerImage = '';
    }

    await persistSettings(next);
  });
}

// ───────────── 순서 변경 공통 (배너 / FAQ) ─────────────
async function moveItem(table: 'banners' | 'faqs', id: string, dir: 'up' | 'down') {
  const { rows } = await dbList<{ id: string; sort_order: number }>(table, {
    order: [['sort_order', 'asc'], ['created_at', 'asc']],
  });
  const i = rows.findIndex((r) => r.id === id);
  const j = dir === 'up' ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= rows.length) return;
  [rows[i], rows[j]] = [rows[j], rows[i]];
  // 1..n 으로 다시 번호를 매겨 중복/빈틈이 생겨도 항상 정렬이 안정적이게 함
  for (let k = 0; k < rows.length; k++) {
    if (rows[k].sort_order !== k + 1) await dbUpdate(table, rows[k].id, { sort_order: k + 1 });
  }
}

async function nextOrder(table: 'banners' | 'faqs'): Promise<number> {
  const { rows } = await dbList<{ sort_order: number }>(table, { order: [['sort_order', 'desc']], limit: 1 });
  return (rows[0]?.sort_order ?? 0) + 1;
}

// ───────────── 메인 배너 ─────────────
export async function saveBanner(fd: FormData): Promise<void> {
  await run(fd, '/admin/banners', async () => {
    const id = str(fd, 'id', 40);
    const patch: Partial<Banner> = {
      title: text(fd, 'title', 200),
      subtitle: str(fd, 'subtitle', 300),
      active: fd.get('active') === 'on',
    };
    if (!patch.title) throw new Error('배너 제목을 입력해 주세요.');

    const img = fd.get('image');
    const old = id ? await dbGet<Banner>('banners', id) : null;
    if (isFile(img)) {
      patch.image_url = (await uploadFile(img, 'banners')).url;
    } else if (fd.get('removeImage') === 'on') {
      patch.image_url = null;
    }
    if (old && 'image_url' in patch && isUploaded(old.image_url) && old.image_url !== patch.image_url) {
      await removeFile(old.image_url!);
    }

    if (id) await dbUpdate('banners', id, patch);
    else await dbInsert<Banner>('banners', { image_url: null, ...patch, sort_order: await nextOrder('banners') });
  });
}

export async function deleteBanner(fd: FormData): Promise<void> {
  await run(fd, '/admin/banners', async () => {
    const id = str(fd, 'id', 40);
    const b = await dbGet<Banner>('banners', id);
    if (b && isUploaded(b.image_url)) await removeFile(b.image_url!);
    await dbDelete('banners', id);
  });
}

export async function moveBanner(fd: FormData): Promise<void> {
  await run(fd, '/admin/banners', () => moveItem('banners', str(fd, 'id', 40), fd.get('dir') === 'up' ? 'up' : 'down'));
}

// ───────────── 게시글 / 자료실 / 갤러리 ─────────────
const EDITABLE_BOARDS: Board[] = ['notice', 'press', 'gallery', 'agreement', 'law', 'education'];

export async function savePost(fd: FormData): Promise<void> {
  const board = str(fd, 'board', 20) as Board;
  await run(fd, `/admin/posts?board=${board}`, async () => {
    if (!EDITABLE_BOARDS.includes(board)) throw new Error('잘못된 게시판입니다.');
    const id = str(fd, 'id', 40);
    const title = str(fd, 'title', 150);
    if (!title) throw new Error('제목을 입력해 주세요.');

    const existing = id ? await dbGet<Post>('posts', id) : null;
    if (id && (!existing || existing.board !== board)) throw new Error('존재하지 않는 글입니다.');

    // 삭제 체크된 기존 파일 제거
    const rmImages = new Set(fd.getAll('removeImages').map(String));
    const rmFiles = new Set(fd.getAll('removeAttachments').map(String));
    const keepImages = (existing?.images ?? []).filter((u) => !rmImages.has(u));
    const keepFiles = (existing?.attachments ?? []).filter((a) => !rmFiles.has(a.url));
    for (const u of rmImages) if (existing?.images.includes(u)) await removeFile(u);
    for (const u of rmFiles) if (existing?.attachments.some((a) => a.url === u)) await removeFile(u);

    // 새 파일 업로드
    const newImages = (await uploadMany(fd.getAll('images'), `${board}`)).map((a) => a.url);
    const newFiles: Attachment[] = await uploadMany(fd.getAll('attachments'), `${board}`);

    const data = {
      title,
      content: text(fd, 'content', 20000),
      pinned: fd.get('pinned') === 'on',
      images: [...keepImages, ...newImages],
      attachments: [...keepFiles, ...newFiles],
    };

    if (id) await dbUpdate('posts', id, data);
    else await dbInsert<Post>('posts', { board, author: '관리자', password_hash: null, views: 0, ...data });
  });
}

export async function deletePost(fd: FormData): Promise<void> {
  await run(fd, '/admin/posts', async () => {
    const id = str(fd, 'id', 40);
    const p = await dbGet<Post>('posts', id);
    if (!p) return;
    for (const u of p.images ?? []) await removeFile(u);
    for (const a of p.attachments ?? []) await removeFile(a.url);
    await dbDelete('posts', id);
  });
}

// ───────────── FAQ ─────────────
export async function saveFaq(fd: FormData): Promise<void> {
  await run(fd, '/admin/faq', async () => {
    const id = str(fd, 'id', 40);
    const question = str(fd, 'question', 200);
    const answer = text(fd, 'answer', 5000);
    if (!question) throw new Error('질문을 입력해 주세요.');
    if (id) await dbUpdate('faqs', id, { question, answer });
    else await dbInsert<Faq>('faqs', { question, answer, sort_order: await nextOrder('faqs') });
  });
}

export async function deleteFaq(fd: FormData): Promise<void> {
  await run(fd, '/admin/faq', () => dbDelete('faqs', str(fd, 'id', 40)));
}

export async function moveFaq(fd: FormData): Promise<void> {
  await run(fd, '/admin/faq', () => moveItem('faqs', str(fd, 'id', 40), fd.get('dir') === 'up' ? 'up' : 'down'));
}

// ───────────── 캘린더 일정 ─────────────
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const COLORS = ['navy', 'blue', 'red', 'green', 'purple', 'orange'];

export async function saveEvent(fd: FormData): Promise<void> {
  await run(fd, '/admin/events', async () => {
    const id = str(fd, 'id', 40);
    const title = str(fd, 'title', 100);
    const start = str(fd, 'start_date', 10);
    const end = str(fd, 'end_date', 10) || start;
    const color = str(fd, 'color', 10);
    if (!title) throw new Error('일정 제목을 입력해 주세요.');
    if (!DATE_RE.test(start) || !DATE_RE.test(end)) throw new Error('날짜를 올바르게 입력해 주세요.');
    if (end < start) throw new Error('종료일이 시작일보다 빠를 수 없습니다.');
    const data = {
      title,
      start_date: start,
      end_date: end,
      color: (COLORS.includes(color) ? color : 'blue') as EventItem['color'],
      description: str(fd, 'description', 500),
    };
    if (id) await dbUpdate('events', id, data);
    else await dbInsert<EventItem>('events', data);
  });
}

export async function deleteEvent(fd: FormData): Promise<void> {
  await run(fd, '/admin/events', () => dbDelete('events', str(fd, 'id', 40)));
}

// ───────────── 접수 내역 ─────────────
export async function updateApplicationStatus(fd: FormData): Promise<void> {
  await run(fd, '/admin/applications', async () => {
    const status = fd.get('status') === 'done' ? 'done' : 'pending';
    await dbUpdate('applications', str(fd, 'id', 40), { status });
  });
}

export async function deleteApplication(fd: FormData): Promise<void> {
  await run(fd, '/admin/applications', async () => {
    const id = str(fd, 'id', 40);
    const a = await dbGet<Application>('applications', id);
    if (a) await dbDelete('applications' as TableName, id);
  });
}
