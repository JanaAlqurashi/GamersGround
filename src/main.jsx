import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // استدعاء ملف App.jsx
import './tailwind.css'; // استدعاء ملف الـ CSS الذي يحتوي على إعدادات Tailwind

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);