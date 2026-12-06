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
