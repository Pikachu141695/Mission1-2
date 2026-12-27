import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import './styles.css';

// index.html의 #root 안에 앱을 그린다. BrowserRouter가 있어야 주소에 따라 화면을 바꿀 수 있다.
// AuthProvider가 앱 전체를 감싸므로 모든 페이지가 로그인 상태를 함께 쓴다.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
