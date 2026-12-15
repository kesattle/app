// Minimal service worker so Chrome treats this as an installable app.
// Always uses the network: the data lives in Google Sheets and must stay fresh.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
