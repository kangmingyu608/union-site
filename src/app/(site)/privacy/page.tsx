import type { Metadata } from 'next';
import PageHeader, { PageContainer } from '@/components/PageHeader';
import { Bullets, EffectiveDate, PolicySection } from '@/components/PolicyParts';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = { title: '개인정보처리방침' };

// 메뉴별로 실제 받는 항목 (작성 폼과 같게 유지하세요)
const ROWS = [
  ['고충상담 > 고충게시판', '이름, 연락처, 소속/지역, 제목, 내용', '상담 답변 및 본인 확인'],
  ['유급조합활동신청', '이름, 연락처(선택), 소속, 직급, 활동 날짜, 교육시간, 내용', '유급조합활동 신청 처리 및 본인 확인'],
  ['조합원혜택 > 물품지원', '지회명, 성함, 연락처, 주소, 신청 물품·수량', '물품 지원·배송 및 본인 확인'],
  ['조합가입신청 (홈페이지 안 신청서를 쓰는 경우)', '이름, 연락처, 소속/지역, 추천인', '조합 가입 안내 및 본인 확인'],
  ['조합원게시판 · 자유게시판', '닉네임, 비밀번호(암호화하여 저장)', '게시글 수정·삭제 시 본인 확인'],
];

export default async function PrivacyPage() {
  const s = await getSettings();
  const org = s.unionName;
  const officer = s.privacyOfficer || `${s.chairmanTitle} ${s.chairmanName}`.trim();
  const phone = s.privacyPhone || s.footerPhone;
  const email = s.privacyEmail || s.footerEmail;
  const region = s.dataRegion || '서비스 제공자가 운영하는 데이터센터';

  return (
    <PageContainer>
      <PageHeader section="안내" title="개인정보처리방침" />
      <p className="mt-6 text-[15px] leading-7 text-slate-700">
        {org}(이하 &lsquo;조합&rsquo;)은 「개인정보 보호법」에 따라 정보주체의 개인정보를 보호하고 관련 고충을 신속하게 처리하기 위하여 다음과 같이
        개인정보처리방침을 둡니다. 조합 홈페이지는 <b>회원가입 기능이 없으며</b>, 아래 표의 글이나 신청서를 작성할 때에만 필요한 최소한의 정보를
        받습니다. 작성된 내용은 홈페이지에 공개되지 않고 관리자만 확인합니다.
      </p>

      <div className="mt-4">
        <PolicySection n={1} title="처리하는 개인정보 항목과 목적">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-y-2 border-navy bg-navy-50 text-left text-navy">
                  <th className="px-3 py-2">메뉴</th>
                  <th className="px-3 py-2">수집 항목</th>
                  <th className="px-3 py-2">이용 목적</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([menu, items, purpose]) => (
                  <tr key={menu} className="border-b border-slate-200 align-top">
                    <td className="px-3 py-2 font-medium text-slate-800">{menu}</td>
                    <td className="px-3 py-2">{items}</td>
                    <td className="px-3 py-2">{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Bullets
            items={[
              '모든 항목은 작성 화면의 [필수] 개인정보 수집 및 이용 동의를 받은 뒤 수집합니다. 동의하지 않으실 수 있으나, 이 경우 해당 글이나 신청서를 등록할 수 없습니다.',
              '조합가입신청 버튼이 외부 사이트(CMS 자동이체 등)로 연결되는 경우, 그 사이트에서 입력하는 정보는 해당 사이트의 개인정보처리방침이 적용됩니다.',
              '홈페이지 서버에는 접속 시 접속 기록(IP 주소, 접속 일시, 브라우저 정보)이 보안과 장애 대응 목적으로 자동 기록될 수 있습니다.',
              '방문자 추적이나 광고를 위한 쿠키는 사용하지 않습니다. 관리자가 관리자 화면에 로그인할 때에만 로그인 유지를 위한 쿠키를 사용합니다.',
            ]}
          />
        </PolicySection>

        <PolicySection n={2} title="개인정보의 보유 기간과 파기">
          <Bullets
            items={[
              '수집한 개인정보는 상담·신청 처리가 끝나면 지체 없이 파기합니다. 게시판의 닉네임·비밀번호는 게시글을 삭제할 때 함께 파기합니다.',
              '다른 법령에 따라 보존해야 하는 경우에는 그 기간 동안만 분리하여 보관합니다.',
              '전자 파일은 복구할 수 없는 방법으로 삭제하고, 출력물은 분쇄하거나 소각합니다.',
            ]}
          />
        </PolicySection>

        <PolicySection n={3} title="개인정보의 제3자 제공">
          <p>조합은 정보주체의 개인정보를 제1조의 목적 범위에서만 처리하며, 정보주체의 동의나 법률의 특별한 규정이 있는 경우를 제외하고는 제3자에게 제공하지 않습니다.</p>
        </PolicySection>

        <PolicySection n={4} title="개인정보 처리의 위탁 및 국외 이전">
          <p>조합은 홈페이지 운영을 위해 다음과 같이 업무를 위탁하고 있으며, 이 과정에서 개인정보가 국외에 보관될 수 있습니다.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-y-2 border-navy bg-navy-50 text-left text-navy">
                  <th className="px-3 py-2">수탁자</th>
                  <th className="px-3 py-2">위탁 업무</th>
                  <th className="px-3 py-2">보관 지역</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 align-top">
                  <td className="px-3 py-2 font-medium text-slate-800">Vercel Inc. (미국)</td>
                  <td className="px-3 py-2">홈페이지 서버 운영</td>
                  <td className="px-3 py-2">Vercel 서버 지역 (접속 기록)</td>
                </tr>
                <tr className="border-b border-slate-200 align-top">
                  <td className="px-3 py-2 font-medium text-slate-800">Supabase Inc. (미국)</td>
                  <td className="px-3 py-2">작성 내용·첨부파일 저장</td>
                  <td className="px-3 py-2">{region}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Bullets
            items={[
              '이전 항목: 제1조의 수집 항목 / 이전 시기와 방법: 글이나 신청서를 등록할 때 암호화된 통신(HTTPS)으로 전송',
              '보유 기간: 제2조와 같음 / 국외 이전을 원하지 않으시면 글이나 신청서를 작성하지 않으시고 전화로 문의하실 수 있습니다.',
            ]}
          />
        </PolicySection>

        <PolicySection n={5} title="정보주체의 권리와 행사 방법">
          <p>
            정보주체는 언제든지 자신의 개인정보 열람·정정·삭제·처리정지를 요구할 수 있습니다. 아래 개인정보 보호책임자에게 전화나 이메일로 요청하시면
            본인 확인 후 지체 없이 조치하겠습니다.
          </p>
        </PolicySection>

        <PolicySection n={6} title="개인정보의 안전성 확보 조치">
          <Bullets
            items={[
              '관리자 화면은 관리자 비밀번호로 인증한 사람만 접근할 수 있으며, 작성 내용은 일반 방문자에게 공개되지 않습니다.',
              '게시판 비밀번호는 원래 값을 알 수 없도록 암호화하여 저장합니다.',
              '모든 통신 구간은 HTTPS로 암호화하며, 데이터베이스는 홈페이지 서버만 접근할 수 있도록 권한을 제한합니다.',
            ]}
          />
        </PolicySection>

        <PolicySection n={7} title="만 14세 미만 아동의 개인정보">
          <p>조합 홈페이지는 만 14세 미만 아동을 대상으로 하지 않으며, 만 14세 미만 아동의 개인정보를 알고 수집하지 않습니다.</p>
        </PolicySection>

        <PolicySection n={8} title="개인정보 보호책임자">
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 rounded-lg bg-slate-50 p-4">
            <dt className="text-slate-500">보호책임자</dt>
            <dd className="font-medium">{officer || '-'}</dd>
            <dt className="text-slate-500">전화</dt>
            <dd>{phone || '-'}</dd>
            <dt className="text-slate-500">이메일</dt>
            <dd>{email || '-'}</dd>
          </dl>
        </PolicySection>

        <PolicySection n={9} title="권익침해 구제 방법">
          <p>개인정보 침해에 대한 신고나 상담이 필요하시면 아래 기관에 문의하실 수 있습니다.</p>
          <Bullets
            items={[
              '개인정보침해신고센터 (국번없이) 118 · privacy.kisa.or.kr',
              '개인정보분쟁조정위원회 1833-6972 · www.kopico.go.kr',
              '대검찰청 (국번없이) 1301 · www.spo.go.kr',
              '경찰청 (국번없이) 182 · ecrm.police.go.kr',
            ]}
          />
        </PolicySection>

        <PolicySection n={10} title="개인정보처리방침의 변경">
          <p>이 방침의 내용이 바뀌는 경우 시행 전에 홈페이지 공지사항을 통해 알려드립니다.</p>
        </PolicySection>
      </div>
      <EffectiveDate date={s.policyDate} />
    </PageContainer>
  );
}
