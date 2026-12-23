import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// 이전 페이지가 navigate의 state로 넘긴 성공 문구를 한 번만 보여 준다.
// 문구는 이 페이지의 state로 옮기고 주소 기록에서는 지워서, 새로고침하면 다시 나오지 않는다.
export function useFlashMessage() {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const [message] = useState(state?.message);

  useEffect(() => {
    if (state?.message) navigate(pathname, { replace: true, state: null });
  }, [navigate, pathname, state]);

  return message;
}
