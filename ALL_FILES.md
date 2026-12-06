# 전국노동조합 홈페이지 — 전체 파일 코드

각 제목의 경로 그대로 폴더와 파일을 만들고 코드 블록 내용을 붙여넣으면 됩니다. (압축 파일 union-site.zip 을 풀면 같은 결과입니다)

포함되지 않은 파일: `public/mock/hero-people.png`(기본 배너 이미지 — zip 안에 있음, 없으면 관리자에서 배너 이미지를 올리면 됨), `package-lock.json`(`npm install` 시 자동 생성).


## 파일 목록 (75개)

- `.env.example`
- `.gitignore`
- `README.md`
- `next.config.ts`
- `package.json`
- `postcss.config.mjs`
- `tailwind.config.ts`
- `tsconfig.json`
- `supabase/schema.sql`
- `supabase/seed.sql`
- `public/mock/sample.txt`
- `public/robots.txt`
- `src/app/(site)/about/faq/page.tsx`
- `src/app/(site)/about/greeting/page.tsx`
- `src/app/(site)/about/intro/page.tsx`
- `src/app/(site)/about/location/page.tsx`
- `src/app/(site)/archive/[cat]/page.tsx`
- `src/app/(site)/community/free/[id]/edit/page.tsx`
- `src/app/(site)/community/free/[id]/page.tsx`
- `src/app/(site)/community/free/new/page.tsx`
- `src/app/(site)/community/free/page.tsx`
- `src/app/(site)/counsel/[kind]/page.tsx`
- `src/app/(site)/join/apply/page.tsx`
- `src/app/(site)/join/benefits/page.tsx`
- `src/app/(site)/layout.tsx`
- `src/app/(site)/news/[board]/[id]/page.tsx`
- `src/app/(site)/news/[board]/page.tsx`
- `src/app/(site)/news/calendar/page.tsx`
- `src/app/(site)/news/gallery/[id]/page.tsx`
- `src/app/(site)/news/gallery/page.tsx`
- `src/app/(site)/not-found.tsx`
- `src/app/(site)/page.tsx`
- `src/app/admin/actions.ts`
- `src/app/admin/applications/export/route.ts`
- `src/app/admin/applications/page.tsx`
- `src/app/admin/banners/page.tsx`
- `src/app/admin/events/page.tsx`
- `src/app/admin/faq/page.tsx`
- `src/app/admin/layout.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/posts/edit/page.tsx`
- `src/app/admin/posts/page.tsx`
- `src/app/admin/settings/page.tsx`
- `src/app/api/files/[name]/route.ts`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/ApplicationForm.tsx`
- `src/components/AttachmentList.tsx`
- `src/components/DeleteForm.tsx`
- `src/components/Footer.tsx`
- `src/components/FreePostForm.tsx`
- `src/components/HeroSlider.tsx`
- `src/components/MonthCalendar.tsx`
- `src/components/PageHeader.tsx`
- `src/components/Pagination.tsx`
- `src/components/SearchBar.tsx`
- `src/components/Sidebar.tsx`
- `src/components/SubmitButton.tsx`
- `src/components/Thumb.tsx`
- `src/components/admin/AdminNav.tsx`
- `src/components/admin/ConfirmButton.tsx`
- `src/components/admin/FileInput.tsx`
- `src/components/admin/LoginForm.tsx`
- `src/components/admin/ui.tsx`
- `src/lib/actions.ts`
- `src/lib/auth.ts`
- `src/lib/date.ts`
- `src/lib/db.ts`
- `src/lib/defaults.ts`
- `src/lib/mock-seed.ts`
- `src/lib/nav.ts`
- `src/lib/storage.ts`
- `src/lib/types.ts`
- `src/lib/ui.ts`
- `src/lib/utils.ts`


---

## `.env.example`

```ini
# ── 관리자 ─────────────────────────────────────────────
# /admin 접속 비밀번호 (운영 환경에서는 반드시 설정. 미설정 시 운영 환경에서 로그인이 막힙니다)
# 개발 환경(npm run dev)에서 비워두면 임시 비밀번호 "admin1234" 가 사용됩니다.
ADMIN_PASSWORD=
# 관리자 로그인 쿠키 서명용 임의 문자열 (32자 이상 권장). 비우면 ADMIN_PASSWORD 에서 파생
ADMIN_SESSION_SECRET=

# ── Supabase (비워두면 로컬 Mock 모드로 동작) ─────────────
# Project Settings → API 에서 확인
NEXT_PUBLIC_SUPABASE_URL=
# service_role 키: 서버에서만 사용됩니다. 절대 NEXT_PUBLIC_ 접두사를 붙이지 마세요.
SUPABASE_SERVICE_ROLE_KEY=
# Storage 버킷 이름 (schema.sql 이 'uploads' 버킷을 만들어 줍니다)
SUPABASE_STORAGE_BUCKET=uploads
```


---

## `.gitignore`

```
node_modules
.next
out
.env
.env.local
.env.*.local
# 로컬 Mock 모드 데이터/업로드
.data
*.tsbuildinfo
next-env.d.ts
.vercel
```


---

## `README.md`

````markdown
# 전국노동조합 홈페이지 (Next.js + Supabase)

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lucide Icons · Supabase(DB + Storage) · Vercel 배포용

- Supabase 키가 없으면 **로컬 Mock 모드**로 바로 실행됩니다 (샘플 데이터 자동 생성, `.data/` 폴더에 저장).
- Supabase 키를 넣으면 관리자에서 올린 배너·게시글·첨부파일·일정·접수 내역이 **Supabase DB와 Storage에 저장**되고 사용자 화면에 바로 반영됩니다.

---

## 1. Windows PC에서 실행하기

1. [Node.js LTS](https://nodejs.org) (20 이상) 설치
2. 압축을 푼 `union-site` 폴더에서 주소창에 `cmd` 입력 → Enter (또는 VS Code 터미널)
3. 아래 명령 실행

```bat
npm install
copy .env.example .env.local
npm run dev
```

4. 브라우저에서 http://localhost:3000 열기
   - 관리자: http://localhost:3000/admin
   - `.env.local` 의 `ADMIN_PASSWORD` 를 비워두면 개발 모드 임시 비밀번호 `admin1234`
   - Mock 모드 자유게시판 샘플 글 비밀번호: `1234`

## 2. Supabase 연결

1. https://supabase.com 에서 새 프로젝트 생성
2. 왼쪽 **SQL Editor → New query** 에 `supabase/schema.sql` 전체를 붙여넣고 **Run**
   - 테이블 6개 + 보안(RLS) + 파일 저장소(Storage 버킷 `uploads`)가 만들어집니다.
3. (선택) 같은 방법으로 `supabase/seed.sql` 실행 → 배너·FAQ·공지·일정 샘플이 들어갑니다.
4. **Project Settings → API** 에서 값을 복사해 `.env.local` 에 입력

```ini
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # service_role 키 (또는 새 형식의 sb_secret_... 키)
SUPABASE_STORAGE_BUCKET=uploads
ADMIN_PASSWORD=추측하기-어려운-긴-비밀번호
ADMIN_SESSION_SECRET=아무-글자나-32자-이상-길게
```

5. `npm run dev` 를 다시 실행 → `/admin` 대시보드 위쪽에 **"Supabase 연동 모드"** 가 보이면 성공

## 3. GitHub + Vercel 배포

1. GitHub 에 새 저장소를 만들고 이 폴더를 올립니다 (`.env.local` 은 `.gitignore` 로 자동 제외).
2. https://vercel.com → **Add New → Project** → 저장소 Import
3. **Environment Variables** 에 위 5개 값을 그대로 등록 → **Deploy**
4. 이후 GitHub 에 push 할 때마다 자동 배포됩니다.

> 운영 환경에서 `ADMIN_PASSWORD` 가 없으면 관리자 로그인이 **막힙니다** (임시 비밀번호는 개발 모드에서만 동작).
> Vercel 에서 Supabase 없이 배포하면 Mock 데이터가 저장되지 않습니다. 배포 전 반드시 Supabase 를 연결하세요.

## 관리자 비밀번호를 왜 `NEXT_PUBLIC_` 로 하지 않나요?

`NEXT_PUBLIC_` 로 시작하는 환경 변수는 빌드할 때 **브라우저로 보내는 자바스크립트에 그대로 들어갑니다.**
누구나 개발자 도구에서 비밀번호를 볼 수 있으므로, 이 프로젝트는 `ADMIN_PASSWORD`(서버 전용)로 **서버에서 검증**합니다.

- 로그인 성공 시 서버가 서명한 쿠키(8시간)를 발급하고, 모든 관리자 페이지·저장 동작·CSV 다운로드가 매번 이 쿠키를 서버에서 다시 확인합니다.
- 로그인 5회 실패 시 10분간 차단됩니다.
- 같은 이유로 `SUPABASE_SERVICE_ROLE_KEY` 에도 절대 `NEXT_PUBLIC_` 를 붙이지 마세요.

## 파일 업로드 용량

Vercel 은 요청 한 번에 약 **4.5MB** 까지만 받습니다. 그래서:

- 배너·갤러리·로고 사진은 올리기 전에 브라우저에서 자동으로 줄입니다 (긴 변 1400~1600px).
- 한 번 저장할 때 파일 합계가 4MB 를 넘으면 선택 단계에서 안내하고 막습니다. 큰 PDF/한글 파일이 여러 개면 나눠서 저장하세요.
- 4MB 보다 큰 **단일 파일**(대용량 PDF 등)은 Vercel 에서는 올릴 수 없습니다. 필요하면 Supabase 대시보드 Storage 에 직접 올린 뒤 링크를 본문에 붙이거나, 브라우저→Storage 직접 업로드 방식으로 확장해야 합니다.

## 폴더 구조

```
supabase/schema.sql          ← Supabase SQL Editor 에서 실행 (필수)
supabase/seed.sql            ← 샘플 데이터 (선택)
public/mock/                 ← 기본 배너 이미지, 샘플 첨부파일
src/
  app/
    layout.tsx, globals.css
    (site)/                  ← 일반 사용자 화면 (좌측 아코디언 사이드바)
      page.tsx               메인: 히어로 슬라이드 + 퀵메뉴 3개 + 4단 위젯
      about/{intro,greeting,faq,location}
      join/{benefits,apply}
      news/[board] (notice|press) + /[id], news/gallery(+/[id]), news/calendar
      archive/[cat] (agreement|law|education)   첨부파일 다운로드
      counsel/[kind] (labor|injury)             비밀글 상담 신청
      community/free(+/new, /[id], /[id]/edit)  닉네임+비밀번호 게시판
    admin/                   ← /admin 관리자 (비밀번호 인증)
      page.tsx               대시보드
      banners · settings · posts(+/edit) · faq · events · applications(+/export → CSV)
      actions.ts             관리자 저장 동작 (매번 인증 확인)
    api/files/[name]         Mock 모드 업로드 파일 제공
  components/                사이드바, 히어로, 달력, 폼, admin/*
  lib/
    db.ts                    Supabase ↔ Mock 자동 전환 데이터 계층
    storage.ts               Supabase Storage ↔ 로컬 업로드
    auth.ts                  관리자 세션 쿠키, 게시판 비밀번호 해시(scrypt)
    actions.ts               공개 폼 (가입/상담 접수, 자유게시판)
```

## 기타

- 오시는길 지도: 관리자 > 사이트 설정에 Google 지도 "지도 퍼가기" 의 `src` 주소를 넣으면 실제 지도가 나옵니다. 비워두면 약도 그림과 네이버 지도 링크가 보입니다.
- 기본 로고는 임시 마크입니다. 관리자 > 사이트 설정에서 실제 로고를 올리세요.
- 사용자 화면에는 관리자 링크가 없습니다. `/admin` 주소로 직접 들어가야 하며, 검색엔진 노출도 막아 두었습니다 (`robots.txt`).
````


---

## `next.config.ts`

```ts
import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  experimental: {
    // 관리자 파일 업로드(자료실 첨부, 갤러리 다중 이미지)용
    // Vercel 서버리스 함수의 요청 본문 한도(약 4.5MB)가 별도로 적용됩니다. README 참고.
    serverActions: { bodySizeLimit: '25mb' },
  },
};

export default config;
```


---

## `package.json`

```json
{
  "name": "union-site",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.47.0",
    "lucide-react": "^0.469.0",
    "next": "^15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.6.0"
  }
}
```


---

## `postcss.config.mjs`

```js
const config = {
  plugins: { tailwindcss: {}, autoprefixer: {} },
};

export default config;
```


---

## `tailwind.config.ts`

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F294A',
          950: '#0A1B33',
          900: '#0F294A',
          800: '#143560',
          700: '#1B4579',
          600: '#235396',
          500: '#2B62B0',
          300: '#8FB0DC',
          100: '#E3ECF7',
          50: '#F3F6FB',
        },
        cream: '#F8EEE2',
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Malgun Gothic',
          'Noto Sans KR',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 2px 10px rgba(15, 41, 74, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
```


---

## `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```


---

## `supabase/schema.sql`

```sql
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

-- 6) 접수 내역 (조합가입신청 / 일반노무상담 / 산재상담) -------------
--    type: join | labor | injury     status: pending(접수대기) | done(상담완료)
create table if not exists public.applications (
  id         uuid primary key default gen_random_uuid(),
  type       text not null check (type in ('join','labor','injury')),
  name       text not null,
  phone      text not null,
  region     text not null default '',             -- 소속/지역
  referrer   text not null default '',             -- 추천인 (가입신청)
  title      text not null default '',             -- 상담 제목
  content    text not null default '',             -- 상담 내용
  is_secret  boolean not null default false,       -- 비밀글 여부
  status     text not null default 'pending' check (status in ('pending','done')),
  created_at timestamptz not null default now()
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
```


---

## `supabase/seed.sql`

```sql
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
```


---

## `public/mock/sample.txt`

```text
조합 자료실 샘플 첨부파일입니다.
관리자 페이지에서 PDF, 한글(HWP) 등 실제 파일을 업로드할 수 있습니다.
```


---

## `public/robots.txt`

```text
User-agent: *
Disallow: /admin
```


---

## `src/app/(site)/about/faq/page.tsx`

```tsx
import type { Metadata } from 'next';
import { ChevronDown } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbList } from '@/lib/db';
import type { Faq } from '@/lib/types';

export const metadata: Metadata = { title: '자주하는질문' };

export default async function FaqPage() {
  const { rows } = await dbList<Faq>('faqs', { order: [['sort_order', 'asc'], ['created_at', 'asc']] });
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="자주하는질문(FAQ)" desc="자주 문의하시는 내용을 모았습니다. 원하는 답을 찾지 못하셨다면 고충상담을 이용해 주세요." />
      <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {rows.length === 0 && <p className="py-12 text-center text-slate-400">등록된 질문이 없습니다.</p>}
        {rows.map((f) => (
          <details key={f.id} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 py-4 pr-1 [&::-webkit-details-marker]:hidden">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">Q</span>
              <span className="flex-1 font-semibold text-slate-900">{f.question}</span>
              <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="mb-4 flex gap-3 rounded-xl bg-slate-50 p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-500 text-sm font-bold text-white">A</span>
              <p className="prose-ko !leading-7">{f.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/about/greeting/page.tsx`

```tsx
import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '위원장인사말' };

export default async function GreetingPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="위원장인사말" />
      <div className="prose-ko mt-8">{s.greetingText}</div>
      <p className="mt-10 text-right text-slate-700">
        {s.chairmanTitle}
        <span className="ml-3 text-xl font-extrabold text-navy">{s.chairmanName}</span>
      </p>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/about/intro/page.tsx`

```tsx
import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '노조소개' };

export default async function IntroPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="노조소개" />
      <div className="mt-8 rounded-2xl bg-navy-50 p-6 md:p-8">
        <p className="text-sm font-bold text-navy-500">{s.unionName}</p>
        <p className="mt-1 text-xl font-extrabold text-navy md:text-2xl">노동자의 권리를 지키는 든든한 동반자</p>
      </div>
      <div className="prose-ko mt-8">{s.introText}</div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/about/location/page.tsx`

```tsx
import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone, Printer } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '오시는길' };

export default async function LocationPage() {
  const s = await getSettings();
  // Google/Naver 지도 임베드 주소 중 https 만 허용
  const map = /^https:\/\//.test(s.mapEmbedUrl) ? s.mapEmbedUrl : '';

  const rows = [
    { icon: MapPin, label: '주소', value: s.footerAddress },
    { icon: Phone, label: '전화', value: s.footerPhone, href: `tel:${s.footerPhone.replace(/[^0-9+]/g, '')}` },
    { icon: Printer, label: '팩스', value: s.footerFax },
    { icon: Mail, label: '이메일', value: s.footerEmail, href: `mailto:${s.footerEmail}` },
    { icon: Clock, label: '운영시간', value: s.workHours },
  ].filter((r) => r.value);

  return (
    <PageContainer>
      <PageHeader section="노동조합소개" title="오시는길" />
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-[#e8eef5] ring-1 ring-slate-200">
        {map ? (
          <iframe src={map} title="오시는 길 지도" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        ) : (
          <>
            {/* 지도 임베드 주소가 없을 때 보여주는 약도 그림 */}
            <svg viewBox="0 0 640 360" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="640" height="360" fill="#e8eef5" />
              <path d="M0 250 C160 230 260 290 400 260 S580 200 640 220 V360 H0Z" fill="#cfe1f2" />
              {[90, 200, 330, 470, 560].map((x) => (
                <rect key={x} x={x} y="0" width="14" height="360" fill="#fff" />
              ))}
              {[70, 160, 300].map((y) => (
                <rect key={y} x="0" y={y} width="640" height="12" fill="#fff" />
              ))}
              <rect x="330" y="0" width="22" height="360" fill="#fbe7b5" />
              <rect x="0" y="160" width="640" height="18" fill="#fbe7b5" />
              {[
                [110, 90, 80, 60],
                [220, 20, 90, 40],
                [380, 90, 70, 60],
                [490, 190, 60, 90],
                [110, 190, 70, 90],
                [220, 190, 90, 50],
              ].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#d8dee8" />
              ))}
              <g transform="translate(341 150)">
                <circle r="30" fill="#0F294A" opacity=".12" />
                <path d="M0 8c-9-10-14-17-14-24a14 14 0 0 1 28 0c0 7-5 14-14 24Z" fill="#0F294A" />
                <circle cy="-16" r="5" fill="#fff" />
              </g>
            </svg>
            <a
              href={`https://map.naver.com/p/search/${encodeURIComponent(s.footerAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow hover:bg-white"
            >
              <MapPin className="h-3.5 w-3.5" /> 네이버 지도에서 보기
            </a>
          </>
        )}
      </div>

      <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
        {rows.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex gap-4 py-3.5">
            <dt className="flex w-24 shrink-0 items-center gap-2 text-sm font-semibold text-slate-500">
              <Icon className="h-4 w-4" /> {label}
            </dt>
            <dd className="text-slate-800">
              {href ? (
                <a href={href} className="hover:text-navy-500 hover:underline">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>

      {s.directionsText && (
        <div className="mt-8">
          <h2 className="mb-2 text-lg font-bold text-navy">교통편 안내</h2>
          <p className="prose-ko">{s.directionsText}</p>
        </div>
      )}
    </PageContainer>
  );
}
```


---

## `src/app/(site)/archive/[cat]/page.tsx`

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AttachmentList from '@/components/AttachmentList';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

const PAGE_SIZE = 10;
const CATS = ['agreement', 'law', 'education'];

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  return { title: BOARD_LABEL[(await params).cat as Board] ?? '자료실' };
}

