import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Existing illustrated wordmarks and project posters use this open font.
import '@fontsource/instrument-serif/latin-400.css';
import './styles/index.css';
import App from './App';

const container = document.getElementById('root');

if (!container) {
  throw new Error('ArjunOS root element is missing');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
