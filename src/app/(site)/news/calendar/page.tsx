import { notFound } from 'next/navigation';

// 조합캘린더 메뉴는 삭제되었습니다. (예전 주소로 들어오면 '페이지를 찾을 수 없음'을 보여줍니다)
export default function CalendarPage() {
  notFound();
}
