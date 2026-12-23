import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import NoteDetailPage from './pages/NoteDetailPage.jsx';
import NoteNewPage from './pages/NoteNewPage.jsx';
import NoteEditPage from './pages/NoteEditPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// 주소(path)와 페이지를 연결한다. 모든 페이지는 Layout의 Outlet 자리에 그려진다.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="notes" element={<NotesPage />} />
        <Route path="notes/new" element={<NoteNewPage />} />
        {/* :id 자리의 값은 페이지에서 useParams로 읽는다. */}
        <Route path="notes/:id" element={<NoteDetailPage />} />
        <Route path="notes/:id/edit" element={<NoteEditPage />} />
        {/* 위의 어느 주소와도 맞지 않으면 여기로 온다. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
