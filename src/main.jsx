import { StrictMode } from 'react';
import { // index.html의 #root 안에 앱을 그린다. BrowserRouter가 있어야 주소에 따라 화면을 바꿀 수 있다.
createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
