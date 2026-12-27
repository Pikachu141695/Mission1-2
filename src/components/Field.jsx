import { memo, useId } from 'react';

// 라벨 + 입력 + 에러 메시지를 묶는다. as로 input/textarea/select를 고른다.
// memo: 받은 props가 그대로면 다시 그리지 않는다. 제목을 입력할 때 다른 칸까지 그리지 않게 한다.
export default memo(function Field({ label, error, as: Control = 'input', ...rest }) {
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
})
