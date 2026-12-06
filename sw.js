'use strict';

// Run node scripts/pwa-revision.mjs after changing any cached asset or this worker.
const REVISION = 'e1cbf4dc703e3787';
const ASSETS = [
  "index.html",
  "css/styles.css",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "js/app.mjs",
  "js/hangul.mjs",
  "js/pronunciation.mjs",
  "js/dictionary.mjs",
  "js/translation.mjs",
  "js/pwa.mjs",
  "data/tourist.mjs",
  "data/vocabulary.mjs",
  "data/predicates.mjs"
];
const SCOPE = self.registration.scope;
const CACHE_PREFIX = 'hangul-builder:' + SCOPE + ':';
const CACHE = CACHE_PREFIX + REVISION;
const SHELL = new URL('index.html', SCOPE).href;
const URLS = new Set(ASSETS.map(path => new URL(path, SCOPE).href));

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        try {
            // addAll is atomic; never activate with an incomplete app shell.
            await cache.addAll([...URLS].map(url => new Request(url, { cache: 'reload' })));
        } catch (error) {
            await caches.delete(CACHE);
            throw error;
        }
    })());
});

self.addEventListener('message', event => {
    if (event.data?.type === 'HANGUL_ACTIVATE_UPDATE' &&
        event.source?.type === 'window' && event.source.url.startsWith(SCOPE)) {
        event.waitUntil(self.skipWaiting());
    }
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith(CACHE_PREFIX) && key !== CACHE) await caches.delete(key);
        }
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (!url.href.startsWith(SCOPE)) return;
    let key;
    if (request.mode === 'navigate') {
        // Only answer the actual app entry points, not unrelated sibling pages.
        const entry = url.origin + url.pathname;
        if (entry !== SCOPE && entry !== SHELL) return;
        key = SHELL;
    } else {
        if (!URLS.has(url.href)) return;
        key = url.href;
    }
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        return await cache.match(key) ?? fetch(request);
    })());
});
