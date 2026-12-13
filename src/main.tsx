import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary.tsx';
import './index.css';

async function initServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      const legacyRegistrations = registrations.filter((reg) => {
        const scriptUrl =
          reg.active?.scriptURL || reg.waiting?.scriptURL || reg.installing?.scriptURL || '';
        return scriptUrl !== '' && !scriptUrl.endsWith('/suite-sw.js');
      });

      if (legacyRegistrations.length > 0) {
        await Promise.all(legacyRegistrations.map((reg) => reg.unregister()));
        if ('caches' in window) {
          const cacheNames = await caches.keys();
          await Promise.all(
            cacheNames
              .filter(
                (name) =>
                  name.includes('workbox-precache') ||
                  name.includes('xiviot-suite-v1') ||
                  name.includes('xiviot-suite-v2') ||
                  name.includes('xiviot-suite-v3') ||
                  name.includes('xiviot-suite-v4'),
              )
              .map((name) => caches.delete(name)),
          );
        }
      }
    } catch {
      // Ignore SW cleanup errors
    }
  }

  registerSW({
    immediate: true,
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      registration.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          registration.update().catch(() => {});
        }
      });
    },
  });
}

void initServiceWorker();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
