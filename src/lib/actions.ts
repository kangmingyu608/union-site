'use server';

import { redirect } from 'next/navigation';
import { hashPassword, verifyPassword } from './auth';
import { claimSupply, dbDelete, dbGet, dbInsert, dbUpdate, releaseSupply } from './db';
import { isCommunityBoard } from './community';
import type { Application, ApplicationType, Post } from './types';

export type FormState = { ok: boolean; message: string } | null;

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? '').trim().slice(0, max);
const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

// ───────────── 조합가입신청 / 고충상담 접수 (로그인 없이 누구나) ─────────────
export async function submitApplication(_prev: FormState, fd: FormData): Promise<FormState> {
  // 스팸 봇 방지용 허니팟: 사람이 볼 수 없는 칸이 채워져 있으면 조용히 성공 처리
  if (str(fd, 'website')) return { ok: true, message: '접수되었습니다.' };

  const type = str(fd, 'type') as ApplicationType;
  if (!['join', 'labor', 'injury', 'paid'].includes(type)) return { ok: false, message: '잘못된 요청입니다.' };
  if (type === 'paid') return submitPaidActivity(fd);

  const name = str(fd, 'name', 30);
  const phone = str(fd, 'phone', 20);
  const region = str(fd, 'region', 100);
  const referrer = str(fd, 'referrer', 50);
  const title = str(fd, 'title', 100);
  const content = str(fd, 'content', 3000);

  if (name.length < 2) return { ok: false, message: '이름을 2자 이상 입력해 주세요.' };
  if (!PHONE_RE.test(phone)) return { ok: false, message: '연락처를 올바르게 입력해 주세요. (예: 010-1234-5678)' };
  if (fd.get('consent') !== 'on') return { ok: false, message: '개인정보 수집 및 이용에 동의해 주세요.' };
  if (type === 'join' && region.length < 1) return { ok: false, message: '소속/지역을 입력해 주세요.' };
  if (type !== 'join') {
    if (title.length < 2) return { ok: false, message: '제목을 입력해 주세요.' };
    if (content.length < 5) return { ok: false, message: '내용을 5자 이상 입력해 주세요.' };
  }

  try {
    await dbInsert<Application>('applications', {
      type,
      name,
      phone,
      region,
      referrer: type === 'join' ? referrer : '',
      title: type === 'join' ? '' : title,
      content: type === 'join' ? content : content,
      is_secret: type !== 'join', // 고충게시판은 항상 관리자만 열람
      status: 'pending',
    });
  } catch (e) {
    console.error(e);
    return { ok: false, message: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
  }

  return {
    ok: true,
    message:
      type === 'join'
        ? '조합가입 신청이 접수되었습니다. 담당자가 확인 후 연락드리겠습니다.'
        : '고충이 접수되었습니다. 담당자가 확인 후 남겨주신 연락처로 연락드리겠습니다.',
  };
}

// ───────────── 유급조합활동신청 (누구나 작성, 관리자만 열람) ─────────────
async function submitPaidActivity(fd: FormData): Promise<FormState> {
  const name = str(fd, 'name', 30);
  const phone = str(fd, 'phone', 20);
  const region = str(fd, 'region', 100); // 소속
  const position = str(fd, 'position', 50); // 직급
  const activityDate = str(fd, 'activity_date', 10);
  const eduTime = str(fd, 'edu_time', 50); // 교육시간
  const content = str(fd, 'content', 3000);

  if (name.length < 2) return { ok: false, message: '이름을 2자 이상 입력해 주세요.' };
  if (phone && !PHONE_RE.test(phone)) return { ok: false, message: '연락처를 올바르게 입력해 주세요. (예: 010-1234-5678)' };
  if (!region) return { ok: false, message: '소속을 입력해 주세요.' };
  if (!position) return { ok: false, message: '직급을 입력해 주세요.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(activityDate)) return { ok: false, message: '활동 날짜를 선택해 주세요.' };
  if (!eduTime) return { ok: false, message: '교육시간을 입력해 주세요. (예: 13:00~17:00, 4시간)' };
  if (content.length < 2) return { ok: false, message: '해당 내용을 입력해 주세요.' };
  if (fd.get('consent') !== 'on') return { ok: false, message: '개인정보 수집 및 이용에 동의해 주세요.' };

  try {
    await dbInsert<Application>('applications', {
      type: 'paid',
      name,
      phone,
      region,
      referrer: '',
      title: '',
      content,
      is_secret: true, // 관리자만 열람
      status: 'pending',
      position,
      activity_date: activityDate,
      edu_time: eduTime,
    });
  } catch (e) {
    console.error(e);
    return { ok: false, message: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
  }
  return { ok: true, message: '유급조합활동 신청이 접수되었습니다. 담당자가 확인 후 처리하겠습니다.' };
}

// ───────────── 조합원혜택 > 물품지원 (누구나 신청, 관리자만 열람, 재고 자동 차감) ─────────────
export async function submitSupply(_prev: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, 'website')) return { ok: true, message: '접수되었습니다.' };

  const branch = str(fd, 'branch', 100); // 지회명
  const name = str(fd, 'name', 30);
  const phone = str(fd, 'phone', 20);
  const address = str(fd, 'address', 200);
  const supplyId = str(fd, 'supply_id', 40);
  const qty = Number(str(fd, 'quantity', 6));

  if (!branch) return { ok: false, message: '지회명을 입력해 주세요.' };
  if (name.length < 2) return { ok: false, message: '성함을 2자 이상 입력해 주세요.' };
  if (!PHONE_RE.test(phone)) return { ok: false, message: '연락처를 올바르게 입력해 주세요. (예: 010-1234-5678)' };
  if (address.length < 5) return { ok: false, message: '받으실 주소를 입력해 주세요.' };
  if (!supplyId) return { ok: false, message: '원하는 물품을 선택해 주세요.' };
  if (!Number.isInteger(qty) || qty < 1 || qty > 9999) return { ok: false, message: '수량을 1 이상의 숫자로 입력해 주세요.' };
  if (fd.get('consent') !== 'on') return { ok: false, message: '개인정보 수집 및 이용에 동의해 주세요.' };

  // 1) 남은 수량에서 먼저 차감 (부족하면 신청 불가)
  let claimed: { name: string; stock: number } | null;
  try {
    claimed = await claimSupply(supplyId, qty);
  } catch (e) {
    console.error(e);
    return { ok: false, message: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
  }
  if (!claimed) return { ok: false, message: '남은 수량이 부족하거나 신청할 수 없는 물품입니다. 위의 남은 수량을 확인해 주세요.' };

  // 2) 신청 내역 저장 (실패하면 차감을 되돌림)
  try {
    await dbInsert<Application>('applications', {
      type: 'supply',
      name,
      phone,
      region: branch,
      referrer: '',
      title: '',
      content: '',
      is_secret: true, // 관리자만 열람
      status: 'pending',
      address,
      supply_id: supplyId,
      supply_name: claimed.name,
      quantity: qty,
    });
  } catch (e) {
    console.error(e);
    await releaseSupply(supplyId, qty);
    return { ok: false, message: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
  }
  return { ok: true, message: `${claimed.name} ${qty}개 신청이 접수되었습니다. 담당자가 확인 후 보내드리겠습니다.` };
}

// ───────────── 자유게시판 (닉네임 + 비밀번호) ─────────────
export async function createFreePost(_prev: FormState, fd: FormData): Promise<FormState> {
  const board = str(fd, 'board', 20);
  if (!isCommunityBoard(board)) return { ok: false, message: '잘못된 요청입니다.' };
  if (str(fd, 'website')) redirect(`/community/${board}`);

  const author = str(fd, 'author', 20);
  const password = String(fd.get('password') ?? '');
  const title = str(fd, 'title', 100);
  const content = str(fd, 'content', 5000);

  if (author.length < 1) return { ok: false, message: '닉네임을 입력해 주세요.' };
  if (password.length < 4 || password.length > 30) return { ok: false, message: '비밀번호는 4~30자로 입력해 주세요.' };
  if (title.length < 2) return { ok: false, message: '제목을 2자 이상 입력해 주세요.' };
  if (content.length < 2) return { ok: false, message: '내용을 입력해 주세요.' };
  if (fd.get('consent') !== 'on') return { ok: false, message: '개인정보 수집 및 이용에 동의해 주세요.' };

  let id: string;
  try {
    const row = await dbInsert<Post>('posts', {
      board,
      title,
      content,
      author,
      password_hash: hashPassword(password),
      images: [],
      attachments: [],
      pinned: false,
      views: 0,
    });
    id = row.id;
  } catch (e) {
    console.error(e);
    return { ok: false, message: '저장 중 오류가 발생했습니다.' };
  }
  redirect(`/community/${board}/${id}`);
}

async function loadFreePost(id: string): Promise<Post | null> {
  const p = await dbGet<Post>('posts', id);
  return p && isCommunityBoard(p.board) ? p : null;
}

export async function updateFreePost(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = str(fd, 'id', 40);
  const password = String(fd.get('password') ?? '');
  const title = str(fd, 'title', 100);
  const content = str(fd, 'content', 5000);

  const post = await loadFreePost(id);
  if (!post) return { ok: false, message: '존재하지 않는 글입니다.' };
  if (!verifyPassword(password, post.password_hash)) return { ok: false, message: '비밀번호가 일치하지 않습니다.' };
  if (title.length < 2) return { ok: false, message: '제목을 2자 이상 입력해 주세요.' };
  if (content.length < 2) return { ok: false, message: '내용을 입력해 주세요.' };

  try {
    await dbUpdate('posts', id, { title, content });
  } catch (e) {
    console.error(e);
    return { ok: false, message: '저장 중 오류가 발생했습니다.' };
  }
  redirect(`/community/${post.board}/${id}`);
}

export async function deleteFreePost(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = str(fd, 'id', 40);
  const password = String(fd.get('password') ?? '');

  const post = await loadFreePost(id);
  if (!post) return { ok: false, message: '존재하지 않는 글입니다.' };
  if (!verifyPassword(password, post.password_hash)) return { ok: false, message: '비밀번호가 일치하지 않습니다.' };

  try {
    await dbDelete('posts', id);
  } catch (e) {
    console.error(e);
    return { ok: false, message: '삭제 중 오류가 발생했습니다.' };
  }
  redirect(`/community/${post.board}`);
}
