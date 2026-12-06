-- ============================================================
-- 전국노동조합 홈페이지 Supabase 스키마
-- Supabase 대시보드 → SQL Editor 에 전체를 붙여넣고 실행하세요.
--
-- 보안 구조: 모든 DB/Storage 접근은 서버(Next.js)에서 service_role 키로만 수행합니다.
-- 따라서 모든 테이블에 RLS 를 켜고 정책을 만들지 않아(= anon/authenticated 접근 전면 차단),
-- 브라우저에 노출된 anon 키로는 데이터를 읽거나 쓸 수 없습니다.
-- (신청자 개인정보·게시판 비밀번호 해시를 보호하기 위함)
-- ============================================================

create extension if not exists pgcrypto;

-- 1) 사이트 설정 (노조명, 로고, 푸터, 페이지 문구 등) : 단일 행 ----------
create table if not exists public.site_settings (
  id         int primary key default 1 check (id = 1),
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id, data) values (1, '{}'::jsonb)
on conflict (id) do nothing;

-- 2) 메인 배너 ---------------------------------------------------
create table if not exists public.banners (
  id         uuid primary key default gen_random_uuid(),
  image_url  text,
  title      text not null default '',
  subtitle   text not null default '',
  sort_order int  not null default 0,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists banners_sort_idx on public.banners (sort_order);

-- 3) 게시글 (공지/보도자료/갤러리/자료실/자유게시판 공용) ----------
--    board: notice | press | gallery | agreement | law | education | free
create table if not exists public.posts (
  id            uuid primary key default gen_random_uuid(),
  board         text not null check (board in
                  ('notice','press','gallery','agreement','law','education','free')),
  title         text not null,
  content       text not null default '',
  author        text not null default '관리자',
  password_hash text,                              -- 자유게시판(닉네임+비밀번호)용 scrypt 해시
  images        text[] not null default '{}',      -- 갤러리 다중 이미지 URL
  attachments   jsonb  not null default '[]'::jsonb, -- [{name,url,size}]
  pinned        boolean not null default false,
  views         int not null default 0,
  created_at    timestamptz not null default now()
);
create index if not exists posts_board_idx on public.posts (board, pinned desc, created_at desc);

-- 4) 자주하는질문 -------------------------------------------------
create table if not exists public.faqs (
  id         uuid primary key default gen_random_uuid(),
  question   text not null,
  answer     text not null default '',
  sort_order int  not null default 0,
  created_at timestamptz not null default now()
);

-- 5) 조합 캘린더 일정 ---------------------------------------------
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  start_date  date not null,
  end_date    date not null,
  color       text not null default 'blue',        -- navy|blue|red|green|purple|orange
  description text not null default '',
  created_at  timestamptz not null default now(),
  check (end_date >= start_date)
);
create index if not exists events_start_idx on public.events (start_date);

-- 6) 접수 내역 (조합가입신청 / 일반노무상담 / 산재상담 / 유급조합활동신청) ---
--    type: join | labor | injury | paid     status: pending(접수대기) | done(상담완료·처리완료)
create table if not exists public.applications (
  id         uuid primary key default gen_random_uuid(),
  type       text not null check (type in ('join','labor','injury','paid')),
  name       text not null,
  phone      text not null,
  region     text not null default '',             -- 소속/지역
  referrer   text not null default '',             -- 추천인 (가입신청)
  title      text not null default '',             -- 상담 제목
  content    text not null default '',             -- 상담 내용
  is_secret  boolean not null default false,       -- 비밀글 여부
  status     text not null default 'pending' check (status in ('pending','done')),
  created_at timestamptz not null default now(),
  position      text not null default '',          -- 직급 (유급조합활동신청)
  activity_date date,                              -- 활동 날짜 (유급조합활동신청)
  amount        bigint check (amount is null or amount >= 0) -- 금액(원) (유급조합활동신청)
);
create index if not exists applications_type_idx on public.applications (type, created_at desc);

-- 7) RLS: 켜고 정책은 만들지 않음 (service_role 만 접근) -----------
alter table public.site_settings enable row level security;
alter table public.banners       enable row level security;
alter table public.posts         enable row level security;
alter table public.faqs          enable row level security;
alter table public.events        enable row level security;
alter table public.applications  enable row level security;

-- 8) Storage 버킷 (배너/로고/갤러리 이미지, 자료실 첨부파일) --------
--    공개 버킷: 파일 URL 을 아는 사람은 읽기 가능 (업로드/삭제는 서버 service_role 만 가능)
insert into storage.buckets (id, name, public, file_size_limit)
values ('uploads', 'uploads', true, 26214400)  -- 25MB
on conflict (id) do nothing;
