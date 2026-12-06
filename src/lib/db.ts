import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SETTINGS } from './defaults';
import { buildSeed, type MockData } from './mock-seed';
import type { Settings } from './types';

/**
 * 데이터 계층: Supabase 키가 있으면 Supabase, 없으면 로컬 Mock(JSON 파일)으로 동작합니다.
 * 모든 호출은 서버 전용입니다 (service_role 키 사용).
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const isSupabase = Boolean(SUPABASE_URL && SERVICE_KEY);

export type TableName = 'posts' | 'banners' | 'faqs' | 'events' | 'applications';

type Primitive = string | number | boolean;
export interface Query {
  where?: Record<string, Primitive | Primitive[] | undefined>;
  search?: { col: string; q: string };
  /** 날짜 범위 (events 달력용): 이 구간과 겹치는 일정만 */
  overlap?: { from: string; to: string };
  order?: [string, 'asc' | 'desc'][];
  limit?: number;
  offset?: number;
}

// ─────────────────────────── Supabase ───────────────────────────
let _sb: SupabaseClient | null = null;
export function supabase(): SupabaseClient {
  if (!_sb) {
    _sb = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return _sb;
}

// ─────────────────────────── Mock ───────────────────────────
const DATA_DIR =
  process.env.MOCK_DATA_DIR ||
  (process.env.VERCEL ? '/tmp/union-data' : path.join(process.cwd(), '.data'));
const DATA_FILE = path.join(DATA_DIR, 'mock.json');

export function mockDataDir(): string {
  return DATA_DIR;
}

const g = globalThis as unknown as { __unionMock?: MockData };

function mock(): MockData {
  if (g.__unionMock) return g.__unionMock;
  let data: MockData | null = null;
  try {
    if (fs.existsSync(DATA_FILE)) data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as MockData;
  } catch {
    data = null;
  }
  g.__unionMock = data ?? buildSeed();
  return g.__unionMock;
}

function persist() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(mock(), null, 2));
  } catch {
    /* 읽기 전용 파일시스템(Vercel 등)에서는 메모리에만 유지 */
  }
}

type Row = Record<string, unknown>;

function cmp(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b);
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a ?? '').localeCompare(String(b ?? ''));
}

function mockList(table: TableName, q: Query): { rows: Row[]; total: number } {
  let rows = [...(mock()[table] as unknown as Row[])];
  for (const [k, v] of Object.entries(q.where ?? {})) {
    if (v === undefined) continue;
    rows = rows.filter((r) => (Array.isArray(v) ? v.includes(r[k] as Primitive) : r[k] === v));
  }
  if (q.search?.q) {
    const needle = q.search.q.toLowerCase();
    rows = rows.filter((r) => String(r[q.search!.col] ?? '').toLowerCase().includes(needle));
  }
  if (q.overlap) {
    rows = rows.filter(
      (r) => String(r.start_date) <= q.overlap!.to && String(r.end_date) >= q.overlap!.from,
    );
  }
  for (const [col, dir] of [...(q.order ?? [])].reverse()) {
    rows.sort((a, b) => (dir === 'asc' ? 1 : -1) * cmp(a[col], b[col]));
  }
  const total = rows.length;
  const off = q.offset ?? 0;
  rows = rows.slice(off, q.limit !== undefined ? off + q.limit : undefined);
  return { rows, total };
}

// ─────────────────────────── 공개 API ───────────────────────────
export async function dbList<T>(table: TableName, q: Query = {}): Promise<{ rows: T[]; total: number }> {
  if (!isSupabase) {
    const r = mockList(table, q);
    return { rows: r.rows as T[], total: r.total };
  }
  let query = supabase().from(table).select('*', { count: 'exact' });
  for (const [k, v] of Object.entries(q.where ?? {})) {
    if (v === undefined) continue;
    query = Array.isArray(v) ? query.in(k, v) : query.eq(k, v);
  }
  if (q.search?.q) {
    // ilike 와일드카드 문자 제거
    const safe = q.search.q.replace(/[%_,()]/g, ' ');
    query = query.ilike(q.search.col, `%${safe}%`);
  }
  if (q.overlap) query = query.lte('start_date', q.overlap.to).gte('end_date', q.overlap.from);
  for (const [col, dir] of q.order ?? []) query = query.order(col, { ascending: dir === 'asc' });
  if (q.limit !== undefined) {
    const off = q.offset ?? 0;
    query = query.range(off, off + q.limit - 1);
  }
  const { data, error, count } = await query;
  if (error) throw new Error(`[db] ${table} 조회 실패: ${error.message}`);
  return { rows: (data ?? []) as T[], total: count ?? data?.length ?? 0 };
}

