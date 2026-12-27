import { createContext, use, useEffect, useMemo, useState } from 'react';
import { watchUser } from '../lib/authApi.js';

// 로그인한 사용자는 메뉴, 보호 라우트, 상세, 수정 화면이 함께 쓴다.
// props로 층층이 내려 주는 대신 Context에 담아 필요한 곳에서 바로 꺼낸다.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 저장된 로그인을 확인하는 중인지

  // 앱이 켜질 때 한 번 구독한다. 로그인, 로그아웃, 새로고침 뒤 복원이 모두 여기로 온다.
  useEffect(() => watchUser((next) => {
    // 토큰만 새로 받은 경우 같은 사용자이므로 이전 값을 그대로 둬 다시 그리지 않는다.
    setUser((prev) => (prev?.id === next?.id ? prev : next));
    setLoading(false);
  }), []);

  // 매번 새 객체를 만들면 Context를 쓰는 모든 컴포넌트가 다시 그려지므로 useMemo로 재사용한다.
  const value = useMemo(() => ({ user, loading }), [user, loading]);
  return <AuthContext value={value}>{children}</AuthContext>;
}

// 어느 컴포넌트에서든 const { user } = useAuth(); 로 꺼내 쓴다.
export function useAuth() {
  const value = use(AuthContext);
  if (!value) throw new Error('useAuth는 AuthProvider 안에서만 쓸 수 있습니다.');
  return value;
}
