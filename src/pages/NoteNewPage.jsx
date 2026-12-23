import { useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm.jsx';
import { createNote } from '../lib/notesApi.js';

export default function NoteNewPage() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    const note = await createNote(values);
    navigate(`/notes/${note.id}`, { replace: true, state: { message: '노트를 저장했습니다.' } });
  }

  return (
    <>
      <h1>새 노트</h1>
      <NoteForm submitLabel="저장" cancelTo="/notes" onSubmit={handleSubmit} />
    </>
  );
}
