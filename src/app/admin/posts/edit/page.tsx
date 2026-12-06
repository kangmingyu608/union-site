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
