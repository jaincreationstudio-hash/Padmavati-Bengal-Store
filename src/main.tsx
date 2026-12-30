import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

(window as Window & { __PADMAVATI_BOOTED__?: boolean }).__PADMAVATI_BOOTED__ = true;

createRoot(document.getElementById('root')!).render(<App />);
