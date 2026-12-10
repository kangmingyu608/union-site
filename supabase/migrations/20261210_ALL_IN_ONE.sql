-- ===== 2026-12-10 업데이트용 SQL (한 번에 실행, 여러 번 실행해도 안전) =====

-- (지난번) 유급조합활동 교육시간 칸
alter table public.applications add column if not exists edu_time text not null default '';

-- 게시판 종류 제한을 지우고 library(자료실), member(조합원게시판)를 포함해 다시 만듦
do $$
declare c record;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.posts'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%gallery%'
  loop
    execute format('alter table public.posts drop constraint %I', c.conname);
  end loop;
end $$;

alter table public.posts
  add constraint posts_board_check check (board in
    ('notice','press','gallery','agreement','law','education','free','library','member'));

-- 1) 물품 목록 (관리자가 이름과 남은 수량을 관리)
create table if not exists public.supplies (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  stock      int  not null default 0 check (stock >= 0),
  sort_order int  not null default 0,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.supplies enable row level security;  -- 서버(service_role)만 접근

-- 2) 접수 내역에 물품지원신청('supply') 허용 + 칸 추가
do $$
declare c record;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.applications'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%injury%'
  loop
    execute format('alter table public.applications drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.applications
  add constraint applications_type_check check (type in ('join','labor','injury','paid','supply'));

alter table public.applications add column if not exists address     text not null default '';  -- 주소
alter table public.applications add column if not exists supply_id   uuid;                      -- 신청 물품
alter table public.applications add column if not exists supply_name text not null default '';  -- 신청 당시 물품 이름
alter table public.applications add column if not exists quantity    int;                       -- 신청 수량

-- 3) 남은 수량이 충분할 때만 한 번에 차감 (동시 신청에도 수량이 틀어지지 않음)
create or replace function public.claim_supply(p_id uuid, p_qty int)
returns table (name text, stock int)
language sql
as $$
  update public.supplies s
     set stock = s.stock - p_qty
   where s.id = p_id and s.active and p_qty > 0 and s.stock >= p_qty
  returning s.name, s.stock;
$$;

-- 신청 저장이 실패했을 때 차감을 되돌리는 함수
create or replace function public.release_supply(p_id uuid, p_qty int)
returns void
language sql
as $$
  update public.supplies set stock = stock + p_qty where id = p_id and p_qty > 0;
$$;

-- 함수는 서버(service_role)만 실행 가능하게
revoke execute on function public.claim_supply(uuid, int) from public, anon, authenticated;
revoke execute on function public.release_supply(uuid, int) from public, anon, authenticated;
grant execute on function public.claim_supply(uuid, int) to service_role;
grant execute on function public.release_supply(uuid, int) to service_role;
