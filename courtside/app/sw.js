// Network-first for the page itself (so updates arrive when online), cache
// for everything else. Any successful same-origin GET is cached, which
// covers Vite's hashed assets without needing a build-time file list.
const CACHE = 'ur-courtside-v1'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './manifest.webmanifest'])))
  self.skipWaiting()
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  const isPage = req.mode === 'navigate'
  const fromNetwork = fetch(req).then((res) => {
    if (res.ok) {
      const copy = res.clone()
      caches.open(CACHE).then((c) => c.put(isPage ? './index.html' : req, copy))
    }
    return res
  })
  if (isPage) {
    e.respondWith(fromNetwork.catch(() => caches.match('./index.html')))
  } else {
    e.respondWith(caches.match(req).then((hit) => hit || fromNetwork))
  }
})
