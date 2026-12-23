import Loading from './Loading.jsx';
import ErrorState from './ErrorState.jsx';

// 조회 훅의 상태에 따라 로딩/에러/성공 화면을 고른다. 모든 페이지가 이 규칙을 공유한다.
export default function RequestView({ request, children }) {
  if (request.status === 'loading') return <Loading />;
  if (request.status === 'error') {
    return <ErrorState detail={request.error.message} onRetry={request.reload} />;
  }
  return children(request.data);
}
