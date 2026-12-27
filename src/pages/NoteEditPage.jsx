import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import NoteForm from '../components/NoteForm.jsx';
import RequestView from '../components/RequestView.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useNote } from '../hooks/useNotes.js';
import { isOwner } from '../lib/noteFields.js';
import { updateNote } from '../lib/notesApi.js';

// 수정: 기존 노트를 조회해 폼의 처음 값(initialValues)으로 넘긴다.
export default function NoteEditPage() {
  const { id } = useParams();
  const request = useNote(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  async function handleSubmit(values) {
    await updateNote(id, values);
    navigate(`/notes/${id}`, { replace: true, state: { message: '노트를 수정했습니다.' } });
  }

  return (
    <>
      <h1>노트 수정</h1>
      <RequestView
        request={request}
        empty={(
          <EmptyState message="노트를 찾을 수 없습니다.">
            <Button to="/notes" variant="secondary">목록으로</Button>
          </EmptyState>
        )}
      >
        {(note) => (isOwner(note, user) ? (
          <NoteForm initialValues={note} submitLabel="수정 저장" cancelTo={`/notes/${id}`} onSubmit={handleSubmit} />
        ) : (
          <EmptyState message="내가 쓴 노트만 수정할 수 있습니다.">
            <Button to={`/notes/${id}`} variant="secondary">노트로 돌아가기</Button>
          </EmptyState>
        ))}
      </RequestView>
    </>
  );
}
