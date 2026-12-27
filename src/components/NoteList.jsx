import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../lib/noteFields.js';
import StatusBadge from './StatusBadge.jsx';

// memo: note가 이전과 같은 객체면 다시 그리지 않는다.
// 필터를 눌러 목록이 바뀌어도 그대로 남는 줄은 건너뛴다.
const NoteRow = memo(function NoteRow({ note }) {
  return (
    <li>
      <Link to={`/notes/${note.id}`} className="note-row">
        <span className="note-mission">{note.mission}</span>
        <span className="note-title">{note.title}</span>
        <StatusBadge status={note.status} />
        <time dateTime={note.created_at}>{formatDate(note.created_at)}</time>
      </Link>
    </li>
  );
});

// 노트 배열을 목록으로 그린다. key는 React가 각 항목을 구별하는 데 쓴다.
export default function NoteList({ notes }) {
  return (
    <ul className="note-list">
      {notes.map((note) => <NoteRow key={note.id} note={note} />)}
    </ul>
  );
}
