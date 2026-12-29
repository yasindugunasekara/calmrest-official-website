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
  // Home.tsx continues the opening animation from this moment instead of restarting it.
  const started = document.querySelector('.hero-words > *')?.getAnimations()[0]?.startTime;
  if (started) document.documentElement.dataset.heroStart = String(started);
  createRoot(root).render(
    <StrictMode>
      <App /><Notifications />
    </StrictMode>
  );
});
