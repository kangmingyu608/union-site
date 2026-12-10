/** 닉네임+비밀번호로 누구나 쓰는 게시판 목록 (참여 게시판) */
export const COMMUNITY_BOARDS = {
  member: {
    label: '조합원게시판',
    desc: '조합원끼리 소식과 의견을 나누는 게시판입니다. 로그인 없이 닉네임과 비밀번호만으로 글을 쓰고 수정·삭제할 수 있습니다.',
  },
  free: {
    label: '자유게시판',
    desc: '조합원과 방문자 누구나 자유롭게 의견을 나눌 수 있습니다. 로그인 없이 닉네임과 비밀번호만으로 글을 쓰고 수정·삭제할 수 있습니다.',
  },
} as const;

export type CommunityBoard = keyof typeof COMMUNITY_BOARDS;
export const SECTION_LABEL = '자유게시판';

export function isCommunityBoard(v: unknown): v is CommunityBoard {
  return typeof v === 'string' && v in COMMUNITY_BOARDS;
}
