import { useCallback, useEffect, useState } from 'react';

// 데이터 조회의 로딩/성공/실패 상태를 한곳에서 관리한다.
// request는 useCallback으로 감싼 함수여야 한다. 바뀌면 다시 조회한다.
export function useRequest(request) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false; // 화면을 떠난 뒤 늦게 도착한 응답은 버린다.
    setState({ status: 'loading', data: null, error: null });
    request()
      .then((data) => {
        if (!ignore) setState({ status: 'success', data, error: null });
      })
      .catch((error) => {
        if (!ignore) setState({ status: 'error', data: null, error });
      });
    return () => {
      ignore = true;
    };
  }, [request, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}
