'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { createFreePost, updateFreePost } from '@/lib/actions';
import type { CommunityBoard } from '@/lib/community';
import SubmitButton from './SubmitButton';
import { keepValues } from './keepValues';
import ConsentBox from './ConsentBox';

export default function FreePostForm({
  mode,
  board,
  post,
}: {
  mode: 'create' | 'edit';
  board: CommunityBoard;
  post?: { id: string; author: string; title: string; content: string };
}) {
  const [state, action, pending] = useActionState(mode === 'create' ? createFreePost : updateFreePost, null);

  return (
    <form onSubmit={keepValues(action)} className="space-y-5">
      <input type="hidden" name="board" value={board} />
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

      {mode === 'create' && (
        <ConsentBox
          items="닉네임, 비밀번호(암호화하여 저장)"
          purpose="게시글 작성 및 수정·삭제 시 본인 확인"
          retention="게시글 삭제 시 지체 없이 파기"
        />
      )}

      {state && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <Link href={post ? `/community/${board}/${post.id}` : `/community/${board}`} className="btn-outline">
          취소
        </Link>
        <SubmitButton pending={pending}>{mode === 'create' ? '등록' : '수정 완료'}</SubmitButton>
      </div>
    </form>
  );
}
