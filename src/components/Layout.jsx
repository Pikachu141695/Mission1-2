import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { signOut } from '../lib/authApi.js';
import Button from './Button.jsx';
import ErrorState from './ErrorState.jsx';

// 모든 페이지에 공통인 메뉴. Outlet 자리에 현재 주소의 페이지가 들어간다.
export default function Layout() {
  const { user, loading } = useAuth();
  const [error, setError] = useState(null);

  // 성공하면 Context의 user가 null이 되어 메뉴와 보호 라우트가 알아서 바뀐다.
  async function handleSignOut() {
    setError(null);
    try {
      await signOut();
    } catch (nextError) {
      setError(nextError);
    }
  }

  return (
    <>
      <header className="header">
        <nav className="nav" aria-label="주요 메뉴">
          <NavLink to="/" end className="brand">미션 학습 노트</NavLink>
          <NavLink to="/notes" end>노트 목록</NavLink>
          <NavLink to="/notes/new">새 노트</NavLink>
          {!loading && !user && <NavLink to="/login">로그인</NavLink>}
          {user && (
            <>
              <span className="muted nav-user">{user.email}</span>
              <Button variant="secondary" onClick={handleSignOut}>로그아웃</Button>
            </>
          )}
        </nav>
      </header>
      <main className="main">
        {error && <ErrorState message="로그아웃하지 못했습니다." detail={error.message} />}
        <Outlet />
      </main>
    </>
  );
}
