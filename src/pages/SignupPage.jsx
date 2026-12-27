import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import Loading from '../components/Loading.jsx';
import Notice from '../components/Notice.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { signUp } from '../lib/authApi.js';

// 가입: 바로 로그인되면 원래 가려던 곳으로 이동하고, 메일 확인이 필요하면 안내를 보여 준다.
export default function SignupPage() {
  const { user, loading } = useAuth();
  const { state } = useLocation();
  const [mailSent, setMailSent] = useState(false);

  async function handleSubmit(values) {
    const signedIn = await signUp(values);
    if (!signedIn) setMailSent(true);
  }

  if (loading) return <Loading message="로그인 상태를 확인하는 중입니다." />;
  if (user) return <Navigate to={state?.from ?? '/notes'} replace />;
  return (
    <>
      <h1>가입하기</h1>
      {mailSent
        ? <Notice message="확인 메일을 보냈습니다. 메일의 링크를 누르면 가입이 끝납니다." />
        : <AuthForm isSignup submitLabel="가입하기" onSubmit={handleSubmit} />}
      <p>이미 가입했다면 <Link to="/login" state={state}>로그인</Link></p>
    </>
  );
}
