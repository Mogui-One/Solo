import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Registrar Service Worker para Offline
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('SOLO System: Online & Offline Ready'))
      .catch(err => console.log('Offline failed', err));
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);