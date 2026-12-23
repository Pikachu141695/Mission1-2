import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import RequestView from '../components/RequestView.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useNote } from '../hooks/useNotes.js';
import { formatDate } from '../lib/noteFields.js';
import { deleteNote } from '../lib/notesApi.js';

export default function NoteDetailPage() {
  const { id } = useParams();
  const request = useNote(id);
  const navigate = useNavigate();
  const message = useLocation().state?.message;
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  async function handleDelete() {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteNote(id);
      navigate('/notes', { replace: true, state: { message: '노트를 삭제했습니다.' } });
    } catch (error) {
      setDeleteError(error);
      setDeleting(false);
    }
  }

  return (
    <RequestView request={request}>
      {(note) => {
        if (!note) {
          return (
            <EmptyState message="노트를 찾을 수 없습니다.">
              <Button to="/notes" variant="secondary">목록으로</Button>
            </EmptyState>
          );
        }
        return (
          <article>
            {message && <p className="notice" role="status">{message}</p>}
            <p className="muted">
              미션 {note.mission} · {formatDate(note.created_at)} <StatusBadge status={note.status} />
            </p>
            <h1>{note.title}</h1>
            <p className="note-content">{note.content}</p>
            {deleteError && <ErrorState message="삭제하지 못했습니다. 다시 시도하세요." detail={deleteError.message} />}
            <div className="actions">
              {confirming ? (
                <>
                  <span>이 노트를 삭제할까요?</span>
                  <Button variant="danger" disabled={deleting} onClick={handleDelete}>
                    {deleting ? '삭제 중' : '삭제하기'}
                  </Button>
                  <Button variant="secondary" disabled={deleting} onClick={() => setConfirming(false)}>취소</Button>
                </>
              ) : (
                <>
                  <Button to={`/notes/${id}/edit`}>수정</Button>
                  <Button variant="secondary" onClick={() => setConfirming(true)}>삭제</Button>
                </>
              )}
            </div>
          </article>
        );
      }}
    </RequestView>
  );
}
