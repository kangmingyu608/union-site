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
