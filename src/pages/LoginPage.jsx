import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import Loading from '../components/Loading.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { signIn } from '../lib/authApi.js';

// 로그인에 성공하면 Context의 user가 바뀌고, 이 페이지가 다시 그려지면서 원래 가려던 곳으로 이동한다.
export default function LoginPage() {
  const { user, loading } = useAuth();
  const { state } = useLocation();

  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다." />;
  if (user) return <Navigate to={state?.from ?? '/notes'} replace />;
  return (
    <>
      <h1>로그인</h1>
      {state?.from && <p className="muted">이 화면은 로그인해야 쓸 수 있습니다.</p>}
      <AuthForm submitLabel="로그인" onSubmit={signIn} />
      <p>처음이라면 <Link to="/signup" state={state}>가입하기</Link></p>
    </>
  );
}