export default async function ArchivePage({
  params,
  searchParams,
}: {
  params: Promise<{ cat: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { cat } = await params;
  if (!CATS.includes(cat)) notFound();
  const sp = await searchParams;
  const page = toInt(sp.page);
  const q = sp.q?.trim().slice(0, 50);

  const { rows, total } = await dbList<Post>('posts', {
    where: { board: cat },
    search: q ? { col: 'title', q } : undefined,
    order: [['pinned', 'desc'], ['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  return (
    <PageContainer>
      <PageHeader section="자료실" title={BOARD_LABEL[cat as Board]} />
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          전체 <b className="text-navy">{total}</b>건
        </p>
        <SearchBar q={q} action={`/archive/${cat}`} />
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 자료가 없습니다.</li>}
        {rows.map((p) => (
          <li key={p.id} className="px-2 py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 md:text-lg">{p.title}</h2>
              <time className="text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </div>
            {p.content && <p className="mt-1.5 line-clamp-3 whitespace-pre-line text-sm leading-6 text-slate-600">{p.content}</p>}
            <div className="mt-3">
              <AttachmentList items={p.attachments} />
            </div>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath={`/archive/${cat}`} query={{ q }} />
    </PageContainer>
  );
}
```


---

## `src/app/(site)/community/free/[id]/edit/page.tsx`

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FreePostForm from '@/components/FreePostForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbGet } from '@/lib/db';
import type { Post } from '@/lib/types';

export const metadata: Metadata = { title: '글 수정' };

export default async function EditFreePostPage({ params }: { params: Promise<{ id: string }> }) {
  const post = await dbGet<Post>('posts', (await params).id);
  if (!post || post.board !== 'free') notFound();
  // password_hash 는 클라이언트 컴포넌트로 넘기지 않고 필요한 필드만 전달
  const safe = { id: post.id, author: post.author, title: post.title, content: post.content };
  return (
    <PageContainer>
      <PageHeader section="참여마당" title="글 수정" desc="글 작성 시 입력한 비밀번호가 일치해야 수정됩니다." />
      <div className="mt-8">
        <FreePostForm mode="edit" post={safe} />
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/community/free/[id]/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List, Pencil } from 'lucide-react';
import DeleteForm from '@/components/DeleteForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbGet, dbIncrementViews } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import type { Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await dbGet<Post>('posts', (await params).id);
  return { title: p?.title ?? '자유게시판' };
}

export default async function FreePostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== 'free') notFound();
  await dbIncrementViews(post.id, post.views);

  return (
    <PageContainer>
      <PageHeader section="참여마당" title="자유게시판" />
      <article className="mt-6">
        <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">{post.title}</h2>
        <p className="mt-2 flex flex-wrap gap-x-3 border-b border-slate-200 pb-4 text-sm text-slate-500">
          <span className="font-medium text-slate-700">{post.author}</span>
          <time>{formatDateTime(post.created_at)}</time>
          <span>조회 {post.views + 1}</span>
        </p>
        <div className="prose-ko min-h-40 py-8">{post.content}</div>
      </article>
      <div className="flex flex-wrap items-start justify-between gap-3 border-t border-slate-200 pt-6">
        <Link href="/community/free" className="btn-outline">
          <List className="h-4 w-4" /> 목록
        </Link>
        <div className="flex flex-wrap items-start gap-2">
          <Link href={`/community/free/${post.id}/edit`} className="btn-outline">
            <Pencil className="h-4 w-4" /> 수정
          </Link>
          <DeleteForm id={post.id} />
        </div>
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/community/free/new/page.tsx`

```tsx
import type { Metadata } from 'next';
import FreePostForm from '@/components/FreePostForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';

export const metadata: Metadata = { title: '자유게시판 글쓰기' };

export default function NewFreePostPage() {
  return (
    <PageContainer>
      <PageHeader section="참여마당" title="글쓰기" />
      <div className="mt-8">
        <FreePostForm mode="create" />
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/community/free/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { PenLine } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

export const metadata: Metadata = { title: '자유게시판' };
const PAGE_SIZE = 15;

export default async function FreeBoardPage({ searchParams }: { searchParams: Promise<{ page?: string; q?: string }> }) {
  const sp = await searchParams;
  const page = toInt(sp.page);
  const q = sp.q?.trim().slice(0, 50);
  const offset = (page - 1) * PAGE_SIZE;

  const { rows, total } = await dbList<Post>('posts', {
    where: { board: 'free' },
    search: q ? { col: 'title', q } : undefined,
    order: [['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset,
  });

  return (
    <PageContainer>
      <PageHeader section="참여마당" title="자유게시판" desc="조합원과 방문자 누구나 자유롭게 의견을 나눌 수 있습니다. 로그인 없이 닉네임과 비밀번호만으로 글을 쓰고 수정·삭제할 수 있습니다." />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <SearchBar q={q} action="/community/free" />
        <Link href="/community/free/new" className="btn-primary">
          <PenLine className="h-4 w-4" /> 글쓰기
        </Link>
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 글이 없습니다.</li>}
        {rows.map((p, i) => (
          <li key={p.id}>
            <Link href={`/community/free/${p.id}`} className="flex items-center gap-3 px-2 py-3.5 hover:bg-navy-50">
              <span className="hidden w-10 shrink-0 text-center text-sm text-slate-400 sm:block">{total - offset - i}</span>
              <span className="min-w-0 flex-1 truncate font-medium text-slate-900">{p.title}</span>
              <span className="hidden w-24 shrink-0 truncate text-sm text-slate-600 sm:block">{p.author}</span>
              <time className="shrink-0 text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath="/community/free" query={{ q }} />
    </PageContainer>
  );
}
```


---

## `src/app/(site)/counsel/[kind]/page.tsx`

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Lock } from 'lucide-react';
import ApplicationForm from '@/components/ApplicationForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbList, getSettings } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { APPLICATION_LABEL, type Application, type ApplicationType } from '@/lib/types';
import { cn } from '@/lib/utils';

const KINDS = ['labor', 'injury'];
const DESC: Record<string, string> = {
  labor: '임금체불, 부당해고, 직장 내 괴롭힘 등 일터의 고충을 남겨주세요. 담당자가 확인 후 연락드립니다.',
  injury: '업무 중 사고·질병으로 어려움을 겪고 계신가요? 산재 신청 절차 안내와 권리구제를 도와드립니다.',
};

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }): Promise<Metadata> {
  return { title: APPLICATION_LABEL[(await params).kind as ApplicationType] ?? '고충상담' };
}

const mask = (name: string) => (name.length <= 1 ? name : name[0] + '○'.repeat(name.length - 1));

export default async function CounselPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.includes(kind)) notFound();

  const [s, recent] = await Promise.all([
    getSettings(),
    dbList<Application>('applications', { where: { type: kind }, order: [['created_at', 'desc']], limit: 8 }),
  ]);

  return (
    <PageContainer>
      <PageHeader section="고충상담" title={APPLICATION_LABEL[kind as ApplicationType]} desc={DESC[kind]} />

      <div className="mt-6 rounded-xl bg-navy-50 p-4 text-sm text-slate-700">
        전화 상담: <b className="text-navy">{s.sidebarPhone}</b> · {s.workHours}
      </div>

      <div className="mt-8">
        <ApplicationForm type={kind as ApplicationType} />
      </div>

      <h2 className="mb-3 mt-14 text-lg font-bold text-navy">최근 상담 접수 현황</h2>
      <ul className="divide-y divide-slate-200 border-y-2 border-navy text-sm">
        {recent.rows.length === 0 && <li className="py-8 text-center text-slate-400">접수 내역이 없습니다.</li>}
        {recent.rows.map((a) => (
          <li key={a.id} className="flex items-center gap-3 px-2 py-3.5">
            <span className="min-w-0 flex-1 truncate">
              {a.is_secret ? (
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Lock className="h-3.5 w-3.5" /> 비밀글입니다.
                </span>
              ) : (
                <span className="font-medium text-slate-800">{a.title}</span>
              )}
            </span>
            <span className="hidden text-slate-500 sm:block">{mask(a.name)}</span>
            <time className="text-slate-400">{formatDate(a.created_at)}</time>
            <span
              className={cn(
                'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                a.status === 'done' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
              )}
            >
              {a.status === 'done' ? '상담완료' : '접수대기'}
            </span>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/join/apply/page.tsx`

```tsx
import type { Metadata } from 'next';
import ApplicationForm from '@/components/ApplicationForm';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';
import { safeHref } from '@/lib/utils';

export const metadata: Metadata = { title: '조합가입신청' };

export default async function ApplyPage() {
  const s = await getSettings();
  return (
    <PageContainer>
      <PageHeader
        section="조합가입안내"
        title="조합가입신청"
        desc="아래 내용을 작성해 제출하시면 담당자가 확인 후 연락드립니다. 조합비 납부는 CMS 자동이체 버튼으로 신청하실 수 있습니다."
      />
      <div className="mt-8">
        <ApplicationForm type="join" cmsUrl={safeHref(s.cmsUrl)} cmsLabel={s.cmsLabel} />
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/join/benefits/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '가입혜택안내' };

export default async function BenefitsPage() {
  const s = await getSettings();
  // 관리자에서 "제목|설명" 형식으로 한 줄씩 입력
  const items = s.benefitsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [title, ...rest] = l.split('|');
      return { title: title.trim(), desc: rest.join('|').trim() };
    });

  return (
    <PageContainer>
      <PageHeader section="조합가입안내" title="가입혜택안내" desc="조합원이 되시면 다음과 같은 혜택과 지원을 받으실 수 있습니다." />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((b) => (
          <div key={b.title} className="card flex gap-3 p-5">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-navy-500" />
            <div>
              <h2 className="font-bold text-slate-900">{b.title}</h2>
              {b.desc && <p className="mt-1 text-sm leading-6 text-slate-600">{b.desc}</p>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/join/apply" className="btn-primary px-10 py-3.5 text-base">
          조합 가입 신청하기
        </Link>
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/layout.tsx`

```tsx
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import { getSettings } from '@/lib/db';

// 관리자 수정이 즉시 반영되도록 모든 공개 페이지를 동적 렌더링
export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <div className="min-h-screen bg-white">
      <Sidebar
        unionName={s.unionName}
        logoUrl={s.logoUrl}
        noticeTitle={s.sidebarNoticeTitle}
        phone={s.sidebarPhone}
        noticeText={s.sidebarNoticeText}
      />
      <div className="flex min-h-screen flex-col pt-14 lg:ml-72 lg:pt-0">
        <main className="flex-1">{children}</main>
        <Footer s={s} />
      </div>
    </div>
  );
}
```


---

## `src/app/(site)/news/[board]/[id]/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List } from 'lucide-react';
import AttachmentList from '@/components/AttachmentList';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbGet, dbIncrementViews } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ board: string; id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = await dbGet<Post>('posts', id);
  return { title: p?.title ?? '게시글' };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ board: string; id: string }> }) {
  const { board, id } = await params;
  if (board !== 'notice' && board !== 'press') notFound();
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== board) notFound();
  await dbIncrementViews(post.id, post.views);

  return (
    <PageContainer>
      <PageHeader section="소식마당" title={BOARD_LABEL[board as Board]} />
      <article className="mt-6">
        <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">{post.title}</h2>
        <p className="mt-2 flex gap-3 border-b border-slate-200 pb-4 text-sm text-slate-500">
          <span>{post.author}</span>
          <time>{formatDate(post.created_at)}</time>
          <span>조회 {post.views + 1}</span>
        </p>
        <div className="prose-ko min-h-40 py-8">{post.content}</div>
        {post.images?.length > 0 && (
          <div className="mb-8 space-y-3">
            {post.images.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="max-w-full rounded-lg" loading="lazy" />
            ))}
          </div>
        )}
        {post.attachments?.length > 0 && (
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="mb-2 text-sm font-bold text-slate-700">첨부파일</p>
            <AttachmentList items={post.attachments} />
          </div>
        )}
      </article>
      <div className="mt-8 flex justify-center border-t border-slate-200 pt-6">
        <Link href={`/news/${board}`} className="btn-outline px-8">
          <List className="h-4 w-4" /> 목록
        </Link>
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/news/[board]/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Paperclip, Pin } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import SearchBar from '@/components/SearchBar';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

const PAGE_SIZE = 10;
const BOARDS = ['notice', 'press'] as const;

export async function generateMetadata({ params }: { params: Promise<{ board: string }> }): Promise<Metadata> {
  const { board } = await params;
  return { title: BOARD_LABEL[board as Board] ?? '소식마당' };
}

export default async function NewsListPage({
  params,
  searchParams,
}: {
  params: Promise<{ board: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { board } = await params;
  if (!BOARDS.includes(board as (typeof BOARDS)[number])) notFound();
  const sp = await searchParams;
  const page = toInt(sp.page);
  const q = sp.q?.trim().slice(0, 50);

  const { rows, total } = await dbList<Post>('posts', {
    where: { board },
    search: q ? { col: 'title', q } : undefined,
    order: [['pinned', 'desc'], ['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  const base = `/news/${board}`;
  return (
    <PageContainer>
      <PageHeader section="소식마당" title={BOARD_LABEL[board as Board]} />
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          전체 <b className="text-navy">{total}</b>건
        </p>
        <SearchBar q={q} action={base} />
      </div>

      <ul className="mt-3 divide-y divide-slate-200 border-y-2 border-navy">
        {rows.length === 0 && <li className="py-16 text-center text-slate-400">등록된 글이 없습니다.</li>}
        {rows.map((p) => (
          <li key={p.id}>
            <Link href={`${base}/${p.id}`} className="flex items-center gap-3 px-2 py-4 hover:bg-navy-50">
              {p.pinned && <Pin className="h-4 w-4 shrink-0 text-navy-500" aria-label="상단 고정" />}
              <span className={`min-w-0 flex-1 truncate ${p.pinned ? 'font-bold' : 'font-medium'} text-slate-900`}>{p.title}</span>
              {p.attachments?.length > 0 && <Paperclip className="h-4 w-4 shrink-0 text-slate-400" aria-label="첨부파일" />}
              <time className="shrink-0 text-sm text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath={base} query={{ q }} />
    </PageContainer>
  );
}
```


---

## `src/app/(site)/news/calendar/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MonthCalendar from '@/components/MonthCalendar';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { dbList } from '@/lib/db';
import { monthKey, monthRange, parseYearMonth, shiftMonth, todayKst } from '@/lib/date';
import type { EventItem } from '@/lib/types';
import { EVENT_COLORS } from '@/lib/ui';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: '조합캘린더' };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ ym?: string }> }) {
  const { year, month } = parseYearMonth((await searchParams).ym);
  const { from, to } = monthRange(year, month);
  const { rows } = await dbList<EventItem>('events', { overlap: { from, to }, order: [['start_date', 'asc']] });

  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const nowKey = todayKst().slice(0, 7);

  return (
    <PageContainer>
      <PageHeader section="소식마당" title="조합캘린더" />
      <div className="mt-6 flex items-center justify-center gap-4">
        <Link href={`/news/calendar?ym=${monthKey(prev.year, prev.month)}`} className="rounded-full p-2 hover:bg-slate-100" aria-label="이전 달">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <h2 className="min-w-36 text-center text-xl font-extrabold text-navy">
          {year}년 {month}월
        </h2>
        <Link href={`/news/calendar?ym=${monthKey(next.year, next.month)}`} className="rounded-full p-2 hover:bg-slate-100" aria-label="다음 달">
          <ChevronRight className="h-5 w-5" />
        </Link>
        {monthKey(year, month) !== nowKey && (
          <Link href="/news/calendar" className="btn-outline !px-3 !py-1.5 text-xs">
            오늘
          </Link>
        )}
      </div>

      <div className="card mt-4 overflow-hidden p-2 md:p-4">
        <MonthCalendar year={year} month={month} events={rows} />
      </div>

      <h3 className="mb-3 mt-10 text-lg font-bold text-navy">{month}월 일정</h3>
      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {rows.length === 0 && <li className="py-8 text-center text-slate-400">등록된 일정이 없습니다.</li>}
        {rows.map((e) => (
          <li key={e.id} className="flex gap-4 py-3.5">
            <span className={cn('mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full', EVENT_COLORS[e.color]?.dot)} />
            <div>
              <p className="font-semibold text-slate-900">{e.title}</p>
              <p className="text-sm text-slate-500">
                {e.start_date.replaceAll('-', '.')}
                {e.end_date !== e.start_date && ` ~ ${e.end_date.replaceAll('-', '.')}`}
              </p>
              {e.description && <p className="mt-1 text-sm text-slate-600">{e.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/news/gallery/[id]/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { List } from 'lucide-react';
import AttachmentList from '@/components/AttachmentList';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Thumb from '@/components/Thumb';
import { dbGet, dbIncrementViews } from '@/lib/db';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = await dbGet<Post>('posts', (await params).id);
  return { title: p?.title ?? '조합활동갤러리' };
}

export default async function GalleryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await dbGet<Post>('posts', id);
  if (!post || post.board !== 'gallery') notFound();
  await dbIncrementViews(post.id, post.views);

  return (
    <PageContainer>
      <PageHeader section="소식마당" title="조합활동갤러리" />
      <article className="mt-6">
        <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">{post.title}</h2>
        <p className="mt-2 border-b border-slate-200 pb-4 text-sm text-slate-500">
          <time>{formatDate(post.created_at)}</time> · 조회 {post.views + 1}
        </p>
        {post.content && <p className="prose-ko py-6">{post.content}</p>}
        {post.images?.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {post.images.map((src) => (
              <li key={src} className="overflow-hidden rounded-xl bg-slate-100">
                <a href={src} target="_blank" rel="noopener noreferrer" aria-label="원본 이미지 보기">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={post.title} loading="lazy" className="w-full object-cover" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 aspect-[16/9] overflow-hidden rounded-xl">
            <Thumb />
          </div>
        )}
        {post.attachments?.length > 0 && (
          <div className="mt-6">
            <AttachmentList items={post.attachments} />
          </div>
        )}
      </article>
      <div className="mt-8 flex justify-center border-t border-slate-200 pt-6">
        <Link href="/news/gallery" className="btn-outline px-8">
          <List className="h-4 w-4" /> 목록
        </Link>
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/news/gallery/page.tsx`

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Images } from 'lucide-react';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import Thumb from '@/components/Thumb';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import type { Post } from '@/lib/types';
import { toInt } from '@/lib/utils';

export const metadata: Metadata = { title: '조합활동갤러리' };
const PAGE_SIZE = 12;

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = toInt((await searchParams).page);
  const { rows, total } = await dbList<Post>('posts', {
    where: { board: 'gallery' },
    order: [['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  return (
    <PageContainer>
      <PageHeader section="소식마당" title="조합활동갤러리" desc="조합의 다양한 활동 사진을 만나보세요." />
      {rows.length === 0 && <p className="py-20 text-center text-slate-400">등록된 사진이 없습니다.</p>}
      <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {rows.map((p) => (
          <li key={p.id}>
            <Link href={`/news/gallery/${p.id}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-black/5">
                <Thumb src={p.images?.[0]} alt={p.title} className="transition duration-300 group-hover:scale-105" />
                {p.images?.length > 1 && (
                  <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
                    <Images className="h-3 w-3" /> {p.images.length}
                  </span>
                )}
              </div>
              <p className="mt-2 truncate font-semibold text-slate-900 group-hover:text-navy-500">{p.title}</p>
              <time className="text-xs text-slate-400">{formatDate(p.created_at)}</time>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath="/news/gallery" />
    </PageContainer>
  );
}
```


---

## `src/app/(site)/not-found.tsx`

```tsx
import Link from 'next/link';
import { PageContainer } from '@/components/PageHeader';

export default function NotFound() {
  return (
    <PageContainer>
      <div className="py-24 text-center">
        <p className="text-6xl font-extrabold text-navy-100">404</p>
        <h1 className="mt-4 text-xl font-bold text-slate-900">페이지를 찾을 수 없습니다</h1>
        <p className="mt-2 text-slate-500">주소가 잘못되었거나 삭제된 페이지입니다.</p>
        <Link href="/" className="btn-primary mt-8">
          홈으로 돌아가기
        </Link>
      </div>
    </PageContainer>
  );
}
```


---

## `src/app/(site)/page.tsx`

```tsx
import Link from 'next/link';
import { Calendar, ChevronRight, FileText, Image as ImageIcon, Megaphone, Phone, UserCheck } from 'lucide-react';
import HeroSlider, { type HeroSlide } from '@/components/HeroSlider';
import MonthCalendar from '@/components/MonthCalendar';
import Thumb from '@/components/Thumb';
import { dbList, getSettings } from '@/lib/db';
import { formatDate, monthRange, parseYearMonth } from '@/lib/date';
import type { Banner, EventItem, Post, QuickIcon } from '@/lib/types';

const ICONS: Record<QuickIcon, React.ComponentType<{ className?: string }>> = {
  phone: Phone,
  user: UserCheck,
  file: FileText,
  calendar: Calendar,
  megaphone: Megaphone,
  image: ImageIcon,
};

function Widget({ title, href, more = '더보기', children }: { title: string; href: string; more?: string; children: React.ReactNode }) {
  return (
    <section className="card flex flex-col p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-slate-900">{title}</h2>
        <Link href={href} className="flex items-center text-xs text-slate-500 hover:text-navy">
          {more} <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      {children}
    </section>
  );
}

export default async function HomePage() {
  const { year, month } = parseYearMonth();
  const { from, to } = monthRange(year, month);

  const [s, banners, notices, press, gallery, events] = await Promise.all([
    getSettings(),
    dbList<Banner>('banners', { where: { active: true }, order: [['sort_order', 'asc']] }),
    dbList<Post>('posts', { where: { board: 'notice' }, order: [['pinned', 'desc'], ['created_at', 'desc']], limit: 6 }),
    dbList<Post>('posts', { where: { board: 'press' }, order: [['created_at', 'desc']], limit: 3 }),
    dbList<Post>('posts', { where: { board: 'gallery' }, order: [['created_at', 'desc']], limit: 4 }),
    dbList<EventItem>('events', { overlap: { from, to }, order: [['start_date', 'asc']] }),
  ]);

  const slides: HeroSlide[] = banners.rows.length
    ? banners.rows.map((b) => ({ id: b.id, image_url: b.image_url, title: b.title, subtitle: b.subtitle }))
    : [{ id: 'default', image_url: null, title: `${s.unionName}\n든든한 동반자`, subtitle: '우리는 하나가 되어 더 나은 내일을 만듭니다' }];

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 pb-8 pt-6 md:px-8 lg:px-10 lg:pt-10">
        <HeroSlider slides={slides} />

        {/* 퀵메뉴 카드 */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {s.quickMenus.map((q) => {
            const Icon = ICONS[q.icon] ?? FileText;
            return (
              <Link
                key={q.label + q.href}
                href={q.href}
                className="card group flex items-center gap-4 px-6 py-5 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-500 transition group-hover:bg-navy group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="text-xl font-extrabold text-slate-900">{q.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 하단 4단 요약 위젯 */}
      <div className="bg-slate-50">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 py-8 md:grid-cols-2 md:px-8 xl:grid-cols-4 lg:px-10">
          <Widget title="공지사항" href="/news/notice" more="최근">
            <ul className="divide-y divide-slate-100 text-sm">
              {notices.rows.length === 0 && <li className="py-6 text-center text-slate-400">등록된 글이 없습니다.</li>}
              {notices.rows.map((p) => (
                <li key={p.id}>
                  <Link href={`/news/notice/${p.id}`} className="flex items-center justify-between gap-3 py-2 hover:text-navy-500">
                    <span className="truncate">{p.title}</span>
                    <time className="shrink-0 text-xs text-slate-400">{formatDate(p.created_at).slice(2)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </Widget>

          <Widget title="보도자료/성명서" href="/news/press" more="전체">
            <ul className="divide-y divide-slate-100 text-sm">
              {press.rows.length === 0 && <li className="py-6 text-center text-slate-400">등록된 글이 없습니다.</li>}
              {press.rows.map((p) => (
                <li key={p.id}>
                  <Link href={`/news/press/${p.id}`} className="block py-2.5 hover:text-navy-500">
                    <span className="line-clamp-2 font-medium leading-snug">{p.title}</span>
                    <time className="mt-1 block text-xs text-slate-400">{formatDate(p.created_at)}</time>
                  </Link>
                </li>
              ))}
            </ul>
          </Widget>

          <Widget title="활동 갤러리" href="/news/gallery" more="더보기">
            {gallery.rows.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">등록된 사진이 없습니다.</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {gallery.rows.map((p) => (
                  <Link
                    key={p.id}
                    href={`/news/gallery/${p.id}`}
                    title={p.title}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 ring-1 ring-black/5 transition hover:opacity-90"
                  >
                    <Thumb src={p.images?.[0]} alt={p.title} />
                  </Link>
                ))}
              </div>
            )}
          </Widget>

          <Widget title={`${month}월 조합 일정`} href={`/news/calendar`} more="전체">
            <MonthCalendar year={year} month={month} events={events.rows} compact />
            <ul className="mt-2 space-y-1 border-t border-slate-100 pt-2 text-xs text-slate-600">
              {events.rows.slice(0, 3).map((e) => (
                <li key={e.id} className="truncate">
                  <b className="mr-1.5 text-navy">{Number(e.start_date.slice(8))}일</b>
                  {e.title}
                </li>
              ))}
              {events.rows.length === 0 && <li className="text-slate-400">이번 달 일정이 없습니다.</li>}
            </ul>
          </Widget>
        </div>
      </div>
    </>
  );
}
```


---

## `src/app/admin/actions.ts`

```ts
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

export async function saveSettings(fd: FormData): Promise<void> {
  await run(fd, '/admin/settings', async () => {
    const cur = await getSettings();
    const next: Settings = {
      ...cur,
      unionName: str(fd, 'unionName', 40) || cur.unionName,
      sidebarNoticeTitle: str(fd, 'sidebarNoticeTitle', 40),
      sidebarPhone: str(fd, 'sidebarPhone', 30),
      sidebarNoticeText: str(fd, 'sidebarNoticeText', 120),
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
```


---

## `src/app/admin/applications/export/route.ts`

```ts
import { NextRequest } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { dbList } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import { APPLICATION_LABEL, type Application, type ApplicationType } from '@/lib/types';

export const dynamic = 'force-dynamic';

// CSV 수식 주입 방지: = + - @ 로 시작하는 셀 앞에 ' 를 붙여 엑셀이 수식으로 실행하지 않게 함
function cell(v: unknown): string {
  let s = String(v ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return new Response('Unauthorized', { status: 401 });

  const typeParam = req.nextUrl.searchParams.get('type');
  const type = (['join', 'labor', 'injury'].includes(typeParam ?? '') ? typeParam : 'join') as ApplicationType;
  const statusParam = req.nextUrl.searchParams.get('status');
  const status = statusParam === 'pending' || statusParam === 'done' ? statusParam : undefined;

  const { rows } = await dbList<Application>('applications', {
    where: { type, status },
    order: [['created_at', 'desc']],
    limit: 10000,
  });

  const isJoin = type === 'join';
  const header = isJoin
    ? ['접수일시', '이름', '연락처', '소속/지역', '추천인', '남기신 말씀', '처리상태']
    : ['접수일시', '이름', '연락처', '소속/지역', '제목', '내용', '비밀글', '처리상태'];

  const lines = rows.map((a) =>
    (isJoin
      ? [formatDateTime(a.created_at), a.name, a.phone, a.region, a.referrer, a.content, a.status === 'done' ? '상담완료' : '접수대기']
      : [formatDateTime(a.created_at), a.name, a.phone, a.region, a.title, a.content, a.is_secret ? '비밀글' : '', a.status === 'done' ? '상담완료' : '접수대기']
    )
      .map(cell)
      .join(','),
  );

  // UTF-8 BOM: 엑셀에서 한글이 깨지지 않도록
  const csv = '﻿' + [header.map(cell).join(','), ...lines].join('\r\n');
  const stamp = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  const filename = `${APPLICATION_LABEL[type]}_${stamp}.csv`;

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'Cache-Control': 'no-store',
    },
  });
}
```


---

## `src/app/admin/applications/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { Download, Lock, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Flash, adminPage } from '@/components/admin/ui';
import Pagination from '@/components/Pagination';
import { dbList } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import { APPLICATION_LABEL, type Application, type ApplicationType } from '@/lib/types';
import { cn, toInt } from '@/lib/utils';
import { deleteApplication, updateApplicationStatus } from '../actions';

export const metadata = { title: '접수 내역' };

const TYPES: ApplicationType[] = ['join', 'labor', 'injury'];
const PAGE_SIZE = 20;

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; status?: string; page?: string; saved?: string; error?: string }>;
}) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const type = (TYPES.includes(sp.type as ApplicationType) ? sp.type : 'join') as ApplicationType;
  const status = sp.status === 'pending' || sp.status === 'done' ? sp.status : undefined;
  const page = toInt(sp.page);

  const [list, pending] = await Promise.all([
    dbList<Application>('applications', {
      where: { type, status },
      order: [['created_at', 'desc']],
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
    }),
    dbList<Application>('applications', { where: { status: 'pending' }, limit: 1000 }),
  ]);
  const pendingBy = (t: ApplicationType) => pending.rows.filter((r) => r.type === t).length;
  const isJoin = type === 'join';
  const back = `/admin/applications?type=${type}${status ? `&status=${status}` : ''}${page > 1 ? `&page=${page}` : ''}`;
  const exportHref = `/admin/applications/export?type=${type}${status ? `&status=${status}` : ''}`;

  return (
    <div className={adminPage}>
      <AdminTitle title="접수 내역" desc="조합가입신청과 고충상담 접수 목록입니다. 처리 상태를 바꾸고 엑셀(CSV)로 내려받을 수 있습니다.">
        <a href={exportHref} className="btn-primary">
          <Download className="h-4 w-4" /> 엑셀(CSV) 다운로드
        </a>
      </AdminTitle>
      <Flash saved={sp.saved} error={sp.error} />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 overflow-x-auto border-b border-slate-200">
          {TYPES.map((t) => (
            <Link
              key={t}
              href={`/admin/applications?type=${t}`}
              className={cn(
                'flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm',
                t === type ? 'border-navy font-bold text-navy' : 'border-transparent text-slate-500 hover:text-slate-800',
              )}
            >
              {APPLICATION_LABEL[t]}
              {pendingBy(t) > 0 && <span className="rounded-full bg-amber-500 px-1.5 text-xs font-bold text-white">{pendingBy(t)}</span>}
            </Link>
          ))}
        </div>
        <div className="flex gap-1 text-sm">
          {[
            [undefined, '전체'],
            ['pending', '접수대기'],
            ['done', '상담완료'],
          ].map(([v, l]) => (
            <Link
              key={l}
              href={`/admin/applications?type=${type}${v ? `&status=${v}` : ''}`}
              className={cn('rounded-full px-3 py-1', v === status ? 'bg-navy text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50')}
            >
              {l}
            </Link>
          ))}
        </div>
      </div>

      <p className="mb-2 text-sm text-slate-500">
        총 <b className="text-navy">{list.total}</b>건
      </p>
      <div className="space-y-3">
        {list.rows.length === 0 && <p className="card py-14 text-center text-slate-400">접수 내역이 없습니다.</p>}
        {list.rows.map((a) => (
          <article key={a.id} className="card p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <b className="text-base text-slate-900">{a.name}</b>
                  <a href={`tel:${a.phone}`} className="text-sm text-navy-500 hover:underline">
                    {a.phone}
                  </a>
                  <time className="text-xs text-slate-400">{formatDateTime(a.created_at)}</time>
                  {a.is_secret && (
                    <span className="flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                      <Lock className="h-3 w-3" /> 비밀글
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {a.region && <span>소속/지역: {a.region}</span>}
                  {isJoin && a.referrer && <span className="ml-3">추천인: {a.referrer}</span>}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* 버튼 하나로 바로 상태 변경: 버튼마다 작은 폼을 두어 상태값을 확실히 전송 */}
                <div className="inline-flex overflow-hidden rounded-lg border border-slate-300 text-sm font-semibold" role="group" aria-label="처리 상태">
                  {(
                    [
                      ['pending', '접수대기', 'bg-amber-500'],
                      ['done', '상담완료', 'bg-emerald-600'],
                    ] as const
                  ).map(([v, l, c]) => (
                    <form key={v} action={updateApplicationStatus}>
                      <input type="hidden" name="id" value={a.id} />
                      <input type="hidden" name="back" value={back} />
                      <input type="hidden" name="status" value={v} />
                      <button
                        type="submit"
                        disabled={a.status === v}
                        aria-pressed={a.status === v}
                        className={cn('h-full px-3 py-1.5', a.status === v ? `${c} text-white` : 'bg-white text-slate-500 hover:bg-slate-50')}
                      >
                        {l}
                      </button>
                    </form>
                  ))}
                </div>
                <form action={deleteApplication}>
                  <input type="hidden" name="id" value={a.id} />
                  <input type="hidden" name="back" value={back} />
                  <ConfirmButton message="이 접수 내역을 삭제할까요? 되돌릴 수 없습니다." className="btn-danger !px-2.5 !py-1.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>

            {(a.title || a.content) && (
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                {a.title && <p className="font-semibold text-slate-800">{a.title}</p>}
                {a.content && <p className="mt-1 whitespace-pre-line leading-6 text-slate-600">{a.content}</p>}
              </div>
            )}
          </article>
        ))}
      </div>
      <Pagination page={page} total={list.total} pageSize={PAGE_SIZE} basePath="/admin/applications" query={{ type, status }} />
    </div>
  );
}
```


---

## `src/app/admin/banners/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import ConfirmButton from '@/components/admin/ConfirmButton';
import SubmitButton from '@/components/SubmitButton';
import FileInput from '@/components/admin/FileInput';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { dbList } from '@/lib/db';
import type { Banner } from '@/lib/types';
import { deleteBanner, moveBanner, saveBanner } from '../actions';

export const metadata = { title: '메인 배너' };

function BannerFields({ b }: { b?: Banner }) {
  return (
    <div className="grid gap-4 md:grid-cols-[220px_1fr]">
      <div>
        <Field label="배너 이미지" hint="가로형, 배경이 크림색/투명한 인물·일러스트 권장 · 큰 사진은 자동으로 줄여집니다">
          <div className="mb-2 flex aspect-[4/3] items-end justify-end overflow-hidden rounded-lg bg-cream ring-1 ring-slate-200">
            {b?.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.image_url} alt="" className="max-h-full w-full object-contain object-bottom" />
            ) : (
              <span className="m-auto text-xs text-slate-400">이미지 없음</span>
            )}
          </div>
          <FileInput name="image" accept="image/*" resize maxPx={1400} limitMb={UPLOAD_LIMIT_MB} label="배너 이미지 업로드" />
          {b?.image_url && (
            <label className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <input type="checkbox" name="removeImage" className="accent-navy" /> 이미지 제거
            </label>
          )}
        </Field>
      </div>
      <div className="space-y-4">
        <Field label="메인 타이틀" hint="줄바꿈(Enter)이 그대로 반영됩니다.">
          <textarea name="title" rows={2} required maxLength={200} defaultValue={b?.title} className="input" />
        </Field>
        <Field label="서브 문구">
          <input name="subtitle" maxLength={300} defaultValue={b?.subtitle} className="input" />
        </Field>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="active" defaultChecked={b ? b.active : true} className="h-4 w-4 accent-navy" /> 메인에 노출
        </label>
      </div>
    </div>
  );
}

export default async function BannersPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { rows } = await dbList<Banner>('banners', { order: [['sort_order', 'asc'], ['created_at', 'asc']] });

  return (
    <div className={adminPage}>
      <AdminTitle title="메인 배너 관리" desc="메인 화면 상단 슬라이드 배너를 추가·수정·삭제하고 순서를 바꿉니다." />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 배너 추가
        </h2>
        <form action={saveBanner} className="space-y-4">
          <BannerFields />
          <SubmitButton>배너 추가</SubmitButton>
        </form>
      </section>

      <div className="space-y-5">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 배너가 없습니다.</p>}
        {rows.map((b, i) => (
          <section key={b.id} className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-slate-900">
                배너 {i + 1} {!b.active && <span className="ml-2 rounded bg-slate-200 px-1.5 py-0.5 text-xs font-medium text-slate-600">숨김</span>}
              </h2>
              <div className="flex gap-1">
                <form action={moveBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="위로">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                <form action={moveBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={i === rows.length - 1} className="btn-outline !px-2.5" aria-label="아래로">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </form>
                <form action={deleteBanner}>
                  <input type="hidden" name="id" value={b.id} />
                  <ConfirmButton message="이 배너를 삭제할까요?" className="btn-danger !px-2.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <form action={saveBanner} className="space-y-4">
              <input type="hidden" name="id" value={b.id} />
              <BannerFields b={b} />
              <SubmitButton>저장</SubmitButton>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
```


---

## `src/app/admin/events/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import { Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { dbList } from '@/lib/db';
import { todayKst } from '@/lib/date';
import type { EventItem } from '@/lib/types';
import { EVENT_COLORS } from '@/lib/ui';
import { deleteEvent, saveEvent } from '../actions';

export const metadata = { title: '캘린더 일정 관리' };

function EventFields({ e }: { e?: EventItem }) {
  return (
    <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_120px]">
      <Field label="일정 제목">
        <input name="title" required maxLength={100} defaultValue={e?.title} className="input" />
      </Field>
      <Field label="시작일">
        <input type="date" name="start_date" required defaultValue={e?.start_date ?? todayKst()} className="input" />
      </Field>
      <Field label="종료일" hint="하루 일정이면 시작일과 같게">
        <input type="date" name="end_date" required defaultValue={e?.end_date ?? todayKst()} className="input" />
      </Field>
      <Field label="색상">
        <select name="color" defaultValue={e?.color ?? 'blue'} className="input">
          {Object.entries(EVENT_COLORS).map(([k, v]) => (
            <option key={k} value={k}>
              {v.label}
            </option>
          ))}
        </select>
      </Field>
      <div className="md:col-span-4">
        <Field label="설명 (선택)">
          <input name="description" maxLength={500} defaultValue={e?.description} className="input" />
        </Field>
      </div>
    </div>
  );
}

export default async function AdminEventsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { rows } = await dbList<EventItem>('events', { order: [['start_date', 'desc']] });
  const today = todayKst();

  return (
    <div className={`${adminPage} max-w-4xl`}>
      <AdminTitle title="캘린더 일정 관리" desc="조합 캘린더와 메인 화면 '이번 달 조합 일정'에 표시됩니다." />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 일정 등록
        </h2>
        <form action={saveEvent} className="space-y-4">
          <EventFields />
          <SubmitButton>일정 등록</SubmitButton>
        </form>
      </section>

      <div className="space-y-4">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 일정이 없습니다.</p>}
        {rows.map((e) => (
          <section key={e.id} className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <span className={`h-2.5 w-2.5 rounded-full ${EVENT_COLORS[e.color]?.dot}`} />
                {e.title}
                {e.end_date < today && <span className="rounded bg-slate-200 px-1.5 py-0.5 text-xs font-medium text-slate-500">지난 일정</span>}
              </p>
              <form action={deleteEvent}>
                <input type="hidden" name="id" value={e.id} />
                <ConfirmButton message="이 일정을 삭제할까요?" className="btn-danger !px-2.5">
                  <Trash2 className="h-4 w-4" />
                </ConfirmButton>
              </form>
            </div>
            <form action={saveEvent} className="space-y-3">
              <input type="hidden" name="id" value={e.id} />
              <EventFields e={e} />
              <SubmitButton>저장</SubmitButton>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
```


---

## `src/app/admin/faq/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { dbList } from '@/lib/db';
import type { Faq } from '@/lib/types';
import { deleteFaq, moveFaq, saveFaq } from '../actions';

export const metadata = { title: 'FAQ 관리' };

export default async function AdminFaqPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { rows } = await dbList<Faq>('faqs', { order: [['sort_order', 'asc'], ['created_at', 'asc']] });

  return (
    <div className={`${adminPage} max-w-4xl`}>
      <AdminTitle title="자주하는질문(FAQ) 관리" desc="등록한 순서(또는 위·아래 버튼으로 바꾼 순서)대로 사이트에 표시됩니다." />
      <Flash {...sp} />

      <section className="card mb-8 border-2 border-dashed border-navy-300 p-5">
        <h2 className="mb-4 flex items-center gap-2 font-bold text-navy">
          <Plus className="h-4 w-4" /> 새 질문 등록
        </h2>
        <form action={saveFaq} className="space-y-4">
          <Field label="질문">
            <input name="question" required maxLength={200} className="input" />
          </Field>
          <Field label="답변">
            <textarea name="answer" rows={4} className="input" />
          </Field>
          <SubmitButton>등록</SubmitButton>
        </form>
      </section>

      <div className="space-y-4">
        {rows.length === 0 && <p className="py-10 text-center text-slate-400">등록된 질문이 없습니다.</p>}
        {rows.map((f, i) => (
          <section key={f.id} className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">#{i + 1}</span>
              <div className="flex gap-1">
                <form action={moveFaq}>
                  <input type="hidden" name="id" value={f.id} />
                  <input type="hidden" name="dir" value="up" />
                  <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="위로">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
                <form action={moveFaq}>
                  <input type="hidden" name="id" value={f.id} />
                  <input type="hidden" name="dir" value="down" />
                  <button type="submit" disabled={i === rows.length - 1} className="btn-outline !px-2.5" aria-label="아래로">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </form>
                <form action={deleteFaq}>
                  <input type="hidden" name="id" value={f.id} />
                  <ConfirmButton message="이 질문을 삭제할까요?" className="btn-danger !px-2.5">
                    <Trash2 className="h-4 w-4" />
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <form action={saveFaq} className="space-y-3">
              <input type="hidden" name="id" value={f.id} />
              <input name="question" required maxLength={200} defaultValue={f.question} className="input font-semibold" aria-label="질문" />
              <textarea name="answer" rows={3} defaultValue={f.answer} className="input" aria-label="답변" />
              <SubmitButton>저장</SubmitButton>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
```


---

## `src/app/admin/layout.tsx`

```tsx
import type { Metadata } from 'next';
import AdminNav from '@/components/admin/AdminNav';
import LoginForm from '@/components/admin/LoginForm';
import { adminConfigured, isAdmin, usingDevPassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: { default: '관리자', template: '%s | 관리자' },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // 비밀번호 인증을 통과하지 못하면 어떤 관리자 화면도 렌더링하지 않고 로그인 폼만 보여줍니다.
  if (!(await isAdmin())) {
    return <LoginForm configured={adminConfigured()} devPassword={usingDevPassword()} />;
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav />
      {children}
    </div>
  );
}
```


---

## `src/app/admin/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { AlertTriangle, Database, HardDrive } from 'lucide-react';
import { AdminTitle, adminPage } from '@/components/admin/ui';
import { usingDevPassword } from '@/lib/auth';
import { dbList, isSupabase } from '@/lib/db';
import { formatDateTime } from '@/lib/date';
import { APPLICATION_LABEL, BOARD_LABEL, type Application, type Board, type Post } from '@/lib/types';

export default async function AdminDashboard() {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const [apps, pending, ...boardCounts] = await Promise.all([
    dbList<Application>('applications', { order: [['created_at', 'desc']], limit: 6 }),
    dbList<Application>('applications', { where: { status: 'pending' }, limit: 1 }),
    ...(['notice', 'press', 'gallery', 'agreement', 'law', 'education', 'free'] as Board[]).map((b) =>
      dbList<Post>('posts', { where: { board: b }, limit: 1 }),
    ),
  ]);
  const boards = ['notice', 'press', 'gallery', 'agreement', 'law', 'education', 'free'] as Board[];

  return (
    <div className={adminPage}>
      <AdminTitle title="대시보드" desc="홈페이지 현황과 최근 접수 내역입니다." />

      <div className="mb-6 space-y-3">
        <div className={`flex items-start gap-3 rounded-xl p-4 text-sm ${isSupabase ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
          {isSupabase ? <Database className="mt-0.5 h-5 w-5 shrink-0" /> : <HardDrive className="mt-0.5 h-5 w-5 shrink-0" />}
          <p>
            {isSupabase ? (
              <>
                <b>Supabase 연동 모드</b> — 데이터와 업로드 파일이 Supabase(DB·Storage)에 저장됩니다.
              </>
            ) : (
              <>
                <b>로컬 Mock 모드</b> — Supabase 환경변수가 없어 로컬 파일(<code>.data/</code>)에 임시 저장 중입니다. 실제 운영 전에
                <code> .env.local </code>에 Supabase 키를 설정하세요. (Vercel에서는 Mock 데이터가 보존되지 않습니다)
              </>
            )}
          </p>
        </div>
        {usingDevPassword() && (
          <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              임시 비밀번호(<b>admin1234</b>)를 사용 중입니다. 운영 환경에서는 <code>ADMIN_PASSWORD</code> 환경변수를 반드시 설정하세요.
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/applications" className="card p-5 hover:shadow-lg">
          <p className="text-sm text-slate-500">처리 대기 접수</p>
          <p className="mt-1 text-3xl font-extrabold text-amber-600">{pending.total}</p>
        </Link>
        {boards.slice(0, 3).map((b, i) => (
          <Link key={b} href={`/admin/posts?board=${b}`} className="card p-5 hover:shadow-lg">
            <p className="text-sm text-slate-500">{BOARD_LABEL[b]}</p>
            <p className="mt-1 text-3xl font-extrabold text-navy">{boardCounts[i].total}</p>
          </Link>
        ))}
      </div>

      <section className="card mt-8 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">최근 접수</h2>
          <Link href="/admin/applications" className="text-sm text-navy-500 hover:underline">
            전체 보기
          </Link>
        </div>
        <ul className="divide-y divide-slate-100 text-sm">
          {apps.rows.length === 0 && <li className="py-6 text-center text-slate-400">접수 내역이 없습니다.</li>}
          {apps.rows.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-2.5">
              <span className="w-28 shrink-0 font-medium text-navy">{APPLICATION_LABEL[a.type]}</span>
              <span className="flex-1 truncate">{a.name}</span>
              <time className="text-slate-400">{formatDateTime(a.created_at)}</time>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${a.status === 'done' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {a.status === 'done' ? '상담완료' : '접수대기'}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
```


---

## `src/app/admin/posts/edit/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdminTitle, Field, Flash, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { dbGet } from '@/lib/db';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import FileInput from '@/components/admin/FileInput';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { humanSize } from '@/lib/utils';
import { savePost } from '../../actions';

export const metadata = { title: '글 등록/수정' };
const EDITABLE: Board[] = ['notice', 'press', 'gallery', 'agreement', 'law', 'education'];

export default async function EditPostPage({
  searchParams,
}: {
  searchParams: Promise<{ board?: string; id?: string; error?: string }>;
}) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  if (!EDITABLE.includes(sp.board as Board)) notFound();
  const board = sp.board as Board;
  const post = sp.id ? await dbGet<Post>('posts', sp.id) : null;
  if (sp.id && (!post || post.board !== board)) notFound();

  const isGallery = board === 'gallery';

  return (
    <div className={`${adminPage} max-w-3xl`}>
      <AdminTitle title={`${BOARD_LABEL[board]} ${post ? '수정' : '등록'}`} />
      <Flash error={sp.error} />

      <form action={savePost} className="card space-y-5 p-5 md:p-6">
        <input type="hidden" name="board" value={board} />
        {post && <input type="hidden" name="id" value={post.id} />}
        <input type="hidden" name="back" value={`/admin/posts?board=${board}`} />

        <Field label="제목">
          <input name="title" required maxLength={150} defaultValue={post?.title} className="input" />
        </Field>
        <Field label="내용">
          <textarea name="content" rows={isGallery ? 4 : 12} defaultValue={post?.content} className="input" />
        </Field>

        {!isGallery && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="pinned" defaultChecked={post?.pinned} className="h-4 w-4 accent-navy" /> 목록 상단에 고정
          </label>
        )}

        {/* 활동갤러리: 다중 이미지 업로드 */}
        {(isGallery || board === 'notice' || board === 'press') && (
          <Field label={isGallery ? '사진 (여러 장 선택 가능)' : '본문 이미지 (선택, 여러 장 가능)'} hint="JPG, PNG, WEBP, GIF · 큰 사진은 올리기 전에 자동으로 줄여집니다">
            {post?.images?.length ? (
              <ul className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {post.images.map((src) => (
                  <li key={src} className="rounded-lg border border-slate-200 p-1.5 text-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="aspect-square w-full rounded object-cover" />
                    <label className="mt-1.5 flex items-center gap-1 text-slate-500">
                      <input type="checkbox" name="removeImages" value={src} className="accent-red-600" /> 삭제
                    </label>
                  </li>
                ))}
              </ul>
            ) : null}
            <FileInput name="images" accept="image/*" multiple resize limitMb={UPLOAD_LIMIT_MB} label="이미지 업로드" />
          </Field>
        )}

        {/* 첨부파일 (PDF/한글/오피스 등) */}
        <Field label="첨부파일 (여러 개 선택 가능)" hint={`PDF, 한글(HWP/HWPX), Word, Excel, PowerPoint, ZIP 등 · 한 번에 합계 ${UPLOAD_LIMIT_MB}MB까지`}>
          {post?.attachments?.length ? (
            <ul className="mb-3 space-y-1.5 text-sm">
              {post.attachments.map((a) => (
                <li key={a.url} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
                  <span className="truncate">
                    {a.name} <span className="text-xs text-slate-400">{humanSize(a.size)}</span>
                  </span>
                  <label className="flex shrink-0 items-center gap-1 text-xs text-slate-500">
                    <input type="checkbox" name="removeAttachments" value={a.url} className="accent-red-600" /> 삭제
                  </label>
                </li>
              ))}
            </ul>
          ) : null}
          <FileInput
            name="attachments"
            multiple
            accept=".pdf,.hwp,.hwpx,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,image/*"
            limitMb={UPLOAD_LIMIT_MB}
            label="첨부파일 업로드"
          />
        </Field>

        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <Link href={`/admin/posts?board=${board}`} className="btn-outline">
            취소
          </Link>
          <SubmitButton>{post ? '수정 저장' : '등록'}</SubmitButton>
        </div>
      </form>
    </div>
  );
}
```


---

## `src/app/admin/posts/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import Link from 'next/link';
import { Images, Paperclip, Pencil, Pin, Plus, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import { AdminTitle, Flash, adminPage } from '@/components/admin/ui';
import Pagination from '@/components/Pagination';
import Thumb from '@/components/Thumb';
import { dbList } from '@/lib/db';
import { formatDate } from '@/lib/date';
import { BOARD_LABEL, type Board, type Post } from '@/lib/types';
import { cn, toInt } from '@/lib/utils';
import { deletePost } from '../actions';

export const metadata = { title: '게시글·자료 관리' };

const TABS: Board[] = ['notice', 'press', 'gallery', 'agreement', 'law', 'education', 'free'];
const PAGE_SIZE = 20;

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ board?: string; page?: string; saved?: string; error?: string }>;
}) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const board = (TABS.includes(sp.board as Board) ? sp.board : 'notice') as Board;
  const page = toInt(sp.page);
  const { rows, total } = await dbList<Post>('posts', {
    where: { board },
    order: [['pinned', 'desc'], ['created_at', 'desc']],
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });
  const back = `/admin/posts?board=${board}${page > 1 ? `&page=${page}` : ''}`;

  return (
    <div className={adminPage}>
      <AdminTitle title="게시글·자료 관리" desc="공지사항, 보도자료/성명서, 활동갤러리, 자료실(첨부파일)을 등록·수정·삭제합니다.">
        {board !== 'free' && (
          <Link href={`/admin/posts/edit?board=${board}`} className="btn-primary">
            <Plus className="h-4 w-4" /> 새 글 등록
          </Link>
        )}
      </AdminTitle>
      <Flash saved={sp.saved} error={sp.error} />

      <div className="mb-4 flex gap-1 overflow-x-auto border-b border-slate-200">
        {TABS.map((t) => (
          <Link
            key={t}
            href={`/admin/posts?board=${t}`}
            className={cn(
              'shrink-0 border-b-2 px-4 py-2.5 text-sm',
              t === board ? 'border-navy font-bold text-navy' : 'border-transparent text-slate-500 hover:text-slate-800',
            )}
          >
            {BOARD_LABEL[t]}
          </Link>
        ))}
      </div>
      {board === 'free' && <p className="mb-3 text-sm text-slate-500">자유게시판은 부적절한 글 삭제만 가능합니다.</p>}

      <div className="card divide-y divide-slate-100">
        {rows.length === 0 && <p className="py-14 text-center text-slate-400">등록된 글이 없습니다.</p>}
        {rows.map((p) => (
          <div key={p.id} className="flex items-center gap-3 px-4 py-3">
            {board === 'gallery' && (
              <span className="h-12 w-16 shrink-0 overflow-hidden rounded-md">
                <Thumb src={p.images?.[0]} />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 truncate font-medium text-slate-900">
                {p.pinned && <Pin className="h-3.5 w-3.5 shrink-0 text-navy-500" />}
                <span className="truncate">{p.title}</span>
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-400">
                <span>{p.author}</span>
                <time>{formatDate(p.created_at)}</time>
                <span>조회 {p.views}</span>
                {p.images?.length > 0 && (
                  <span className="flex items-center gap-1">
                    <Images className="h-3 w-3" /> {p.images.length}
                  </span>
                )}
                {p.attachments?.length > 0 && (
                  <span className="flex items-center gap-1">
                    <Paperclip className="h-3 w-3" /> {p.attachments.length}
                  </span>
                )}
              </p>
            </div>
            {board !== 'free' && (
              <Link href={`/admin/posts/edit?board=${board}&id=${p.id}`} className="btn-outline !px-2.5" aria-label="수정">
                <Pencil className="h-4 w-4" />
              </Link>
            )}
            <form action={deletePost}>
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="back" value={back} />
              <ConfirmButton message={`"${p.title}" 글을 삭제할까요? 첨부파일도 함께 삭제됩니다.`} className="btn-danger !px-2.5">
                <Trash2 className="h-4 w-4" />
              </ConfirmButton>
            </form>
          </div>
        ))}
      </div>
      <Pagination page={page} total={total} pageSize={PAGE_SIZE} basePath="/admin/posts" query={{ board }} />
    </div>
  );
}
```


---

## `src/app/admin/settings/page.tsx`

```tsx
import { isAdmin } from '@/lib/auth';
import { AdminTitle, Field, Flash, Section, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import FileInput from '@/components/admin/FileInput';
import { NAV } from '@/lib/nav';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { getSettings } from '@/lib/db';
import { saveSettings } from '../actions';

export const metadata = { title: '사이트 설정' };

const PAGE_OPTIONS = NAV.flatMap((sec) => sec.children.map((c) => ({ href: c.href, label: `${sec.label} > ${c.label}` })));

const ICON_OPTIONS = [
  ['phone', '전화/상담'],
  ['user', '사람/가입'],
  ['file', '문서'],
  ['calendar', '달력'],
  ['megaphone', '확성기'],
  ['image', '사진'],
];

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const s = await getSettings();

  return (
    <div className={adminPage}>
      <AdminTitle title="사이트 설정" desc="노조명·로고, 좌측 사이드바 안내, 퀵메뉴, 푸터, 각 소개 페이지의 문구를 수정합니다." />
      <Flash {...sp} />

      <form action={saveSettings}>
        <Section title="기본 정보 · 로고">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="노조명 (사이드바·푸터·브라우저 제목)">
              <input name="unionName" required maxLength={40} defaultValue={s.unionName} className="input" />
            </Field>
            <Field label="로고 이미지" hint="흰색/투명 배경 로고를 권장합니다 (사이드바 배경이 네이비입니다).">
              {s.logoUrl && (
                <div className="mb-2 inline-flex items-center gap-3 rounded-lg bg-navy p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.logoUrl} alt="현재 로고" className="h-9 w-auto" />
                  <label className="flex items-center gap-1.5 text-xs text-white/80">
                    <input type="checkbox" name="removeLogo" /> 제거
                  </label>
                </div>
              )}
              <FileInput name="logo" accept="image/*" resize maxPx={400} limitMb={UPLOAD_LIMIT_MB} label="로고 업로드" />
            </Field>
          </div>
        </Section>

        <Section title="좌측 사이드바 하단 배너 (공지 / 문의 전화번호)">
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="배너 제목">
              <input name="sidebarNoticeTitle" maxLength={40} defaultValue={s.sidebarNoticeTitle} className="input" />
            </Field>
            <Field label="전화번호">
              <input name="sidebarPhone" maxLength={30} defaultValue={s.sidebarPhone} className="input" />
            </Field>
            <Field label="안내 문구">
              <input name="sidebarNoticeText" maxLength={120} defaultValue={s.sidebarNoticeText} className="input" />
            </Field>
          </div>
        </Section>

        <Section title="메인 퀵메뉴 카드 (3개)">
          <div className="space-y-3">
            {s.quickMenus.map((q, i) => (
              <div key={i} className="grid gap-3 md:grid-cols-[1fr_1.4fr_160px]">
                <Field label={`${i + 1}번 이름`}>
                  <input name={`qm_label_${i}`} maxLength={20} defaultValue={q.label} className="input" />
                </Field>
                <Field label="이동할 메뉴">
                  <select name={`qm_href_${i}`} defaultValue={q.href} className="input">
                    {!PAGE_OPTIONS.some((o) => o.href === q.href) && <option value={q.href}>{q.href}</option>}
                    {PAGE_OPTIONS.map((o) => (
                      <option key={o.href} value={o.href}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="아이콘">
                  <select name={`qm_icon_${i}`} defaultValue={q.icon} className="input">
                    {ICON_OPTIONS.map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            ))}
          </div>
        </Section>

        <Section title="하단 푸터 · 연락처 (오시는길 페이지와 공통)">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <Field label="주소">
                <input name="footerAddress" maxLength={200} defaultValue={s.footerAddress} className="input" />
              </Field>
            </div>
            <Field label="대표 전화">
              <input name="footerPhone" maxLength={30} defaultValue={s.footerPhone} className="input" />
            </Field>
            <Field label="팩스">
              <input name="footerFax" maxLength={30} defaultValue={s.footerFax} className="input" />
            </Field>
            <Field label="이메일">
              <input name="footerEmail" type="email" maxLength={100} defaultValue={s.footerEmail} className="input" />
            </Field>
            <Field label="운영 시간">
              <input name="workHours" maxLength={120} defaultValue={s.workHours} className="input" />
            </Field>
          </div>
        </Section>

        <Section title="조합비 CMS 자동이체 외부 링크 (조합가입신청 페이지 버튼)">
          <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
            <Field label="버튼 이름">
              <input name="cmsLabel" maxLength={40} defaultValue={s.cmsLabel} className="input" />
            </Field>
            <Field label="연결할 주소(URL)" hint="비워두면 버튼이 '준비중'으로 비활성화됩니다. https:// 로 시작해야 합니다.">
              <input name="cmsUrl" type="url" maxLength={500} defaultValue={s.cmsUrl} placeholder="https://" className="input" />
            </Field>
          </div>
        </Section>

        <Section title="페이지 본문 문구">
          <div className="space-y-4">
            <Field label="노조소개 본문">
              <textarea name="introText" rows={8} defaultValue={s.introText} className="input" />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="위원장 직함">
                <input name="chairmanTitle" maxLength={60} defaultValue={s.chairmanTitle} className="input" />
              </Field>
              <Field label="위원장 성함">
                <input name="chairmanName" maxLength={30} defaultValue={s.chairmanName} className="input" />
              </Field>
            </div>
            <Field label="위원장 인사말">
              <textarea name="greetingText" rows={8} defaultValue={s.greetingText} className="input" />
            </Field>
            <Field label="가입혜택 목록" hint="한 줄에 하나씩, '제목|설명' 형식으로 입력합니다.">
              <textarea name="benefitsText" rows={7} defaultValue={s.benefitsText} className="input font-mono text-sm" />
            </Field>
            <Field label="교통편 안내">
              <textarea name="directionsText" rows={4} defaultValue={s.directionsText} className="input" />
            </Field>
            <Field label="지도 임베드 주소" hint="Google 지도 → 공유 → 지도 퍼가기에서 iframe 의 src 주소(https://www.google.com/maps/embed?…)만 붙여넣으세요.">
              <input name="mapEmbedUrl" maxLength={1000} defaultValue={s.mapEmbedUrl} className="input" />
            </Field>
          </div>
        </Section>

        <div className="sticky bottom-0 -mx-4 border-t border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
          <SubmitButton className="btn-primary px-8">설정 저장</SubmitButton>
        </div>
      </form>
    </div>
  );
}
```


---

## `src/app/api/files/[name]/route.ts`

```ts
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { isSupabase, mockDataDir } from '@/lib/db';
import { mimeFor } from '@/lib/storage';

// Mock 모드 전용: 로컬에 저장된 업로드 파일을 제공합니다. (Supabase 모드에서는 Storage 공개 URL 사용)
export async function GET(req: NextRequest, ctx: { params: Promise<{ name: string }> }) {
  if (isSupabase) return new Response('Not found', { status: 404 });

  const { name } = await ctx.params;
  const flat = path.basename(name); // 경로 탈출 방지
  try {
    const buf = await fs.readFile(path.join(mockDataDir(), 'uploads', flat));
    const ext = flat.split('.').pop() ?? '';
    const headers: Record<string, string> = {
      'Content-Type': mimeFor(ext),
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'",
    };
    const dl = req.nextUrl.searchParams.get('download');
    if (dl) headers['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(dl)}`;
    return new Response(new Uint8Array(buf), { headers });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
```


---

## `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }
  body {
    @apply bg-white font-sans text-slate-800 antialiased;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }
  :focus-visible {
    @apply outline-2 outline-offset-2 outline-navy-500;
  }
}

@layer components {
  .input {
    @apply w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 disabled:bg-slate-100;
  }
  .btn {
    @apply inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60;
  }
  .btn-primary {
    @apply btn bg-navy text-white hover:bg-navy-700;
  }
  .btn-outline {
    @apply btn border border-slate-300 bg-white text-slate-700 hover:bg-slate-50;
  }
  .btn-danger {
    @apply btn border border-red-200 bg-white text-red-600 hover:bg-red-50;
  }
  .label {
    @apply mb-1.5 block text-sm font-semibold text-slate-700;
  }
  .card {
    @apply rounded-2xl bg-white shadow-card;
  }
  .prose-ko {
    @apply whitespace-pre-line text-[15px] leading-8 text-slate-700 md:text-base md:leading-8;
  }
}
```


---

## `src/app/layout.tsx`

```tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { getSettings } from '@/lib/db';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F294A' };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: s.unionName, template: `%s | ${s.unionName}` },
    description: `${s.unionName} 공식 홈페이지 — 노동자의 권리를 지키는 든든한 동반자`,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```


---

## `src/components/ApplicationForm.tsx`

```tsx
'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { CheckCircle2, ExternalLink, Lock } from 'lucide-react';
import { submitApplication } from '@/lib/actions';
import type { ApplicationType } from '@/lib/types';
import SubmitButton from './SubmitButton';

export default function ApplicationForm({
  type,
  cmsUrl,
  cmsLabel,
}: {
  type: ApplicationType;
  cmsUrl?: string;
  cmsLabel?: string;
}) {
  const [state, action] = useActionState(submitApplication, null);
  const isJoin = type === 'join';

  if (state?.ok) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <p className="mt-3 text-lg font-bold text-slate-900">접수가 완료되었습니다</p>
        <p className="mt-1 text-slate-600">{state.message}</p>
        <div className="mt-6 flex justify-center gap-2">
          <Link href="/" className="btn-primary">
            홈으로
          </Link>
          <a href="" className="btn-outline">
            추가 접수
          </a>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5" noValidate={false}>
      <input type="hidden" name="type" value={type} />
      {/* 스팸 봇 방지 허니팟 (사람에게는 보이지 않음) */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            이름 <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" required minLength={2} maxLength={30} className="input" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone" className="label">
            연락처 <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            placeholder="010-0000-0000"
            maxLength={20}
            className="input"
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="region" className="label">
            소속 / 지역 {isJoin && <span className="text-red-500">*</span>}
          </label>
          <input
            id="region"
            name="region"
            required={isJoin}
            maxLength={100}
            placeholder="예) ○○제조 / 경기 수원"
            className="input"
          />
        </div>
        {isJoin && (
          <div>
            <label htmlFor="referrer" className="label">
              추천인
            </label>
            <input id="referrer" name="referrer" maxLength={50} placeholder="없으면 비워두세요" className="input" />
          </div>
        )}
      </div>

      {!isJoin && (
        <>
          <div>
            <label htmlFor="title" className="label">
              상담 제목 <span className="text-red-500">*</span>
            </label>
            <input id="title" name="title" required minLength={2} maxLength={100} className="input" />
          </div>
          <div>
            <label htmlFor="content" className="label">
              상담 내용 <span className="text-red-500">*</span>
            </label>
            <textarea id="content" name="content" required minLength={5} maxLength={3000} rows={7} className="input resize-y" />
          </div>
          <label className="flex items-start gap-2.5 rounded-lg bg-navy-50 p-3.5 text-sm text-slate-700">
            <input type="checkbox" name="is_secret" className="mt-0.5 h-4 w-4 accent-navy" />
            <span>
              <span className="flex items-center gap-1 font-semibold text-navy">
                <Lock className="h-3.5 w-3.5" /> 비밀글로 접수
              </span>
              체크하면 목록에 제목이 공개되지 않으며, 담당자만 내용을 확인합니다.
            </span>
          </label>
        </>
      )}

      {isJoin && (
        <div>
          <label htmlFor="content" className="label">
            남기실 말씀
          </label>
          <textarea id="content" name="content" maxLength={1000} rows={3} className="input resize-y" />
        </div>
      )}

      <label className="flex items-start gap-2.5 text-sm text-slate-600">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-navy" />
        <span>
          <b className="text-slate-800">[필수] 개인정보 수집·이용 동의</b> — 수집 항목: 이름, 연락처, 소속/지역 · 이용 목적:{' '}
          {isJoin ? '조합 가입 안내 및 연락' : '상담 진행 및 연락'} · 보유 기간: 목적 달성 후 지체 없이 파기
        </span>
      </label>

      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton className="btn-primary px-8 py-3 text-base">{isJoin ? '가입 신청하기' : '상담 신청하기'}</SubmitButton>
        {isJoin && (
          <>
            {cmsUrl ? (
              <a href={cmsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline px-6 py-3 text-base">
                {cmsLabel || 'CMS 자동이체 신청'} <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <button type="button" disabled className="btn-outline px-6 py-3 text-base" title="관리자 페이지에서 링크를 등록하면 활성화됩니다">
                {cmsLabel || 'CMS 자동이체 신청'} (준비중)
              </button>
            )}
          </>
        )}
      </div>
    </form>
  );
}
```


---

## `src/components/AttachmentList.tsx`

```tsx
import { Download, Paperclip } from 'lucide-react';
import type { Attachment } from '@/lib/types';
import { downloadHref, humanSize } from '@/lib/utils';

export default function AttachmentList({ items }: { items: Attachment[] }) {
  if (!items?.length) return null;
  return (
    <ul className="space-y-2">
      {items.map((a) => (
        <li key={a.url}>
          <a
            href={downloadHref(a.url, a.name)}
            download={a.name}
            className="group inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:border-navy-500 hover:bg-navy-50"
          >
            <Paperclip className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate font-medium text-slate-700 group-hover:text-navy">{a.name}</span>
            {a.size ? <span className="shrink-0 text-xs text-slate-400">{humanSize(a.size)}</span> : null}
            <Download className="h-4 w-4 shrink-0 text-navy-500" />
          </a>
        </li>
      ))}
    </ul>
  );
}
```


---

## `src/components/DeleteForm.tsx`

```tsx
'use client';

import { useActionState, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteFreePost } from '@/lib/actions';
import SubmitButton from './SubmitButton';

export default function DeleteForm({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState(deleteFreePost, null);

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="btn-danger">
        <Trash2 className="h-4 w-4" /> 삭제
      </button>
    );
  }
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input
        type="password"
        name="password"
        required
        autoFocus
        placeholder="비밀번호 입력"
        aria-label="삭제용 비밀번호"
        className="input !w-40 !py-2"
      />
      <SubmitButton className="btn-danger" pendingText="삭제 중…">
        삭제 확인
      </SubmitButton>
      <button type="button" onClick={() => setOpen(false)} className="btn-outline">
        취소
      </button>
      {state && !state.ok && (
        <p role="alert" className="w-full text-sm font-medium text-red-600">
          {state.message}
        </p>
      )}
    </form>
  );
}
```


---

## `src/components/Footer.tsx`

```tsx
import { Mail, MapPin, Phone } from 'lucide-react';
import type { Settings } from '@/lib/types';

export default function Footer({ s }: { s: Settings }) {
  return (
    <footer className="bg-navy-950 text-sm text-white/70">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <p className="text-base font-bold text-white">{s.unionName}</p>
        <ul className="mt-3 space-y-1.5">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {s.footerAddress}
          </li>
          <li className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> 전화 {s.footerPhone}
            </span>
            {s.footerFax && <span>팩스 {s.footerFax}</span>}
          </li>
          {s.footerEmail && (
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> {s.footerEmail}
            </li>
          )}
        </ul>
        <p className="mt-5 text-xs text-white/50">
          © {new Date().getFullYear()} {s.unionName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
```


---

## `src/components/FreePostForm.tsx`

```tsx
'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { createFreePost, updateFreePost } from '@/lib/actions';
import SubmitButton from './SubmitButton';

export default function FreePostForm({
  mode,
  post,
}: {
  mode: 'create' | 'edit';
  post?: { id: string; author: string; title: string; content: string };
}) {
  const [state, action] = useActionState(mode === 'create' ? createFreePost : updateFreePost, null);

  return (
    <form action={action} className="space-y-5">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="author" className="label">
            닉네임 <span className="text-red-500">*</span>
          </label>
          <input
            id="author"
            name="author"
            required
            maxLength={20}
            defaultValue={post?.author}
            readOnly={mode === 'edit'}
            className="input read-only:bg-slate-100"
          />
        </div>
        <div>
          <label htmlFor="password" className="label">
            비밀번호 <span className="text-red-500">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={4}
            maxLength={30}
            autoComplete="new-password"
            placeholder={mode === 'create' ? '수정/삭제 시 필요 (4자 이상)' : '글 작성 시 입력한 비밀번호'}
            className="input"
          />
        </div>
      </div>
      <div>
        <label htmlFor="title" className="label">
          제목 <span className="text-red-500">*</span>
        </label>
        <input id="title" name="title" required minLength={2} maxLength={100} defaultValue={post?.title} className="input" />
      </div>
      <div>
        <label htmlFor="content" className="label">
          내용 <span className="text-red-500">*</span>
        </label>
        <textarea id="content" name="content" required maxLength={5000} rows={12} defaultValue={post?.content} className="input resize-y" />
      </div>

      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <Link href={post ? `/community/free/${post.id}` : '/community/free'} className="btn-outline">
          취소
        </Link>
        <SubmitButton>{mode === 'create' ? '등록' : '수정 완료'}</SubmitButton>
      </div>
    </form>
  );
}
```


---

## `src/components/HeroSlider.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface HeroSlide {
  id: string;
  image_url: string | null;
  title: string;
  subtitle: string;
}

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count, paused]);

  const go = (n: number) => setIdx((n + count) % count);

  return (
    <section
      className="relative overflow-hidden rounded-3xl bg-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="메인 배너"
    >
      {/* 모든 슬라이드를 같은 칸에 겹쳐 두고 투명도만 바꿔서 높이가 흔들리지 않게 함 */}
      <div className="grid">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={cn(
              'col-start-1 row-start-1 grid grid-rows-[auto_1fr] transition-opacity duration-700 md:grid-cols-[1.05fr_1fr] md:grid-rows-1',
              i === idx ? 'opacity-100' : 'pointer-events-none opacity-0',
            )}
            aria-hidden={i !== idx}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
          >
            <div className="flex flex-col justify-center px-7 pb-2 pt-9 md:px-12 md:py-14">
              <h2 className="whitespace-pre-line text-[28px] font-extrabold leading-[1.25] tracking-tight text-slate-900 md:text-[44px]">
                {s.title}
              </h2>
              {s.subtitle && (
                <p className="mt-3 text-sm text-slate-700 md:mt-5 md:text-lg">{s.subtitle}</p>
              )}
            </div>
            <div className="flex min-h-[170px] items-end justify-end md:min-h-[340px]">
              {s.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.image_url}
                  alt=""
                  className="max-h-[260px] w-full object-contain object-bottom md:max-h-[420px] md:object-right-bottom"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <div className="absolute bottom-4 left-7 flex items-center gap-2 md:bottom-7 md:left-12">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`${i + 1}번 배너 보기`}
                aria-current={i === idx}
                className={cn('h-1.5 rounded-full transition-all', i === idx ? 'w-12 bg-navy-500' : 'w-8 bg-slate-300 hover:bg-slate-400')}
              />
            ))}
          </div>
          <div className="absolute right-4 top-4 hidden gap-1 md:flex">
            <button
              type="button"
              onClick={() => go(idx - 1)}
              className="rounded-full bg-white/80 p-1.5 text-slate-600 shadow hover:bg-white"
              aria-label="이전 배너"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(idx + 1)}
              className="rounded-full bg-white/80 p-1.5 text-slate-600 shadow hover:bg-white"
              aria-label="다음 배너"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
```


---

## `src/components/MonthCalendar.tsx`

```tsx
import { monthMatrix, todayKst } from '@/lib/date';
import type { EventItem } from '@/lib/types';
import { EVENT_COLORS } from '@/lib/ui';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export default function MonthCalendar({
  year,
  month,
  events,
  compact = false,
}: {
  year: number;
  month: number;
  events: EventItem[];
  compact?: boolean;
}) {
  const weeks = monthMatrix(year, month);
  const today = todayKst();
  const on = (d: string) => events.filter((e) => e.start_date <= d && e.end_date >= d);

  return (
    <div role="grid" aria-label={`${year}년 ${month}월 달력`}>
      <div role="row" className="grid grid-cols-7 text-center text-xs font-semibold">
        {WEEKDAYS.map((w, i) => (
          <div
            key={w}
            role="columnheader"
            className={cn('py-1.5', i === 0 ? 'text-red-500' : i === 6 ? 'text-sky-600' : 'text-slate-500')}
          >
            {w}
          </div>
        ))}
      </div>
      {weeks.map((week, wi) => (
        <div role="row" key={wi} className="grid grid-cols-7 border-t border-slate-200">
          {week.map((d, di) => {
            if (!d) return <div role="gridcell" key={di} className={compact ? 'h-9' : 'min-h-24 bg-slate-50/60'} />;
            const evs = on(d);
            const dayNum = Number(d.slice(8));
            const isToday = d === today;
            const numColor = di === 0 ? 'text-red-500' : di === 6 ? 'text-sky-600' : 'text-slate-700';

            if (compact) {
              return (
                <div
                  role="gridcell"
                  key={d}
                  className="flex h-9 flex-col items-center justify-center"
                  title={evs.map((e) => e.title).join(', ') || undefined}
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 items-center justify-center rounded-full text-[11px]',
                      isToday ? 'bg-navy font-bold text-white' : numColor,
                    )}
                  >
                    {dayNum}
                  </span>
                  <span className="mt-0.5 flex h-1 gap-0.5">
                    {evs.slice(0, 3).map((e) => (
                      <span key={e.id} className={cn('h-1 w-1 rounded-full', EVENT_COLORS[e.color]?.dot ?? 'bg-sky-500')} />
                    ))}
                  </span>
                </div>
              );
            }

            return (
              <div role="gridcell" key={d} className="min-h-20 border-l border-slate-100 p-1 first:border-l-0 md:min-h-28 md:p-1.5">
                <span
                  className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold md:text-sm',
                    isToday ? 'bg-navy text-white' : numColor,
                  )}
                >
                  {dayNum}
                </span>
                <div className="mt-1 space-y-0.5">
                  {evs.slice(0, 3).map((e) => (
                    <div
                      key={e.id}
                      title={e.title}
                      className={cn('truncate rounded px-1 py-0.5 text-[10px] font-medium md:text-xs', EVENT_COLORS[e.color]?.chip ?? EVENT_COLORS.blue.chip)}
                    >
                      {e.title}
                    </div>
                  ))}
                  {evs.length > 3 && <div className="px-1 text-[10px] text-slate-400">+{evs.length - 3}건</div>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
```


---

## `src/components/PageHeader.tsx`

```tsx
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export default function PageHeader({
  section,
  title,
  desc,
}: {
  section: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="border-b border-slate-200 pb-5">
      <nav aria-label="현재 위치" className="mb-2 flex items-center gap-1 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy" aria-label="홈">
          <Home className="h-3.5 w-3.5" />
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span>{section}</span>
        <ChevronRight className="h-3 w-3" />
        <span className="font-semibold text-slate-700">{title}</span>
      </nav>
      <h1 className="text-2xl font-extrabold text-navy md:text-3xl">{title}</h1>
      {desc && <p className="mt-2 text-sm text-slate-600 md:text-base">{desc}</p>}
    </div>
  );
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 lg:px-10 lg:py-12">{children}</div>;
}
```


---

## `src/components/Pagination.tsx`

```tsx
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Pagination({
  page,
  total,
  pageSize,
  basePath,
  query = {},
}: {
  page: number;
  total: number;
  pageSize: number;
  basePath: string;
  query?: Record<string, string | undefined>;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;

  const href = (p: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) if (v) sp.set(k, v);
    if (p > 1) sp.set('page', String(p));
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const nums = Array.from({ length: Math.min(5, pages) }, (_, i) => start + i);

  const item = 'inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-sm';
  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="페이지 이동">
      {page > 1 && (
        <Link href={href(page - 1)} className={cn(item, 'border-slate-200 hover:bg-slate-50')} aria-label="이전">
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
      {nums.map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? 'page' : undefined}
          className={cn(item, n === page ? 'border-navy bg-navy font-bold text-white' : 'border-slate-200 hover:bg-slate-50')}
        >
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className={cn(item, 'border-slate-200 hover:bg-slate-50')} aria-label="다음">
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  );
}
```


---

## `src/components/SearchBar.tsx`

```tsx
import { Search } from 'lucide-react';

/** GET 방식 검색 폼 (서버 컴포넌트, 자바스크립트 불필요) */
export default function SearchBar({ q, action }: { q?: string; action: string }) {
  return (
    <form action={action} method="get" role="search" className="flex gap-2">
      <input
        type="search"
        name="q"
        defaultValue={q}
        placeholder="제목 검색"
        aria-label="제목 검색"
        className="input !w-44 !py-2 sm:!w-60"
      />
      <button type="submit" className="btn-primary !px-3.5" aria-label="검색">
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
```


---

## `src/components/Sidebar.tsx`

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NAV, findSection } from '@/lib/nav';
import { cn } from '@/lib/utils';

interface Props {
  unionName: string;
  logoUrl: string;
  noticeTitle: string;
  phone: string;
  noticeText: string;
}

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
      <path
        d="M8 21c4-1 6-5 8-11 2 6 4 10 8 11"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Brand({ unionName, logoUrl }: { unionName: string; logoUrl: string }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-white" aria-label={`${unionName} 홈`}>
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="" className="h-9 w-auto max-w-[56px] object-contain" />
      ) : (
        <LogoMark className="h-9 w-9 shrink-0" />
      )}
      <span className="text-xl font-extrabold tracking-tight">{unionName}</span>
    </Link>
  );
}

export default function Sidebar({ unionName, logoUrl, noticeTitle, phone, noticeText }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  // 아코디언: 한 번에 하나만 펼침. 현재 페이지가 속한 대분류(홈이면 첫 번째)가 기본으로 열림
  const [openKey, setOpenKey] = useState<string | null>(findSection(pathname)?.key ?? NAV[0].key);

  useEffect(() => {
    setMobileOpen(false);
    const sec = findSection(pathname);
    if (sec) setOpenKey(sec.key);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* 모바일 상단바 */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between bg-navy px-4 lg:hidden">
        <Brand unionName={unionName} logoUrl={logoUrl} />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-2 text-white hover:bg-white/10"
          aria-label="메뉴 열기"
          aria-expanded={mobileOpen}
          aria-controls="site-sidebar"
        >
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {/* 모바일 오버레이 */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden',
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden
      />

      <aside
        id="site-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-navy text-white transition-transform duration-300',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="주 메뉴"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-6 pt-2 lg:h-24 lg:pt-4">
          <Brand unionName={unionName} logoUrl={logoUrl} />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-2 hover:bg-white/10 lg:hidden"
            aria-label="메뉴 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 pb-4">
          <ul className="space-y-1">
            {NAV.map((section) => {
              const open = openKey === section.key;
              const panelId = `nav-${section.key}`;
              return (
                <li key={section.key}>
                  <button
                    type="button"
                    onClick={() => setOpenKey(open ? null : section.key)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between rounded-md py-3 text-left text-[19px] font-bold hover:text-navy-300"
                  >
                    {section.label}
                    <ChevronDown
                      className={cn('h-4 w-4 text-white/60 transition-transform duration-300', open && 'rotate-180')}
                    />
                  </button>
                  <div
                    id={panelId}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <ul className="ml-1 overflow-hidden border-l border-white/20" inert={!open}>
                      {section.children.map((c) => {
                        const active = pathname === c.href || pathname.startsWith(c.href + '/');
                        return (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={active ? 'page' : undefined}
                              className={cn(
                                'block py-2 pl-4 pr-2 text-[16px] transition-colors',
                                active
                                  ? 'border-l-2 border-white -ml-px font-bold text-white'
                                  : 'text-white/75 hover:text-white',
                              )}
                            >
                              {c.label}
                            </Link>
                          </li>
                        );
                      })}
                      <li aria-hidden className="h-2" />
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 좌측 배너 공지 / 문의 전화번호 (관리자에서 수정) */}
        <div className="m-5 mt-2 rounded-xl bg-white/10 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-300">
            <Phone className="h-3.5 w-3.5" /> {noticeTitle}
          </p>
          <a
            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
            className="mt-1 block text-2xl font-extrabold tracking-tight hover:underline"
          >
            {phone}
          </a>
          <p className="mt-1 text-xs leading-relaxed text-white/70">{noticeText}</p>
        </div>
      </aside>
    </>
  );
}
```


---

## `src/components/SubmitButton.tsx`

```tsx
'use client';

import { useFormStatus } from 'react-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SubmitButton({
  children,
  pendingText = '처리 중…',
  className = 'btn-primary',
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={cn(className)}>
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {pending ? pendingText : children}
    </button>
  );
}
```


---

## `src/components/Thumb.tsx`

```tsx
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** 이미지가 없을 때는 그라데이션 자리표시자를 보여줍니다 */
export default function Thumb({ src, alt = '', className }: { src?: string | null; alt?: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" className={cn('h-full w-full object-cover', className)} />;
  }
  return (
    <div
      className={cn('flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-100 to-slate-200', className)}
      aria-hidden
    >
      <ImageIcon className="h-8 w-8 text-navy-300" />
    </div>
  );
}
```


---

## `src/components/admin/AdminNav.tsx`

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, CircleHelp, FileText, Image as ImageIcon, Inbox, LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { adminLogout } from '@/app/admin/actions';
import { cn } from '@/lib/utils';

const ITEMS = [
  { href: '/admin', label: '대시보드', icon: LayoutDashboard, exact: true },
  { href: '/admin/banners', label: '메인 배너', icon: ImageIcon },
  { href: '/admin/settings', label: '사이트 설정', icon: Settings },
  { href: '/admin/posts', label: '게시글·자료', icon: FileText },
  { href: '/admin/faq', label: 'FAQ', icon: CircleHelp },
  { href: '/admin/events', label: '캘린더', icon: Calendar },
  { href: '/admin/applications', label: '접수 내역', icon: Inbox },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 bg-navy text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4">
        <Link href="/admin" className="shrink-0 py-3 text-base font-extrabold">
          관리자
        </Link>
        <nav className="flex flex-1 gap-1 overflow-x-auto py-2" aria-label="관리자 메뉴">
          {ITEMS.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-sm',
                  active ? 'bg-white/20 font-bold' : 'text-white/75 hover:bg-white/10 hover:text-white',
                )}
              >
                <Icon className="h-4 w-4" /> {label}
              </Link>
            );
          })}
        </nav>
        <Link href="/" target="_blank" className="hidden shrink-0 text-xs text-white/70 hover:text-white sm:block">
          사이트 보기 ↗
        </Link>
        <form action={adminLogout}>
          <button type="submit" className="flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-white/80 hover:bg-white/10">
            <LogOut className="h-4 w-4" /> 로그아웃
          </button>
        </form>
      </div>
    </header>
  );
}
```


---

## `src/components/admin/ConfirmButton.tsx`

```tsx
'use client';

import { useFormStatus } from 'react-dom';

/** 삭제 같은 되돌릴 수 없는 작업 전에 확인창을 띄우는 제출 버튼 */
export default function ConfirmButton({
  message,
  children,
  className = 'btn-danger',
}: {
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
```


---

## `src/components/admin/FileInput.tsx`

```tsx
'use client';

import { useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * 관리자 파일 선택 칸.
 * - 사진은 업로드 전에 브라우저에서 긴 변 기준 maxPx 로 줄여(JPEG) 용량을 크게 줄입니다.
 * - 같은 폼의 모든 파일 합계가 limitMb 를 넘으면 선택을 취소하고 안내합니다.
 *   (Vercel 은 요청 한 번에 약 4.5MB 까지만 받기 때문)
 */
export default function FileInput({
  name,
  accept,
  multiple,
  limitMb,
  resize = false,
  maxPx = 1600,
  label,
}: {
  name: string;
  accept?: string;
  multiple?: boolean;
  limitMb: number;
  resize?: boolean;
  maxPx?: number;
  label?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function shrink(file: File): Promise<File> {
    if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') return file;
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, maxPx / Math.max(bmp.width, bmp.height));
      const keepPng = file.type === 'image/png' && file.size < 600 * 1024; // 작은 PNG(로고 등)는 투명도 유지
      if (scale === 1 && (keepPng || file.size < 500 * 1024)) return file;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bmp.width * scale);
      canvas.height = Math.round(bmp.height * scale);
      canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      const type = keepPng ? 'image/png' : 'image/jpeg';
      const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, type, 0.85));
      if (!blob || blob.size >= file.size) return file;
      const base = file.name.replace(/\.[^.]+$/, '');
      return new File([blob], keepPng ? `${base}.png` : `${base}.jpg`, { type });
    } catch {
      return file; // 변환 불가(HEIC 등)면 원본 그대로
    }
  }

  async function onChange() {
    const input = ref.current;
    if (!input?.files?.length) {
      setMsg(null);
      return;
    }
    setBusy(true);
    let files = Array.from(input.files);
    if (resize) files = await Promise.all(files.map(shrink));
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    input.files = dt.files;

    // 같은 폼 안의 모든 파일 칸 합계 확인
    const form = input.form;
    const all = form ? Array.from(form.querySelectorAll<HTMLInputElement>('input[type=file]')) : [input];
    const total = all.reduce((sum, el) => sum + Array.from(el.files ?? []).reduce((s, f) => s + f.size, 0), 0);
    const mb = (n: number) => (n / 1048576).toFixed(1);
    if (total > limitMb * 1048576) {
      input.value = '';
      setMsg({
        ok: false,
        text: `한 번에 올릴 수 있는 파일 합계는 ${limitMb}MB입니다 (선택: ${mb(total)}MB). 파일을 나눠서 여러 번 저장해 주세요.`,
      });
    } else {
      setMsg({ ok: true, text: `${files.length}개 선택 · 합계 ${mb(total)}MB${resize ? ' (사진은 자동으로 줄였습니다)' : ''}` });
    }
    setBusy(false);
  }

  return (
    <div>
      <input
        ref={ref}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        aria-label={label}
        className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-navy-50 file:px-3.5 file:py-2 file:font-semibold file:text-navy"
      />
      {busy && (
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <Loader2 className="h-3 w-3 animate-spin" /> 사진 크기를 줄이는 중…
        </p>
      )}
      {!busy && msg && <p className={`mt-1 text-xs ${msg.ok ? 'text-slate-500' : 'font-semibold text-red-600'}`}>{msg.text}</p>}
    </div>
  );
}
```


---

## `src/components/admin/LoginForm.tsx`

```tsx
'use client';

import { useActionState } from 'react';
import { Lock } from 'lucide-react';
import { adminLogin } from '@/app/admin/actions';
import SubmitButton from '@/components/SubmitButton';

export default function LoginForm({ configured, devPassword }: { configured: boolean; devPassword: boolean }) {
  const [state, action] = useActionState(adminLogin, null);
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-50 px-4">
      <form action={action} className="card w-full max-w-sm space-y-5 p-8">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white">
            <Lock className="h-6 w-6" />
          </span>
          <h1 className="mt-3 text-xl font-extrabold text-navy">관리자 로그인</h1>
          <p className="mt-1 text-sm text-slate-500">관리자 비밀번호를 입력해 주세요.</p>
        </div>

        {!configured ? (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            서버에 <code>ADMIN_PASSWORD</code> 환경변수가 설정되지 않아 로그인할 수 없습니다. 환경변수를 등록한 뒤 다시 배포해 주세요.
          </p>
        ) : (
          <>
            <div>
              <label htmlFor="password" className="label">
                비밀번호
              </label>
              <input id="password" name="password" type="password" required autoFocus autoComplete="current-password" className="input" />
            </div>
            {devPassword && (
              <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                개발 모드: <code>ADMIN_PASSWORD</code> 가 비어 있어 임시 비밀번호 <b>admin1234</b> 를 사용 중입니다.
              </p>
            )}
            {state && !state.ok && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {state.message}
              </p>
            )}
            <SubmitButton className="btn-primary w-full py-3" pendingText="확인 중…">
              로그인
            </SubmitButton>
          </>
        )}
      </form>
    </div>
  );
}
```


---

## `src/components/admin/ui.tsx`

```tsx
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export function AdminTitle({ title, desc, children }: { title: string; desc?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">{title}</h1>
        {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

/** ?saved=1 / ?error=... 결과 메시지 */
export function Flash({ saved, error }: { saved?: string; error?: string }) {
  if (error) {
    return (
      <p role="alert" className="mb-5 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
      </p>
    );
  }
  if (saved) {
    return (
      <p role="status" className="mb-5 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
        <CheckCircle2 className="h-4 w-4" /> 저장되었습니다.
      </p>
    );
  }
  return null;
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card mb-6 p-5 md:p-6">
      <h2 className="mb-4 border-b border-slate-100 pb-3 text-base font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

export const adminPage = 'mx-auto w-full max-w-6xl px-4 py-8';
```


---

## `src/lib/actions.ts`

```ts
'use server';

import { redirect } from 'next/navigation';
import { hashPassword, verifyPassword } from './auth';
import { dbDelete, dbGet, dbInsert, dbUpdate } from './db';
import type { Application, ApplicationType, Post } from './types';

export type FormState = { ok: boolean; message: string } | null;

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? '').trim().slice(0, max);
const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;

// ───────────── 조합가입신청 / 고충상담 접수 (로그인 없이 누구나) ─────────────
export async function submitApplication(_prev: FormState, fd: FormData): Promise<FormState> {
  // 스팸 봇 방지용 허니팟: 사람이 볼 수 없는 칸이 채워져 있으면 조용히 성공 처리
  if (str(fd, 'website')) return { ok: true, message: '접수되었습니다.' };

  const type = str(fd, 'type') as ApplicationType;
  if (!['join', 'labor', 'injury'].includes(type)) return { ok: false, message: '잘못된 요청입니다.' };

  const name = str(fd, 'name', 30);
  const phone = str(fd, 'phone', 20);
  const region = str(fd, 'region', 100);
  const referrer = str(fd, 'referrer', 50);
  const title = str(fd, 'title', 100);
  const content = str(fd, 'content', 3000);
  const isSecret = fd.get('is_secret') === 'on';

  if (name.length < 2) return { ok: false, message: '이름을 2자 이상 입력해 주세요.' };
  if (!PHONE_RE.test(phone)) return { ok: false, message: '연락처를 올바르게 입력해 주세요. (예: 010-1234-5678)' };
  if (fd.get('consent') !== 'on') return { ok: false, message: '개인정보 수집·이용에 동의해 주세요.' };
  if (type === 'join' && region.length < 1) return { ok: false, message: '소속/지역을 입력해 주세요.' };
  if (type !== 'join') {
    if (title.length < 2) return { ok: false, message: '상담 제목을 입력해 주세요.' };
    if (content.length < 5) return { ok: false, message: '상담 내용을 5자 이상 입력해 주세요.' };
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
      is_secret: type === 'join' ? false : isSecret,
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
        : '상담 신청이 접수되었습니다. 담당자가 확인 후 남겨주신 연락처로 연락드리겠습니다.',
  };
}

// ───────────── 자유게시판 (닉네임 + 비밀번호) ─────────────
export async function createFreePost(_prev: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, 'website')) redirect('/community/free');

  const author = str(fd, 'author', 20);
  const password = String(fd.get('password') ?? '');
  const title = str(fd, 'title', 100);
  const content = str(fd, 'content', 5000);

  if (author.length < 1) return { ok: false, message: '닉네임을 입력해 주세요.' };
  if (password.length < 4 || password.length > 30) return { ok: false, message: '비밀번호는 4~30자로 입력해 주세요.' };
  if (title.length < 2) return { ok: false, message: '제목을 2자 이상 입력해 주세요.' };
  if (content.length < 2) return { ok: false, message: '내용을 입력해 주세요.' };

  let id: string;
  try {
    const row = await dbInsert<Post>('posts', {
      board: 'free',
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
  redirect(`/community/free/${id}`);
}

async function loadFreePost(id: string): Promise<Post | null> {
  const p = await dbGet<Post>('posts', id);
  return p && p.board === 'free' ? p : null;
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
  redirect(`/community/free/${id}`);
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
  redirect('/community/free');
}
```


---

## `src/lib/auth.ts`

```ts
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
```


---

## `src/lib/date.ts`

```ts
// 모든 날짜 처리는 한국 표준시(KST, UTC+9) 기준으로 합니다.
const KST_OFFSET = 9 * 60 * 60 * 1000;

export function kstNow(): Date {
  return new Date(Date.now() + KST_OFFSET);
}

/** 'YYYY-MM-DD' (KST) */
export function todayKst(): string {
  return kstNow().toISOString().slice(0, 10);
}

export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function ymd(y: number, m: number, d: number): string {
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** ISO 타임스탬프 → 'YYYY.MM.DD' (KST) */
export function formatDate(iso: string): string {
  const d = new Date(new Date(iso).getTime() + KST_OFFSET);
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(new Date(iso).getTime() + KST_OFFSET);
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())} ${pad(
    d.getUTCHours(),
  )}:${pad(d.getUTCMinutes())}`;
}

/** 'YYYY-MM' 파싱. 잘못된 값이면 이번 달 */
export function parseYearMonth(value?: string): { year: number; month: number } {
  const m = /^(\d{4})-(\d{1,2})$/.exec(value ?? '');
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    if (year >= 2000 && year <= 2100 && month >= 1 && month <= 12) return { year, month };
  }
  const n = kstNow();
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1 };
}

export function shiftMonth(year: number, month: number, delta: number) {
  const idx = year * 12 + (month - 1) + delta;
  return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
}

export function monthKey(year: number, month: number): string {
  return `${year}-${pad(month)}`;
}

export function monthRange(year: number, month: number): { from: string; to: string } {
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return { from: ymd(year, month, 1), to: ymd(year, month, last) };
}

/** 달력 격자: 주 단위 배열, 빈 칸은 null (일요일 시작) */
export function monthMatrix(year: number, month: number): (string | null)[][] {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(ymd(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (string | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
```


---

## `src/lib/db.ts`

```ts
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
```


---

## `src/lib/defaults.ts`

```ts
import type { Settings } from './types';

export const DEFAULT_SETTINGS: Settings = {
  unionName: '전국노동조합',
  logoUrl: '',
  sidebarNoticeTitle: '고충상담 전화',
  sidebarPhone: '02-1234-5678',
  sidebarNoticeText: '평일 09:00 ~ 18:00 · 상담 내용은 비밀이 보장됩니다.',
  quickMenus: [
    { label: '고충상담', href: '/counsel/labor', icon: 'phone' },
    { label: '조합가입안내', href: '/join/benefits', icon: 'user' },
    { label: '단체협약', href: '/archive/agreement', icon: 'file' },
  ],
  footerAddress: '서울특별시 ○○구 ○○로 123, 노동회관 5층',
  footerPhone: '02-1234-5678',
  footerFax: '02-1234-5679',
  footerEmail: 'union@example.org',
  cmsLabel: 'CMS 자동이체 신청',
  cmsUrl: '',
  introText:
    '전국노동조합은 노동자의 권리를 지키고, 더 나은 일터와 내일을 만들기 위해 모인 노동자들의 자주적 단결체입니다.\n\n' +
    '우리는 업종·고용형태·성별·연령에 관계없이 일하는 모든 사람이 존엄하게 일할 수 있는 사회를 목표로 합니다. ' +
    '임금·근로시간·안전보건·고용안정 등 일터의 문제를 함께 해결하고, 단체교섭과 노동법 개정 활동, 교육·상담 사업을 펼치고 있습니다.\n\n' +
    '주요 활동\n' +
    '· 단체교섭 및 단체협약 체결 지원\n' +
    '· 노동·산재 상담 및 권리구제 지원\n' +
    '· 조합원 교육 및 노동법률 정보 제공\n' +
    '· 노동환경 개선을 위한 정책 제안과 연대 활동',
  chairmanName: '홍길동',
  chairmanTitle: '전국노동조합 위원장',
  greetingText:
    '조합원 여러분, 그리고 홈페이지를 찾아주신 모든 분께 인사드립니다.\n\n' +
    '노동조합은 혼자서는 해결하기 어려운 일터의 문제를 함께 풀어가는 가장 든든한 울타리입니다. ' +
    '우리는 작은 목소리도 소중히 듣고, 그 목소리가 모여 변화를 만든다고 믿습니다.\n\n' +
    '앞으로도 투명하고 민주적인 운영으로 조합원 여러분의 권리를 지키고, ' +
    '함께 일하는 모든 사람이 존중받는 일터를 만들어 가겠습니다. 많은 관심과 참여 부탁드립니다.\n\n' +
    '감사합니다.',
  benefitsText:
    '무료 노무·법률 상담|임금체불, 부당해고, 직장 내 괴롭힘 등 노동 문제를 전문 상담원이 안내합니다.\n' +
    '산재 신청 지원|산재 신청 절차 안내부터 승인 이후 권리구제까지 함께합니다.\n' +
    '단체협약 지원|사업장 단체교섭과 협약 체결에 필요한 자료와 자문을 제공합니다.\n' +
    '교육·강좌 참여|노동법, 안전보건, 조합 리더십 등 조합원 대상 교육에 참여할 수 있습니다.\n' +
    '조합원 복지 소식|제휴 혜택과 복지 정보를 가장 먼저 안내해 드립니다.\n' +
    '연대와 소통|공지, 성명서, 활동 소식을 통해 조합 활동을 투명하게 공유합니다.',
  directionsText:
    '지하철: ○호선 ○○역 3번 출구에서 도보 5분\n버스: ○○○, ○○○번 ○○정류장 하차\n주차: 건물 지하 주차장 이용 (방문 시 안내데스크 문의)',
  mapEmbedUrl: '',
  workHours: '평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00, 주말·공휴일 휴무)',
};
```


---

## `src/lib/mock-seed.ts`

```ts
import { randomUUID } from 'node:crypto';
import { hashPassword } from './auth';
import { DEFAULT_SETTINGS } from './defaults';
import { kstNow, ymd } from './date';
import type { Application, Banner, EventItem, Faq, Post, Settings } from './types';

export interface MockData {
  settings: Settings;
  banners: Banner[];
  posts: Post[];
  faqs: Faq[];
  events: EventItem[];
  applications: Application[];
}

const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

function post(
  board: Post['board'],
  title: string,
  content: string,
  ago: number,
  extra: Partial<Post> = {},
): Post {
  return {
    id: randomUUID(),
    board,
    title,
    content,
    author: '관리자',
    images: [],
    attachments: [],
    pinned: false,
    views: Math.floor(Math.random() * 200) + 10,
    created_at: daysAgo(ago),
    ...extra,
  };
}

export function buildSeed(): MockData {
  const now = kstNow();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth() + 1;

  const sample = [{ name: '샘플_첨부파일.txt', url: '/mock/sample.txt', size: 120 }];

  return {
    settings: { ...DEFAULT_SETTINGS },
    banners: [
      {
        id: randomUUID(),
        image_url: '/mock/hero-people.png',
        title: '노동자의 권리를 지키는\n든든한 동반자',
        subtitle: '우리는 하나가 되어 더 나은 내일을 만듭니다',
        sort_order: 1,
        active: true,
      },
      {
        id: randomUUID(),
        image_url: '/mock/hero-people.png',
        title: '혼자 고민하지 마세요\n함께 해결합니다',
        subtitle: '임금체불·부당해고·산재, 지금 바로 고충상담을 신청하세요',
        sort_order: 2,
        active: true,
      },
    ],
    posts: [
      post('notice', '[중요] 2027년 정기 대의원대회 개최 안내', '정기 대의원대회를 아래와 같이 개최하오니 대의원 여러분의 많은 참석 바랍니다.\n\n일시: 추후 공지\n장소: 노동회관 대강당', 1, { pinned: true }),
      post('notice', '조합원 교육 프로그램 신청 안내', '2027년 상반기 조합원 교육 프로그램 신청을 받습니다.', 3),
      post('notice', '연말연시 사무실 운영 안내', '연말연시 휴무 일정을 안내드립니다.', 5),
      post('notice', '노동법률 상담 요일 변경 안내', '매주 화·목 오후 상담이 진행됩니다.', 8),
      post('notice', '조합비 CMS 자동이체 신청 안내', '조합비 CMS 자동이체 신청 방법을 안내합니다.', 12),
      post('notice', '조합 홈페이지가 새롭게 개편되었습니다', '더 쉽고 편리한 홈페이지로 새롭게 찾아뵙습니다.', 15),
      post('notice', '산재 상담 창구 운영 안내', '산재 신청·권리구제 상담 창구를 운영합니다.', 20),
      post('press', '[성명서] 노동자의 안전한 일터를 위한 중대재해 예방 대책을 촉구한다', '일터에서 노동자가 더 이상 목숨을 잃지 않도록 실효성 있는 대책을 촉구합니다.', 2),
      post('press', '[보도자료] 전국노동조합, 노동환경 실태조사 결과 발표', '조합원 설문조사를 통해 노동환경 실태를 분석한 결과를 발표합니다.', 9),
      post('press', '[성명서] 최저임금 현실화를 촉구하는 노동계 공동성명', '물가 상승을 반영한 최저임금 현실화를 촉구합니다.', 18),
      post('gallery', '2026 정기 조합원 대회', '정기 조합원 대회 현장 사진입니다.', 4),
      post('gallery', '노동법 교육 세미나', '노동법 교육 세미나 현장입니다.', 11),
      post('gallery', '지역 간담회', '지역 조합원 간담회 사진입니다.', 19),
      post('gallery', '연대 집회 현장', '연대 집회 사진입니다.', 27),
      post('agreement', '표준 단체협약(안) 2026', '단체교섭 시 참고할 수 있는 표준 단체협약(안)입니다.', 6, { attachments: sample }),
      post('agreement', '조합 규약', '전국노동조합 규약 전문입니다.', 40, { attachments: sample }),
      post('law', '근로기준법 핵심 해설', '임금, 근로시간, 휴가 등 핵심 조항을 쉽게 정리했습니다.', 7, { attachments: sample }),
      post('law', '산업재해보상보험법 신청 가이드', '산재 신청 절차와 필요 서류를 안내합니다.', 22, { attachments: sample }),
      post('education', '신규 조합원 교육 자료', '신규 조합원을 위한 기초 교육 자료입니다.', 10, { attachments: sample }),
      post('free', '안녕하세요, 신규 가입했습니다', '앞으로 잘 부탁드립니다!', 2, { author: '새내기', password_hash: hashPassword('1234') }),
      post('free', '교육 신청 문의드려요', '상반기 교육은 언제부터 신청 가능한가요?', 6, { author: '궁금이', password_hash: hashPassword('1234') }),
    ],
    faqs: [
      { id: randomUUID(), question: '조합 가입 자격이 어떻게 되나요?', answer: '업종과 고용형태에 관계없이 일하는 모든 노동자가 가입할 수 있습니다. 조합가입신청 메뉴에서 신청해 주세요.', sort_order: 1 },
      { id: randomUUID(), question: '조합비는 얼마인가요?', answer: '조합비는 규약에 따라 정해지며, CMS 자동이체로 편리하게 납부할 수 있습니다. 자세한 사항은 사무실로 문의해 주세요.', sort_order: 2 },
      { id: randomUUID(), question: '상담 내용은 비밀이 보장되나요?', answer: '네. 상담 신청 시 "비밀글"로 설정하면 담당자만 내용을 확인하며, 상담 내용은 본인 동의 없이 외부에 공개되지 않습니다.', sort_order: 3 },
      { id: randomUUID(), question: '산재 신청도 도와주나요?', answer: '산재상담/지원 메뉴에서 상담을 신청하시면 신청 절차 안내와 권리구제를 도와드립니다.', sort_order: 4 },
    ],
    events: [
      { id: randomUUID(), title: '정기 운영위원회', start_date: ymd(y, m, 3), end_date: ymd(y, m, 3), color: 'purple', description: '' },
      { id: randomUUID(), title: '조합원 교육', start_date: ymd(y, m, 9), end_date: ymd(y, m, 10), color: 'blue', description: '노동법 기초 교육' },
      { id: randomUUID(), title: '단체교섭', start_date: ymd(y, m, 14), end_date: ymd(y, m, 14), color: 'red', description: '' },
      { id: randomUUID(), title: '지역 간담회', start_date: ymd(y, m, 21), end_date: ymd(y, m, 22), color: 'green', description: '' },
      { id: randomUUID(), title: '연말 조합원 모임', start_date: ymd(y, m, 28), end_date: ymd(y, m, 28), color: 'orange', description: '' },
    ],
    applications: [
      { id: randomUUID(), type: 'join', name: '김철수', phone: '010-1234-5678', region: '서울 / ○○제조', referrer: '이영희', title: '', content: '', is_secret: false, status: 'pending', created_at: daysAgo(1) },
      { id: randomUUID(), type: 'labor', name: '박민수', phone: '010-2222-3333', region: '경기', referrer: '', title: '퇴직금 관련 문의', content: '퇴직금을 받지 못했습니다. 어떻게 해야 하나요?', is_secret: true, status: 'pending', created_at: daysAgo(2) },
      { id: randomUUID(), type: 'injury', name: '최지은', phone: '010-4444-5555', region: '인천', referrer: '', title: '업무 중 부상 산재 신청', content: '작업 중 다쳐서 산재 신청을 하고 싶습니다.', is_secret: false, status: 'done', created_at: daysAgo(5) },
    ],
  };
}
```


---

## `src/lib/nav.ts`

```ts
export interface NavChild {
  label: string;
  href: string;
}
export interface NavSection {
  key: string;
  label: string;
  children: NavChild[];
}

export const NAV: NavSection[] = [
  {
    key: 'about',
    label: '노동조합소개',
    children: [
      { label: '노조소개', href: '/about/intro' },
      { label: '위원장인사말', href: '/about/greeting' },
      { label: '자주하는질문', href: '/about/faq' },
      { label: '오시는길', href: '/about/location' },
    ],
  },
  {
    key: 'join',
    label: '조합가입안내',
    children: [
      { label: '가입혜택안내', href: '/join/benefits' },
      { label: '조합가입신청', href: '/join/apply' },
    ],
  },
  {
    key: 'news',
    label: '소식마당',
    children: [
      { label: '공지사항', href: '/news/notice' },
      { label: '보도자료/성명서', href: '/news/press' },
      { label: '조합활동갤러리', href: '/news/gallery' },
      { label: '조합캘린더', href: '/news/calendar' },
    ],
  },
  {
    key: 'archive',
    label: '자료실',
    children: [
      { label: '단체협약/규약', href: '/archive/agreement' },
      { label: '노동법률자료', href: '/archive/law' },
      { label: '교육자료', href: '/archive/education' },
    ],
  },
  {
    key: 'counsel',
    label: '고충상담',
    children: [
      { label: '일반노무상담', href: '/counsel/labor' },
      { label: '산재상담/지원', href: '/counsel/injury' },
    ],
  },
  {
    key: 'community',
    label: '참여마당',
    children: [{ label: '자유게시판', href: '/community/free' }],
  },
];

export function findSection(pathname: string): NavSection | undefined {
  return NAV.find((s) => s.children.some((c) => pathname === c.href || pathname.startsWith(c.href + '/')));
}
```


---

## `src/lib/storage.ts`

```ts
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isSupabase, mockDataDir, supabase } from './db';
import type { Attachment } from './types';

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'uploads';
const MAX_BYTES = 25 * 1024 * 1024;

/** 관리자 폼 한 번에 올릴 수 있는 파일 합계(MB). Vercel 서버리스 요청 본문 한도(약 4.5MB)에 맞춤 */
export const UPLOAD_LIMIT_MB = process.env.VERCEL ? 4 : 20;

// 업로드 허용 확장자 (실행 파일/스크립트/HTML 등은 차단)
const ALLOWED_EXT = new Set([
  'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg',
  'pdf', 'hwp', 'hwpx', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv', 'zip',
]);

const MIME: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp',
  svg: 'image/svg+xml', pdf: 'application/pdf', txt: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8',
};

export function mimeFor(ext: string): string {
  return MIME[ext.toLowerCase()] ?? 'application/octet-stream';
}

function extOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i >= 0 ? name.slice(i + 1).toLowerCase() : '';
}

export function isFile(v: FormDataEntryValue | null): v is File {
  return typeof v === 'object' && v !== null && 'arrayBuffer' in v && (v as File).size > 0;
}

/** 파일 1개 업로드 → 공개 URL 반환. 저장 키는 랜덤(한글 파일명 안전), 원본 이름은 Attachment.name 에 보관 */
export async function uploadFile(file: File, folder = 'files'): Promise<Attachment> {
  const ext = extOf(file.name);
  if (!ALLOWED_EXT.has(ext)) {
    throw new Error(`허용되지 않는 파일 형식입니다: .${ext || '?'} (이미지, PDF, 한글, 오피스 문서, 압축파일만 가능)`);
  }
  if (file.size > MAX_BYTES) throw new Error(`파일이 너무 큽니다 (최대 25MB): ${file.name}`);

  const key = `${folder}/${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());

  if (isSupabase) {
    const { error } = await supabase().storage.from(BUCKET).upload(key, buf, {
      contentType: file.type || mimeFor(ext),
      upsert: false,
    });
    if (error) throw new Error(`파일 업로드 실패: ${error.message}`);
    const { data } = supabase().storage.from(BUCKET).getPublicUrl(key);
    return { name: file.name, url: data.publicUrl, size: file.size };
  }

  // Mock: .data/uploads/<flat-name> 에 저장하고 /api/files/<flat-name> 으로 제공
  const flat = key.replace('/', '__');
  const dir = path.join(mockDataDir(), 'uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, flat), buf);
  return { name: file.name, url: `/api/files/${flat}`, size: file.size };
}

export async function uploadMany(files: FormDataEntryValue[], folder: string): Promise<Attachment[]> {
  const out: Attachment[] = [];
  for (const f of files) if (isFile(f)) out.push(await uploadFile(f, folder));
  return out;
}

/** 업로드된 파일 삭제 (실패해도 무시) */
export async function removeFile(url: string): Promise<void> {
  try {
    if (isSupabase) {
      const marker = `/object/public/${BUCKET}/`;
      const i = url.indexOf(marker);
      if (i >= 0) await supabase().storage.from(BUCKET).remove([decodeURIComponent(url.slice(i + marker.length))]);
    } else if (url.startsWith('/api/files/')) {
      const flat = path.basename(url.slice('/api/files/'.length).split('?')[0]);
      await fs.rm(path.join(mockDataDir(), 'uploads', flat), { force: true });
    }
  } catch {
    /* ignore */
  }
}
```


---

## `src/lib/types.ts`

```ts
export type Board =
  | 'notice'
  | 'press'
  | 'gallery'
  | 'agreement'
  | 'law'
  | 'education'
  | 'free';

export interface Attachment {
  name: string;
  url: string;
  size?: number;
}

export interface Post {
  id: string;
  board: Board;
  title: string;
  content: string;
  author: string;
  /** 자유게시판 전용 — 절대 클라이언트 컴포넌트로 넘기지 마세요 */
  password_hash?: string | null;
  images: string[];
  attachments: Attachment[];
  pinned: boolean;
  views: number;
  created_at: string;
}

export interface Banner {
  id: string;
  image_url: string | null;
  title: string;
  subtitle: string;
  sort_order: number;
  active: boolean;
  created_at?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export type EventColor = 'navy' | 'blue' | 'red' | 'green' | 'purple' | 'orange';

export interface EventItem {
  id: string;
  title: string;
  start_date: string; // YYYY-MM-DD
  end_date: string; // YYYY-MM-DD
  color: EventColor;
  description: string;
}

export type ApplicationType = 'join' | 'labor' | 'injury';
export type ApplicationStatus = 'pending' | 'done';

export interface Application {
  id: string;
  type: ApplicationType;
  name: string;
  phone: string;
  region: string;
  referrer: string;
  title: string;
  content: string;
  is_secret: boolean;
  status: ApplicationStatus;
  created_at: string;
}

export type QuickIcon = 'phone' | 'user' | 'file' | 'calendar' | 'megaphone' | 'image';

export interface QuickMenu {
  label: string;
  href: string;
  icon: QuickIcon;
}

export interface Settings {
  unionName: string;
  logoUrl: string;
  // 좌측 사이드바 하단 안내 배너
  sidebarNoticeTitle: string;
  sidebarPhone: string;
  sidebarNoticeText: string;
  // 퀵메뉴 카드 (3개)
  quickMenus: QuickMenu[];
  // 푸터
  footerAddress: string;
  footerPhone: string;
  footerFax: string;
  footerEmail: string;
  // CMS 자동이체 외부 링크
  cmsLabel: string;
  cmsUrl: string;
  // 페이지 본문
  introText: string;
  chairmanName: string;
  chairmanTitle: string;
  greetingText: string;
  benefitsText: string; // 한 줄에 하나: "제목|설명"
  directionsText: string;
  mapEmbedUrl: string;
  workHours: string;
}

export const BOARD_LABEL: Record<Board, string> = {
  notice: '공지사항',
  press: '보도자료/성명서',
  gallery: '조합활동갤러리',
  agreement: '단체협약/규약',
  law: '노동법률자료',
  education: '교육자료',
  free: '자유게시판',
};

export const APPLICATION_LABEL: Record<ApplicationType, string> = {
  join: '조합가입신청',
  labor: '일반노무상담',
  injury: '산재상담/지원',
};
```


---

## `src/lib/ui.ts`

```ts
import type { EventColor } from './types';

export const EVENT_COLORS: Record<EventColor, { chip: string; dot: string; label: string }> = {
  navy: { chip: 'bg-navy text-white', dot: 'bg-navy', label: '네이비' },
  blue: { chip: 'bg-sky-100 text-sky-800', dot: 'bg-sky-500', label: '파랑' },
  red: { chip: 'bg-red-100 text-red-700', dot: 'bg-red-500', label: '빨강' },
  green: { chip: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500', label: '초록' },
  purple: { chip: 'bg-violet-100 text-violet-800', dot: 'bg-violet-500', label: '보라' },
  orange: { chip: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500', label: '주황' },
};
```


---

## `src/lib/utils.ts`

```ts
export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function humanSize(bytes?: number): string {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

/** 첨부파일 다운로드 링크 (Supabase Storage / 로컬 Mock 라우트 모두 ?download= 지원) */
export function downloadHref(url: string, name: string): string {
  if (!url.startsWith('http') && !url.startsWith('/api/files/')) return url; // 정적 파일
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}download=${encodeURIComponent(name)}`;
}

export function toInt(value: string | undefined, fallback = 1): number {
  const n = parseInt(value ?? '', 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/** 외부 링크 안전성 검사: http(s) 와 사이트 내부 경로만 허용 */
export function safeHref(value: string): string {
  const v = value.trim();
  if (v.startsWith('/') && !v.startsWith('//')) return v;
  if (/^https?:\/\//i.test(v)) return v;
  return '';
}
```
