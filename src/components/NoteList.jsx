import { Link } from 'react-router-dom';
import { formatDate } from '../lib/noteFields.js';
import StatusBadge from './StatusBadge.jsx';

export default function NoteList({ notes }) {
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note.id}>
          <Link to={`/notes/${note.id}`} className="note-row">
            <span className="note-mission">{note.mission}</span>
            <span className="note-title">{note.title}</span>
            <StatusBadge status={note.status} />
            <time dateTime={note.created_at}>{formatDate(note.created_at)}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
