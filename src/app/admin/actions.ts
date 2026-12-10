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
  IntroBlock,
  IntroSection,
  Post,
  QuickIcon,
  Settings,
  SideBanner,
  Supply,
} from '@/lib/types';
import { ALIGNS, BLOCK_TYPES, COLORS as INTRO_COLORS, INTRO_ICONS, INTRO_STYLES, SIZES, isOneOf } from '@/lib/intro';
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
      youtubeUrl: linkField(fd, 'youtubeUrl', '유튜브'),
      facebookUrl: linkField(fd, 'facebookUrl', '페이스북'),
      joinApplyUrl: linkField(fd, 'joinApplyUrl', '조합가입신청'),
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
      privacyOfficer: str(fd, 'privacyOfficer', 60),
      privacyPhone: str(fd, 'privacyPhone', 30),
      privacyEmail: str(fd, 'privacyEmail', 100),
      dataRegion: str(fd, 'dataRegion', 60),
      policyDate: /^\d{4}-\d{2}-\d{2}$/.test(str(fd, 'policyDate', 10)) ? str(fd, 'policyDate', 10) : cur.policyDate,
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


    await persistSettings(next);
  });
}

// ───────────── 물품 관리 (조합원혜택 > 물품지원) ─────────────
export async function saveSupply(fd: FormData): Promise<void> {
  await run(fd, '/admin/supplies', async () => {
    const id = str(fd, 'id', 40);
    const name = str(fd, 'name', 50);
    const stock = Number(str(fd, 'stock', 8));
    if (!name) throw new Error('물품 이름을 입력해 주세요.');
    if (!Number.isInteger(stock) || stock < 0 || stock > 1_000_000) throw new Error('수량은 0 이상의 정수로 입력해 주세요.');
    if (id) {
      await dbUpdate('supplies', id, { name, stock, active: fd.get('active') === 'on' });
    } else {
      const { rows } = await dbList<Supply>('supplies', { order: [['sort_order', 'desc']], limit: 1 });
      await dbInsert<Supply>('supplies', { name, stock, active: true, sort_order: (rows[0]?.sort_order ?? 0) + 1 });
    }
  });
}

export async function saveSupplyNotice(fd: FormData): Promise<void> {
  await run(fd, '/admin/supplies', async () => {
    const cur = await getSettings();
    await persistSettings({ ...cur, supplyNotice: text(fd, 'supplyNotice', 300) });
  });
}

export async function deleteSupply(fd: FormData): Promise<void> {
  await run(fd, '/admin/supplies', () => dbDelete('supplies', str(fd, 'id', 40)));
}

// ───────────── 좌측 배너 (조합가입신청, 조직도 등) ─────────────
// 사이트 설정(site_settings.data)의 sideBanners 목록에 저장 → 추가 SQL 필요 없음
export async function saveSideBanner(fd: FormData): Promise<void> {
  await run(fd, '/admin/side-banners', async () => {
    const id = str(fd, 'id', 40);
    const label = str(fd, 'label', 40);
    const link = linkField(fd, 'link', '배너 이동') || '/join/apply';
    if (!label) throw new Error('배너 이름을 입력해 주세요. (예: 조합가입신청, 조직도)');

    const cur = await getSettings();
    const list = [...cur.sideBanners];
    const i = id ? list.findIndex((b) => b.id === id) : -1;
    if (id && i < 0) throw new Error('존재하지 않는 배너입니다.');
    const old: SideBanner | undefined = i >= 0 ? list[i] : undefined;

    let image = old?.image ?? '';
    const file = fd.get('image');
    if (isFile(file)) {
      image = (await uploadFile(file, 'side-banners')).url;
      if (old && isUploaded(old.image)) await removeFile(old.image);
    } else if (fd.get('removeImage') === 'on') {
      if (old && isUploaded(old.image)) await removeFile(old.image);
      image = '';
    }

    const next: SideBanner = { id: old?.id ?? crypto.randomUUID(), image, link, label };
    if (i >= 0) list[i] = next;
    else list.push(next);
    await persistSettings({ ...cur, sideBanners: list });
  });
}

