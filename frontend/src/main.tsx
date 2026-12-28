import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import Notifications from './components/Notifications';
import { preloadRoute } from './routes';
import './index.css';

const root = document.getElementById('root')!;
if (root.childElementCount) document.documentElement.classList.add('prerendered');

// The server already sent this page's content, so keep it on screen until its code is ready.
Promise.resolve(preloadRoute(window.location.pathname)).catch(() => undefined).then(() => {
  createRoot(root).render(
    <StrictMode>
      <App /><Notifications />
    </StrictMode>
  );
});
