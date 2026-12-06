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
