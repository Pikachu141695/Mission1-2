import EmptyState from './EmptyState.jsx';
import ErrorState from './ErrorState.jsx';
import Loading from './Loading.jsx';

const isEmpty = (data) => data === null || (Array.isArray(data) && data.length === 0);

// 조회 상태에 따라 로딩/에러/빈/성공 화면 중 하나를 고른다. 조회하는 모든 페이지가 이 컴포넌트를 쓴다.
// empty로 빈 화면의 문구와 버튼만 페이지마다 바꿀 수 있다.
export default function RequestView({ request, empty = <EmptyState />, children }) {
  if (request.status === 'loading') return <Loading />;
  if (request.status === 'error') {
    return <ErrorState detail={request.error.message} onRetry={request.reload} />;
  }
  if (isEmpty(request.data)) return empty;
  return children(request.data);
}
