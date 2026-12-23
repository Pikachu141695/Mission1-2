import { useCallback, useEffect, useState } from 'react';

// 데이터 조회의 로딩/성공/실패 상태를 한곳에서 관리한다.
// request는 useCallback으로 감싼 함수여야 한다. 바뀌면 다시 조회한다.
export function useRequest(request) {
  // status 하나로 관리해서 로딩과 에러가 동시에 켜지는 일이 없다.
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  // 화면에 처음 나타난 뒤 실행되고, 그 뒤로는 request(예: 다른 노트의 id)나
  // attempt(다시 시도 버튼)가 바뀔 때만 다시 실행된다.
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

  // attempt를 1 늘리면 위 useEffect가 다시 실행되어 재조회한다.
  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { ...state, reload };
}
