import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { cookies, headers } from 'next/headers';

// ───────────── 게시판 비밀번호 (닉네임+비밀번호 방식) ─────────────
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 32).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored?: string | null): boolean {
  if (!stored) return false;
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, 'hex');
  const b = scryptSync(password, salt, 32);
  return a.length === b.length && timingSafeEqual(a, b);
}

// ───────────── 관리자 인증 ─────────────
const COOKIE = 'admin_session';
const SESSION_MS = 1000 * 60 * 60 * 8; // 8시간

function adminPassword(): string | null {
  const p = process.env.ADMIN_PASSWORD;
  if (p) return p;
  if (process.env.NODE_ENV !== 'production') return 'admin1234'; // 개발용 임시 비밀번호
  return null; // 운영에서 미설정이면 로그인 불가
}

export function adminConfigured(): boolean {
  return adminPassword() !== null;
}

export function usingDevPassword(): boolean {
  return !process.env.ADMIN_PASSWORD && process.env.NODE_ENV !== 'production';
}

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || `derived:${adminPassword() ?? ''}`;
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

// 로그인 무차별 대입 방지 (인스턴스 메모리 기준의 간단한 제한)
const attempts = new Map<string, { count: number; until: number }>();

async function clientKey(): Promise<string> {
  const h = await headers();
  return (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'local';
}

export async function tryLogin(password: string): Promise<{ ok: boolean; message?: string }> {
  const expected = adminPassword();
  if (!expected) return { ok: false, message: '서버에 ADMIN_PASSWORD 환경변수가 설정되지 않았습니다.' };

  const key = await clientKey();
  const rec = attempts.get(key);
  if (rec && rec.until > Date.now() && rec.count >= 5) {
    return { ok: false, message: '로그인 시도가 너무 많습니다. 10분 후 다시 시도해 주세요.' };
  }

  if (!safeEqual(password, expected)) {
    const next = { count: (rec && rec.until > Date.now() ? rec.count : 0) + 1, until: Date.now() + 10 * 60 * 1000 };
    attempts.set(key, next);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: false, message: '비밀번호가 올바르지 않습니다.' };
  }

  attempts.delete(key);
  const exp = String(Date.now() + SESSION_MS);
  const jar = await cookies();
  jar.set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MS / 1000,
  });
  return { ok: true };
}

export async function logout(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  if (!adminPassword()) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error('관리자 인증이 필요합니다.');
}
