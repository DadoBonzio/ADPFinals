const CACHE = 'exam-pwa-v1'
const ASSETS = [
  '.',
  '/index.html',
  '/index.css',
  '/index.js',
  '/manifest.json',
  '/icon.svg'
]

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim())
})

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  // only handle same-origin navigation requests and GETs
  if (e.request.method !== 'GET') return
  if (url.origin !== location.origin) return

  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    // cache fetched resources for future
    const copy = res.clone()
    caches.open(CACHE).then(cache => cache.put(e.request, copy))
    return res
  }).catch(()=> caches.match('/index.html'))))
})
