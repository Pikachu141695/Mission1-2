import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Notice from '../components/Notice.jsx';
import RequestView from '../components/RequestView.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useFlashMessage } from '../hooks/useFlashMessage.js';
import { useNote } from '../hooks/useNotes.js';
import { formatDate, isOwner } from '../lib/noteFields.js';
import { deleteNote } from '../lib/notesApi.js';

// 상세: 주소의 id로 노트 하나를 조회한다. 삭제는 한 번 더 확인하고 실행한다.
export default function NoteDetailPage() {
  const { id } = useParams();
  const request = useNote(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const message = useFlashMessage();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // 삭제에 성공하면 목록으로 이동하고, 실패하면 이 화면에 에러를 보여 준다.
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
    <RequestView
      request={request}
      empty={(
        <EmptyState message="노트를 찾을 수 없습니다.">
          <Button to="/notes" variant="secondary">목록으로</Button>
        </EmptyState>
      )}
    >
      {(note) => (
        <article>
          <Notice message={message} />
          <p className="muted">
            미션 {note.mission} · {formatDate(note.created_at)} <StatusBadge status={note.status} />
          </p>
          <h1>{note.title}</h1>
          <p className="note-content">{note.content}</p>
          {deleteError && <ErrorState message="삭제하지 못했습니다. 다시 시도하세요." detail={deleteError.message} />}
          {/* 버튼은 글쓴이에게만 보인다. 실제로 막는 것은 데이터베이스의 정책이다. */}
          {isOwner(note, user) && (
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
          )}
        </article>
      )}
    </RequestView>
  );
}
