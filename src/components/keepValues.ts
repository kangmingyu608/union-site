'use client';

import { startTransition, type FormEvent } from 'react';

/**
 * 폼 제출 시 입력값을 유지하는 제출 함수.
 * React 19 의 `<form action={...}>` 는 제출이 끝나면 폼을 자동으로 비워서,
 * 서버가 "소속을 입력해 주세요" 같은 오류를 돌려줄 때 사용자가 쓴 내용이 모두 지워집니다.
 * onSubmit 에서 직접 서버 액션을 호출하면 입력값이 그대로 남습니다.
 * (브라우저의 필수 입력 검사는 onSubmit 전에 그대로 동작합니다)
 */
export function keepValues(action: (fd: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
}
