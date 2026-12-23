import { NavLink, Outlet } from 'react-router-dom';

// 모든 페이지에 공통인 메뉴. Outlet 자리에 현재 주소의 페이지가 들어간다.
export default function Layout() {
  return (
    <>
      <header className="header">
        <nav className="nav" aria-label="주요 메뉴">
          <NavLink to="/" end className="brand">미션 학습 노트</NavLink>
          <NavLink to="/notes" end>노트 목록</NavLink>
          <NavLink to="/notes/new">새 노트</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </>
  );
}
