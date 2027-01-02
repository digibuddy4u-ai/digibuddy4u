import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { reloadOnceForChunkError } from './utils/lazyWithRetry';
import './index.css';

// Auto-recover silently if a Vite preloaded chunk fails after a new deployment
window.addEventListener('vite:preloadError', (event) => {
  if (reloadOnceForChunkError()) {
    event.preventDefault();
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