export async function deleteSideBanner(fd: FormData): Promise<void> {
  await run(fd, '/admin/side-banners', async () => {
    const id = str(fd, 'id', 40);
    const cur = await getSettings();
    const b = cur.sideBanners.find((x) => x.id === id);
    if (b && isUploaded(b.image)) await removeFile(b.image);
    await persistSettings({ ...cur, sideBanners: cur.sideBanners.filter((x) => x.id !== id) });
  });
}

export async function moveSideBanner(fd: FormData): Promise<void> {
  await run(fd, '/admin/side-banners', async () => {
    const id = str(fd, 'id', 40);
    const cur = await getSettings();
    const list = [...cur.sideBanners];
    const i = list.findIndex((x) => x.id === id);
    const j = fd.get('dir') === 'up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    await persistSettings({ ...cur, sideBanners: list });
  });
}

// ───────────── 노조소개 (상자 단위 편집, 사이트 설정 JSON 안에 저장 → SQL 불필요) ─────────────
const INTRO_BACK = '/admin/intro';

/** 한 상자의 줄 목록 읽기. 내용이 빈 줄은 삭제로 보고, '순서' 숫자대로 정렬 */
function readBlocks(fd: FormData): IntroBlock[] {
  const types = fd.getAll('b_type');
  const texts = fd.getAll('b_text');
  const sizes = fd.getAll('b_size');
  const colors = fd.getAll('b_color');
  const aligns = fd.getAll('b_align');
  const orders = fd.getAll('b_order');
  const bold = new Set(fd.getAll('b_bold').map(String)); // 체크된 줄의 번호
  const rows: { order: number; idx: number; block: IntroBlock }[] = [];
  for (let i = 0; i < Math.min(texts.length, 120); i++) {
    const t = String(texts[i] ?? '').replace(/\r\n/g, '\n').trim().slice(0, 4000);
    if (!t) continue;
    const type = isOneOf(BLOCK_TYPES, types[i]) ? types[i] : 'text';
    const n = Number(orders[i]);
    rows.push({
      order: Number.isFinite(n) ? n : 9999,
      idx: i,
      block: {
        type: type as IntroBlock['type'],
        text: type === 'year' || type === 'date' ? t.slice(0, 60) : t,
        size: (isOneOf(SIZES, sizes[i]) ? sizes[i] : 'md') as IntroBlock['size'],
        color: (isOneOf(INTRO_COLORS, colors[i]) ? colors[i] : 'default') as IntroBlock['color'],
        align: (isOneOf(ALIGNS, aligns[i]) ? aligns[i] : 'left') as IntroBlock['align'],
        bold: bold.has(String(i)),
      },
    });
  }
  rows.sort((a, b) => a.order - b.order || a.idx - b.idx);
  return rows.map((r) => r.block);
}

export async function saveIntroSection(fd: FormData): Promise<void> {
  await run(fd, INTRO_BACK, async () => {
    const id = str(fd, 'id', 40);
    const title = str(fd, 'title', 100);
    const icon = str(fd, 'icon', 20);
    const style = str(fd, 'style', 20);
    const cur = await getSettings();
    const list = [...cur.introSections];
    const i = id ? list.findIndex((x) => x.id === id) : -1;
    if (id && i < 0) throw new Error('존재하지 않는 상자입니다. 새로고침 후 다시 시도해 주세요.');
    if (i < 0 && list.length >= 30) throw new Error('상자는 30개까지 만들 수 있습니다.');
    const next: IntroSection = {
      id: i >= 0 ? list[i].id : crypto.randomUUID(),
      title,
      icon: (isOneOf(INTRO_ICONS, icon) ? icon : 'none') as IntroSection['icon'],
      style: (isOneOf(INTRO_STYLES, style) ? style : 'card') as IntroSection['style'],
      blocks: readBlocks(fd),
    };
    if (!next.title && next.blocks.length === 0) throw new Error('상자 제목이나 내용을 한 줄 이상 입력해 주세요.');
    if (i >= 0) list[i] = next;
    else list.push(next);
    await persistSettings({ ...cur, introSections: list });
  });
}

