import { useCallback, useState } from 'react';
import { validateAuth } from '../lib/authFields.js';
import Button from './Button.jsx';
import ErrorState from './ErrorState.jsx';
import Field from './Field.jsx';

// 로그인과 가입이 함께 쓰는 폼. 무엇을 요청할지는 onSubmit으로 페이지가 정한다.
export default function AuthForm({ isSignup = false, submitLabel, onSubmit }) {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateAuth(values, { isSignup });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit({ email: values.email.trim(), password: values.password });
    } catch (error) {
      setSubmitError(error);
      setSubmitting(false);
    }
  }

  // autoComplete는 브라우저의 비밀번호 관리자가 알맞은 값을 채우게 한다.
  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange, disabled: submitting });
  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field label="이메일" type="email" autoComplete="email" {...bind('email')} />
      <Field label="비밀번호" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} {...bind('password')} />
      {submitError && <ErrorState message="요청을 처리하지 못했습니다." detail={submitError.message} />}
      <div className="actions">
        <Button type="submit" disabled={submitting}>{submitting ? '확인 중' : submitLabel}</Button>
      </div>
    </form>
  );
}
