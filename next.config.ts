import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  experimental: {
    // 관리자 파일 업로드(자료실 첨부, 갤러리 다중 이미지)용
    // Vercel 서버리스 함수의 요청 본문 한도(약 4.5MB)가 별도로 적용됩니다. README 참고.
    serverActions: { bodySizeLimit: '25mb' },
  },
};

export default config;
