import { useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm.jsx';
import { createNote } from '../lib/notesApi.js';

// 등록: 폼은 NoteForm에 맡기고, 저장과 저장 뒤의 이동만 정한다.
export default function NoteNewPage() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    const note = await createNote(values);
    // replace: 뒤로 가기를 눌렀을 때 빈 등록 폼으로 돌아가지 않게 한다.
    navigate(`/notes/${note.id}`, { replace: true, state: { message: '노트를 저장했습니다.' } });
  }

  return (
    <>
      <h1>새 노트</h1>
      <NoteForm submitLabel="저장" cancelTo="/notes" onSubmit={handleSubmit} />
    </>
  );
}
