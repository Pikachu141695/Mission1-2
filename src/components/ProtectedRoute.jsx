import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import Loading from './Loading.jsx';

// 로그인한 사람에게만 안쪽 라우트(Outlet)를 보여 준다.
export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();

  // 새로고침 직후에는 저장된 로그인을 확인하는 중이라, 바로 내보내지 않고 기다린다.
  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다." />;
  // 가려던 주소를 from으로 넘겨 로그인한 뒤 그곳으로 돌아오게 한다.
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />;
  return <Outlet />;
}
