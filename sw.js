/*
  Menteri Cafe PWA — service worker
  ----------------------------------
  Scope: only the static shell files in THIS repo (index.html, manifest,
  icons, offline page). The POS itself lives on script.google.com and is
  loaded inside an <iframe> — it is a separate origin, needs a live network
  connection to work correctly (live stock, live sessions, printing, etc.),
  and is intentionally NOT cached here. Caching it would risk serving stale
  menu prices or stale stock to a cashier, which is worse than showing the
  offline page.
*/

const CACHE_VERSION = 'menteri-cafe-shell-v1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(SHELL_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((name) => name !== CACHE_VERSION)
          .map((name) => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Only handle same-origin GET requests for our own shell.
  // Everything else (the script.google.com iframe, Google Fonts, etc.)
  // is left completely untouched and goes straight to the network.
  if (req.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          if (req.mode === 'navigate') return caches.match('./offline.html');
          return cached;
        });
      // Cache-first for instant loads, but keep the cache fresh in the background.
      return cached || network;
    })
  );
});
