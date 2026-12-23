import { useState } from 'react';
import { EMPTY_NOTE, STATUS_LABELS, validateNote } from '../lib/noteFields.js';
import Button from './Button.jsx';
import ErrorState from './ErrorState.jsx';
import Field from './Field.jsx';

// 등록과 수정이 함께 쓰는 폼. 저장 방법은 onSubmit으로 페이지가 정한다.
export default function NoteForm({ initialValues = EMPTY_NOTE, submitLabel, cancelTo, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateNote(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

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
      setSubmitError(error);
      setSubmitting(false);
    }
  }

  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange, disabled: submitting });

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="미션 번호" placeholder="예: 1-2" {...bind('mission')} />
      <Field label="제목" placeholder="무엇을 배웠나요?" {...bind('title')} />
      <Field label="배운 내용" as="textarea" rows={10} {...bind('content')} />
      <p className="muted">{values.content.trim().length} / 5000자</p>
      <Field label="이해 상태" as="select" {...bind('status')}>
        {Object.entries(STATUS_LABELS).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </Field>
      {submitError && <ErrorState message="저장하지 못했습니다. 다시 시도하세요." detail={submitError.message} />}
      <div className="actions">
        <Button type="submit" disabled={submitting}>{submitting ? '저장 중' : submitLabel}</Button>
        <Button to={cancelTo} variant="secondary">취소</Button>
      </div>
    </form>
  );
}
