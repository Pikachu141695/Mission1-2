export const MIN_PASSWORD = 8;

// 로그인과 가입 폼의 입력값을 검사한다. 빈 객체면 통과.
export function validateAuth({ email, password }, { isSignup }) {
  const errors = {};
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = '이메일 주소를 정확히 입력해 주세요.';
  if (!password) errors.password = '비밀번호를 입력해 주세요.';
  else if (isSignup && password.length < MIN_PASSWORD) errors.password = `비밀번호를 ${MIN_PASSWORD}자 이상 입력해 주세요.`;
  return errors;
}