export async function deleteIntroSection(fd: FormData): Promise<void> {
  await run(fd, INTRO_BACK, async () => {
    const id = str(fd, 'id', 40);
    const cur = await getSettings();
    await persistSettings({ ...cur, introSections: cur.introSections.filter((x) => x.id !== id) });
  });
}

export async function moveIntroSection(fd: FormData): Promise<void> {
  await run(fd, INTRO_BACK, async () => {
    const id = str(fd, 'id', 40);
    const cur = await getSettings();
    const list = [...cur.introSections];
    const i = list.findIndex((x) => x.id === id);
    const j = fd.get('dir') === 'up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    await persistSettings({ ...cur, introSections: list });
  });
}

// ───────────── 위원장 인사말 사진 ─────────────
const GREETING_BACK = '/admin/greeting';

export async function addGreetingImages(fd: FormData): Promise<void> {
  await run(fd, GREETING_BACK, async () => {
    const files = fd.getAll('images').filter(isFile);
    if (files.length === 0) throw new Error('올릴 사진을 선택해 주세요.');
    if (files.some((f) => !(f as File).type.startsWith('image/'))) throw new Error('사진 파일(jpg, png 등)만 올릴 수 있습니다.');
    const cur = await getSettings();
    if (cur.greetingImages.length + files.length > 10) throw new Error('인사말 사진은 10장까지 올릴 수 있습니다.');
    const up = await uploadMany(files, 'greeting');
    await persistSettings({ ...cur, greetingImages: [...cur.greetingImages, ...up.map((a) => a.url)] });
  });
}

export async function deleteGreetingImage(fd: FormData): Promise<void> {
  await run(fd, GREETING_BACK, async () => {
    const url = str(fd, 'url', 1000);
    const cur = await getSettings();
    if (!cur.greetingImages.includes(url)) return;
    if (isUploaded(url)) await removeFile(url);
    await persistSettings({ ...cur, greetingImages: cur.greetingImages.filter((x) => x !== url) });
  });
}

export async function moveGreetingImage(fd: FormData): Promise<void> {
  await run(fd, GREETING_BACK, async () => {
    const url = str(fd, 'url', 1000);
    const cur = await getSettings();
    const list = [...cur.greetingImages];
    const i = list.indexOf(url);
    const j = fd.get('dir') === 'up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    await persistSettings({ ...cur, greetingImages: list });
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
    // 메인 배너는 글자 없이 사진만 사용합니다 (title/subtitle 칸은 빈 값으로 둠)
    const id = str(fd, 'id', 40);
    const old = id ? await dbGet<Banner>('banners', id) : null;
    if (id && !old) throw new Error('존재하지 않는 배너입니다.');

    const patch: Partial<Banner> = { active: fd.get('active') === 'on' };
    const img = fd.get('image');
    if (isFile(img)) patch.image_url = (await uploadFile(img, 'banners')).url;
    if (!id && !patch.image_url) throw new Error('배너 사진을 선택해 주세요.');

    // 사진을 바꿨으면 예전 사진 파일은 저장소에서 삭제
    if (old && patch.image_url && isUploaded(old.image_url)) await removeFile(old.image_url!);

    if (id) await dbUpdate('banners', id, patch);
    else await dbInsert<Banner>('banners', { title: '', subtitle: '', ...patch, sort_order: await nextOrder('banners') });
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

/** 메인 배너 자동 넘김 간격(초) 저장. 0 = 자동으로 넘기지 않음, 그 외 2~60초 */
export async function saveBannerInterval(fd: FormData): Promise<void> {
  await run(fd, '/admin/banners', async () => {
    const n = Math.round(Number(str(fd, 'bannerIntervalSec', 5)));
    if (!Number.isFinite(n) || n < 0 || n > 60 || (n > 0 && n < 2)) {
      throw new Error('자동 넘김 시간은 2~60초 사이로 입력해 주세요. (0을 넣으면 자동으로 넘기지 않습니다)');
    }
    const cur = await getSettings();
    await persistSettings({ ...cur, bannerIntervalSec: n });
  });
}

// ───────────── 게시글 / 자료실 / 갤러리 ─────────────
const EDITABLE_BOARDS: Board[] = ['notice', 'press', 'gallery', 'library'];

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
