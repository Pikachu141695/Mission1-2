import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';

// 없는 주소로 들어왔을 때의 화면.
export default function NotFoundPage() {
  return (
    <>
      <h1>페이지를 찾을 수 없습니다</h1>
      <EmptyState message="주소가 바뀌었거나 없는 페이지입니다.">
        <Button to="/">홈으로</Button>
      </EmptyState>
    </>
  );
}
