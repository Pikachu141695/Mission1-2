import { useCallback, useState } from 'react';
import { EMPTY_NOTE, STATUS_LABELS, validateNote } from '../lib/noteFields.js';
import Button from './Button.jsx';
import ErrorState from './ErrorState.jsx';
import Field from './Field.jsx';

// 매번 새로 만들면 Field의 memo가 소용없으므로, 바뀌지 않는 선택지는 컴포넌트 밖에 한 번만 만든다.
const STATUS_OPTIONS = Object.entries(STATUS_LABELS).map(([value, label]) => (
  <option key={value} value={value}>{label}</option>
));

// 등록과 수정이 함께 쓰는 폼. 저장 방법은 onSubmit으로 페이지가 정한다.
export default function NoteForm({ initialValues = EMPTY_NOTE, submitLabel, cancelTo, onSubmit }) {
  // 입력값은 이 폼 안에서만 쓰므로 여기에 state로 둔다.
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // 입력할 때마다 state를 바꾸고, 바뀐 state가 다시 입력칸의 value가 된다(controlled input).
  // useCallback: 항상 같은 함수를 넘겨야 Field의 memo가 props가 그대로라고 판단한다.
  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault(); // 브라우저가 페이지를 새로 여는 기본 동작을 막는다.
    const nextErrors = validateNote(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // 저장하는 동안 버튼과 입력칸을 잠가 두 번 저장되지 않게 한다.
    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit({
        mission: values.mission.trim(),
        title: values.title.trim(),
        content: values.content.trim(),
        status: values.status,
      });
    } catch (error) {
      // 실패하면 입력한 내용은 그대로 두고 다시 저장할 수 있게 한다.
      setSubmitError(error);
      setSubmitting(false);
    }
  }

  // 모든 입력칸에 공통으로 필요한 props를 한 번에 만든다.
  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange, disabled: submitting });

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="미션 번호" placeholder="예: 1-2" {...bind('mission')} />
      <Field label="제목" placeholder="무엇을 배웠나요?" {...bind('title')} />
      <Field label="배운 내용" as="textarea" rows={10} {...bind('content')} />
      <p className="muted">{values.content.trim().length} / 5000자</p>
      <Field label="이해 상태" as="select" {...bind('status')}>
        {STATUS_OPTIONS}
      </Field>
      {submitError && <ErrorState message="저장하지 못했습니다. 다시 시도하세요." detail={submitError.message} />}
      <div className="actions">
        <Button type="submit" disabled={submitting}>{submitting ? '저장 중' : submitLabel}</Button>
        <Button to={cancelTo} variant="secondary">취소</Button>
      </div>
    </form>
  );
}
