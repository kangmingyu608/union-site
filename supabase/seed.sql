-- ============================================================
-- (선택) 샘플 데이터 — schema.sql 실행 후, 첫 화면을 데모처럼 채우고 싶을 때만 실행하세요.
-- 실제 운영 전에는 관리자 페이지에서 지우거나 수정하면 됩니다.
-- ============================================================

-- 메인 배너 (이미지는 프로젝트에 포함된 public/mock/hero-people.png)
insert into public.banners (image_url, title, subtitle, sort_order, active) values
  ('/mock/hero-people.png', E'노동자의 권리를 지키는\n든든한 동반자', '우리는 하나가 되어 더 나은 내일을 만듭니다', 1, true),
  ('/mock/hero-people.png', E'혼자 고민하지 마세요\n함께 해결합니다', '임금체불·부당해고·산재, 지금 바로 고충상담을 신청하세요', 2, true);

-- 자주하는질문
insert into public.faqs (question, answer, sort_order) values
  ('조합 가입 자격이 어떻게 되나요?', '업종과 고용형태에 관계없이 일하는 모든 노동자가 가입할 수 있습니다. 조합가입신청 메뉴에서 신청해 주세요.', 1),
  ('조합비는 얼마인가요?', '조합비는 규약에 따라 정해지며, CMS 자동이체로 편리하게 납부할 수 있습니다. 자세한 사항은 사무실로 문의해 주세요.', 2),
  ('상담 내용은 비밀이 보장되나요?', '네. 상담 신청 시 "비밀글"로 설정하면 담당자만 내용을 확인하며, 상담 내용은 본인 동의 없이 외부에 공개되지 않습니다.', 3),
  ('산재 신청도 도와주나요?', '산재상담/지원 메뉴에서 상담을 신청하시면 신청 절차 안내와 권리구제를 도와드립니다.', 4);

-- 게시글
insert into public.posts (board, title, content, pinned, created_at) values
  ('notice', '[중요] 2027년 정기 대의원대회 개최 안내', E'정기 대의원대회를 아래와 같이 개최하오니 대의원 여러분의 많은 참석 바랍니다.\n\n일시: 추후 공지\n장소: 노동회관 대강당', true, now() - interval '1 day'),
  ('notice', '조합원 교육 프로그램 신청 안내', '2027년 상반기 조합원 교육 프로그램 신청을 받습니다.', false, now() - interval '3 day'),
  ('notice', '연말연시 사무실 운영 안내', '연말연시 휴무 일정을 안내드립니다.', false, now() - interval '5 day'),
  ('notice', '조합 홈페이지가 새롭게 개편되었습니다', '더 쉽고 편리한 홈페이지로 새롭게 찾아뵙습니다.', false, now() - interval '15 day'),
  ('press', '[성명서] 노동자의 안전한 일터를 위한 중대재해 예방 대책을 촉구한다', '일터에서 노동자가 더 이상 목숨을 잃지 않도록 실효성 있는 대책을 촉구합니다.', false, now() - interval '2 day'),
  ('press', '[보도자료] 전국노동조합, 노동환경 실태조사 결과 발표', '조합원 설문조사를 통해 노동환경 실태를 분석한 결과를 발표합니다.', false, now() - interval '9 day'),
  ('agreement', '조합 규약', '전국노동조합 규약 전문입니다. (관리자 > 게시글·자료에서 PDF/한글 파일을 첨부하세요)', false, now() - interval '40 day'),
  ('law', '근로기준법 핵심 해설', '임금, 근로시간, 휴가 등 핵심 조항을 쉽게 정리했습니다.', false, now() - interval '7 day'),
  ('education', '신규 조합원 교육 자료', '신규 조합원을 위한 기초 교육 자료입니다.', false, now() - interval '10 day');

-- 이번 달 일정 (실행한 날짜 기준, 한국 시간)
with m as (select date_trunc('month', (now() at time zone 'Asia/Seoul'))::date as d)
insert into public.events (title, start_date, end_date, color, description)
select * from (
  select '정기 운영위원회', d + 2,  d + 2,  'purple', '' from m union all
  select '조합원 교육',     d + 8,  d + 9,  'blue',   '노동법 기초 교육' from m union all
  select '단체교섭',        d + 13, d + 13, 'red',    '' from m union all
  select '지역 간담회',     d + 20, d + 21, 'green',  '' from m
) t;
