import { useId } from 'react';

// 라벨 + 입력 + 에러 메시지를 묶는다. as로 input/textarea/select를 고른다.
export default function Field({ label, error, as: Control = 'input', ...rest }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  );
}
