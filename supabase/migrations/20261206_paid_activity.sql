-- ============================================================
-- [이미 운영 중인 Supabase 에 1번만 실행] 유급조합활동신청 추가
-- Supabase 대시보드 → SQL Editor → New query 에 붙여넣고 Run
-- 여러 번 실행해도 안전합니다. 기존 접수 데이터는 그대로 유지됩니다.
-- ============================================================

-- 1) 접수 유형 제한을 지우고 'paid'(유급조합활동신청)를 포함해 다시 만듦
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
  add constraint applications_type_check check (type in ('join','labor','injury','paid'));

-- 2) 유급조합활동신청 전용 칸 추가 (소속은 기존 region, 해당 내용은 기존 content 칸 사용)
alter table public.applications add column if not exists position text not null default '';  -- 직급
alter table public.applications add column if not exists activity_date date;                  -- 활동 날짜
alter table public.applications add column if not exists amount bigint;                       -- 금액(원)

alter table public.applications drop constraint if exists applications_amount_check;
alter table public.applications
  add constraint applications_amount_check check (amount is null or amount >= 0);
