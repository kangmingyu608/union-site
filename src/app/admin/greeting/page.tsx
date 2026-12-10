import Link from 'next/link';
import { ArrowDown, ArrowUp, ExternalLink, Trash2 } from 'lucide-react';
import ConfirmButton from '@/components/admin/ConfirmButton';
import FileInput from '@/components/admin/FileInput';
import { AdminTitle, Flash, Section, adminPage } from '@/components/admin/ui';
import SubmitButton from '@/components/SubmitButton';
import { isAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/db';
import { UPLOAD_LIMIT_MB } from '@/lib/storage';
import { addGreetingImages, deleteGreetingImage, moveGreetingImage } from '../actions';

export const metadata = { title: '위원장 인사말' };

export default async function GreetingAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  // 레이아웃의 로그인 화면만으로는 하위 페이지 실행/데이터 전송을 막지 못하므로 페이지에서도 반드시 확인
  if (!(await isAdmin())) return null;
  const sp = await searchParams;
  const { greetingImages: list } = await getSettings();

  return (
    <div className={adminPage}>
      <AdminTitle title="위원장 인사말 사진" desc="인사말을 사진(이미지)으로 올리면 사이트의 위원장인사말 화면에 사진이 그대로 보입니다.">
        <Link href="/about/greeting" target="_blank" className="btn-outline">
          <ExternalLink className="h-4 w-4" /> 사이트에서 보기
        </Link>
      </AdminTitle>
      <Flash {...sp} />

      <Section title="사진 올리기">
        <form action={addGreetingImages} className="space-y-3">
          <FileInput name="images" accept="image/*" multiple resize maxPx={3000} limitMb={UPLOAD_LIMIT_MB} label="인사말 사진 선택" />
          <ul className="list-disc space-y-1 pl-5 text-xs text-slate-500">
            <li>가로 1000~1400px 정도의 세로로 긴 사진을 권장합니다. 글씨가 작은 사진은 휴대폰에서 읽기 어려울 수 있습니다.</li>
            <li>사진이 길면 여러 장으로 나눠 올려도 됩니다. 위에서부터 차례대로 이어 붙여 보여 줍니다 (최대 10장).</li>
            <li>사진을 모두 지우면 사이트 설정에 적어 둔 인사말 글이 대신 보입니다.</li>
          </ul>
          <SubmitButton>사진 올리기</SubmitButton>
        </form>
      </Section>

      <Section title={`올린 사진 (${list.length}장)`}>
        {list.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">아직 올린 사진이 없습니다. 지금은 인사말 글이 보입니다.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((url, i) => (
              <div key={url} className="rounded-xl border border-slate-200 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700">{i + 1}번째</span>
                  <div className="flex gap-1">
                    <form action={moveGreetingImage}>
                      <input type="hidden" name="url" value={url} />
                      <input type="hidden" name="dir" value="up" />
                      <button type="submit" disabled={i === 0} className="btn-outline !px-2.5" aria-label="위로">
                        <ArrowUp className="h-4 w-4" />
                      </button>
                    </form>
                    <form action={moveGreetingImage}>
                      <input type="hidden" name="url" value={url} />
                      <input type="hidden" name="dir" value="down" />
                      <button type="submit" disabled={i === list.length - 1} className="btn-outline !px-2.5" aria-label="아래로">
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </form>
                    <form action={deleteGreetingImage}>
                      <input type="hidden" name="url" value={url} />
                      <ConfirmButton message={`${i + 1}번째 사진을 삭제할까요?`} className="btn-danger !px-2.5">
                        <Trash2 className="h-4 w-4" />
                      </ConfirmButton>
                    </form>
                  </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`인사말 사진 ${i + 1}`} className="max-h-96 w-full rounded-lg object-contain ring-1 ring-slate-100" />
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
