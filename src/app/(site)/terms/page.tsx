import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { Bullets, EffectiveDate, PolicySection } from '@/components/PolicyParts';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '이용약관' };

export default async function TermsPage() {
  const s = await getSettings();
  const org = s.unionName;
  return (
    <PageContainer>
      <PageHeader section="안내" title="이용약관" />
      <div className="mt-4">
        <PolicySection n={1} title="목적">
          <p>이 약관은 {org}(이하 &lsquo;조합&rsquo;)이 운영하는 홈페이지(이하 &lsquo;홈페이지&rsquo;)의 이용 조건과 절차, 조합과 이용자의 권리·의무를 정하는 것을 목적으로 합니다.</p>
        </PolicySection>
        <PolicySection n={2} title="이용 방법">
          <Bullets
            items={[
              '홈페이지는 회원가입 없이 누구나 이용할 수 있습니다.',
              '고충게시판, 유급조합활동신청, 물품지원 등은 작성자가 이름·연락처 등을 입력해 등록하며, 내용은 관리자만 확인합니다.',
              '조합원게시판과 자유게시판은 닉네임과 비밀번호로 글을 쓰고, 같은 비밀번호로 수정·삭제할 수 있습니다. 비밀번호를 잊으면 글을 수정하거나 삭제할 수 없으니 관리자에게 문의해 주세요.',
              '조합가입신청 등 외부 사이트로 연결되는 메뉴는 해당 사이트의 약관이 적용됩니다.',
            ]}
          />
        </PolicySection>
        <PolicySection n={3} title="이용자의 의무">
          <p>이용자는 다음 행위를 해서는 안 됩니다.</p>
          <Bullets
            items={[
              '다른 사람의 이름·연락처 등 개인정보를 도용하거나 게시하는 행위',
              '다른 사람의 명예를 훼손하거나 모욕하는 행위, 욕설·음란물·혐오 표현 게시',
              '영리 목적의 광고, 같은 내용의 반복 게시 등 홈페이지 운영을 방해하는 행위',
              '다른 사람의 저작권 등 권리를 침해하는 행위, 그 밖에 법령에 어긋나는 행위',
            ]}
          />
        </PolicySection>
        <PolicySection n={4} title="게시물의 관리">
          <p>조합은 제3조를 위반하거나 게시판의 목적에 맞지 않는 게시물을 사전 통지 없이 삭제하거나 이동할 수 있습니다. 개인정보가 포함된 게시물은 정보주체의 보호를 위해 즉시 삭제할 수 있습니다.</p>
        </PolicySection>
        <PolicySection n={5} title="게시물의 권리와 책임">
          <p>게시물의 저작권은 작성자에게 있으며, 게시물로 인해 생기는 책임은 작성자에게 있습니다. 조합은 홈페이지 운영과 조합 활동 안내에 필요한 범위에서 게시물을 게재할 수 있습니다.</p>
        </PolicySection>
        <PolicySection n={6} title="서비스의 변경과 중단">
          <p>조합은 운영상·기술상 필요에 따라 홈페이지의 내용을 바꾸거나, 점검·장애 등의 경우 일시적으로 이용을 중단할 수 있습니다.</p>
        </PolicySection>
        <PolicySection n={7} title="면책">
          <p>조합은 이용자가 게시한 정보의 정확성에 대해 책임지지 않으며, 천재지변 등 불가항력으로 서비스를 제공할 수 없는 경우 책임이 면제됩니다. 홈페이지의 노동·법률 정보는 일반적인 안내이며, 구체적인 사안은 상담을 통해 확인해 주세요.</p>
        </PolicySection>
        <PolicySection n={8} title="준거법">
          <p>이 약관과 관련된 분쟁에는 대한민국 법을 적용합니다.</p>
        </PolicySection>
      </div>
      <EffectiveDate date={s.policyDate} />
    </PageContainer>
  );
}
