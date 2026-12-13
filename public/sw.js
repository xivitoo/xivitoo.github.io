self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await self.caches.keys();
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
          .map((name) => self.caches.delete(name)),
      );
      await self.registration.unregister();
    })(),
  );
});