export async function dbGet<T>(table: TableName, id: string): Promise<T | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  if (!isSupabase) {
    return ((mock()[table] as unknown as Row[]).find((r) => r.id === id) as T | undefined) ?? null;
  }
  const { data, error } = await supabase().from(table).select('*').eq('id', id).maybeSingle();
  if (error) throw new Error(`[db] ${table} 조회 실패: ${error.message}`);
  return (data as T) ?? null;
}

export async function dbInsert<T extends { id: string }>(table: TableName, row: Omit<Partial<T>, 'id'>): Promise<T> {
  if (!isSupabase) {
    const full = { id: randomUUID(), created_at: new Date().toISOString(), ...row } as unknown as Row;
    (mock()[table] as unknown as Row[]).push(full);
    persist();
    return full as unknown as T;
  }
  const { data, error } = await supabase().from(table).insert(row as Record<string, unknown>).select('*').single();
  if (error) throw new Error(`[db] ${table} 저장 실패: ${error.message}`);
  return data as T;
}

export async function dbUpdate(table: TableName, id: string, patch: Record<string, unknown>): Promise<void> {
  if (!isSupabase) {
    const target = (mock()[table] as unknown as Row[]).find((r) => r.id === id);
    if (target) Object.assign(target, patch);
    persist();
    return;
  }
  const { error } = await supabase().from(table).update(patch).eq('id', id);
  if (error) throw new Error(`[db] ${table} 수정 실패: ${error.message}`);
}

export async function dbDelete(table: TableName, id: string): Promise<void> {
  if (!isSupabase) {
    const arr = mock()[table] as unknown as Row[];
    const i = arr.findIndex((r) => r.id === id);
    if (i >= 0) arr.splice(i, 1);
    persist();
    return;
  }
  const { error } = await supabase().from(table).delete().eq('id', id);
  if (error) throw new Error(`[db] ${table} 삭제 실패: ${error.message}`);
}

export async function dbIncrementViews(id: string, current: number): Promise<void> {
  try {
    await dbUpdate('posts', id, { views: current + 1 });
  } catch {
    /* 조회수 실패는 무시 */
  }
}

// ─────────────────────────── 사이트 설정 ───────────────────────────
function mergeSettings(raw: Partial<Settings> | null | undefined): Settings {
  const s = { ...DEFAULT_SETTINGS, ...(raw ?? {}) };
  const qm = Array.isArray(raw?.quickMenus) ? raw!.quickMenus : [];
  s.quickMenus = DEFAULT_SETTINGS.quickMenus.map((d, i) => ({ ...d, ...(qm[i] ?? {}) }));
  return s;
}

export async function getSettings(): Promise<Settings> {
  try {
    if (!isSupabase) return mergeSettings(mock().settings);
    const { data, error } = await supabase().from('site_settings').select('data').eq('id', 1).maybeSingle();
    if (error) throw error;
    return mergeSettings(data?.data as Partial<Settings> | undefined);
  } catch (e) {
    console.error('[db] 설정 조회 실패, 기본값 사용:', e);
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: Settings): Promise<void> {
  if (!isSupabase) {
    mock().settings = settings;
    persist();
    return;
  }
  const { error } = await supabase()
    .from('site_settings')
    .upsert({ id: 1, data: settings, updated_at: new Date().toISOString() });
  if (error) throw new Error(`[db] 설정 저장 실패: ${error.message}`);
}
