import Button from '../components/Button.jsx';
import EmptyState from '../components/EmptyState.jsx';
import NoteList from '../components/NoteList.jsx';
import RequestView from '../components/RequestView.jsx';
import { useNotes } from '../hooks/useNotes.js';

// 홈: 전체 노트를 조회해 이해한 개수와 다시 볼 노트를 보여 준다.
export default function HomePage() {
  const request = useNotes();
  return (
    <>
      <h1>미션에서 배운 것을 내 말로 남기기</h1>
      <RequestView
        request={request}
        empty={(
          <EmptyState message="아직 노트가 없습니다.">
            <Button to="/notes/new">첫 노트 쓰기</Button>
          </EmptyState>
        )}
      >
        {(notes) => {
          const learning = notes.filter((note) => note.status === 'learning');
          return (
            <>
              <p>노트 {notes.length}개 중 {notes.length - learning.length}개를 이해했습니다.</p>
              <h2>다시 볼 노트</h2>
              {learning.length > 0
                ? <NoteList notes={learning.slice(0, 5)} />
                : <EmptyState message="다시 볼 노트가 없습니다." />}
            </>
          );
        }}
      </RequestView>
    </>
  );
}
