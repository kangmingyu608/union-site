-- ============================================================
-- [이미 운영 중인 Supabase 에 1번만 실행] 자료실 게시판·조합원게시판 추가
-- 여러 번 실행해도 안전합니다. 기존 게시글은 그대로 유지됩니다.
-- ============================================================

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
