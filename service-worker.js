// Minimal service worker: just enough to satisfy "installable app" criteria
// on Android/Chrome. It doesn't cache anything, so the app always loads
// fresh data and the newest version of the page.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass every request straight through to the network.
  event.respondWith(fetch(event.request));
});
