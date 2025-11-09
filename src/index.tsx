import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// Вказуємо, куди буде рендер App (ідентифікатор 'root' в public/index.html)
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
