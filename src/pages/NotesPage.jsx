import { useState } from 'react';
import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FilterBar from '../components/FilterBar.jsx';
import NoteList from '../components/NoteList.jsx';
import Notice from '../components/Notice.jsx';
import RequestView from '../components/RequestView.jsx';
import { useFlashMessage } from '../hooks/useFlashMessage.js';
import { useNotes } from '../hooks/useNotes.js';
import { STATUS_LABELS } from '../lib/noteFields.js';

const FILTERS = [
  { value: 'all', label: '전체' },
  ...Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })),
];

// 목록: 필터를 누르면 filter state가 바뀌고, 그 값으로 목록을 다시 그린다.
export default function NotesPage() {
  const request = useNotes();
  const [filter, setFilter] = useState('all');
  const message = useFlashMessage();

  return (
    <>
      <div className="page-head">
        <h1>노트 목록</h1>
        <Button to="/notes/new">새 노트</Button>
      </div>
      <Notice message={message} />
      <FilterBar label="이해 상태로 거르기" options={FILTERS} value={filter} onChange={setFilter} />
      <RequestView request={request}>
        {(notes) => {
          // 걸러낸 목록은 state로 두지 않고 렌더링할 때 계산한다.
          const visible = filter === 'all' ? notes : notes.filter((note) => note.status === filter);
          return visible.length > 0 ? <NoteList notes={visible} /> : <EmptyState />;
        }}
      </RequestView>
    </>
  );
}
