import { getSupabase, hasSupabase } from './supabase.js';

// Supabase가 돌려주는 오류 코드를 화면에 보여 줄 문구로 바꾼다.
const ERROR_MESSAGES = {
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않습니다.',
  user_already_exists: '이미 가입한 이메일입니다. 로그인해 주세요.',
  email_not_confirmed: '메일함에서 확인 링크를 먼저 눌러 주세요.',
  email_address_invalid: '사용할 수 없는 이메일 주소입니다.',
  email_address_not_authorized: '이 주소로는 확인 메일을 보낼 수 없습니다.',
  weak_password: '더 길고 어려운 비밀번호를 써 주세요.',
  over_email_send_rate_limit: '확인 메일을 너무 많이 보냈습니다. 잠시 뒤 다시 시도하세요.',
  over_request_rate_limit: '요청이 너무 많습니다. 잠시 뒤 다시 시도하세요.',
};

function check({ data, error }) {
  if (error) throw new Error(ERROR_MESSAGES[error.code] ?? error.message);
  return data;
}

export async function signIn({ email, password }) {
  check(await getSupabase().auth.signInWithPassword({ email, password }));
}

// 가입 뒤 바로 로그인되면 true, 메일 확인이 필요하면 false를 돌려준다.
export async function signUp({ email, password }) {
  const data = check(await getSupabase().auth.signUp({
    email,
    password,
    options: { emailRedirectTo: window.location.origin },
  }));
  return Boolean(data.session);
}

// local: 다른 기기의 로그인은 그대로 두고 이 브라우저에서만 로그아웃한다.
export async function signOut() {
  check(await getSupabase().auth.signOut({ scope: 'local' }));
}

// 로그인 상태가 정해지거나 바뀔 때마다 callback을 부른다. 돌려주는 함수는 구독을 끊는다.
export function watchUser(callback) {
  if (!hasSupabase) {
    callback(null); // 환경변수가 없으면 로그인하지 않은 것으로 본다.
    return undefined;
  }
  const { data } = getSupabase().auth.onAuthStateChange((_event, session) => {
    callback(session ? { id: session.user.id, email: session.user.email } : null);
  });
  return () => data.subscription.unsubscribe();
}
