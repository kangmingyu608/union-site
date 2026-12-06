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
