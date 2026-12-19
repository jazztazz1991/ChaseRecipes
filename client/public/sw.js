// Keeps the binder usable on weak kitchen Wi-Fi, offline, and while the free server wakes up.
// Bump CACHE_NAME if the caching rules below change, so old caches are cleared.
const CACHE_NAME = 'binder-v1'

// How long a page load waits for the network before falling back to the saved copy.
const PAGE_TIMEOUT_MS = 3000

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(pageFromNetworkOrCache())
  } else if (url.pathname.startsWith('/assets/')) {
    event.respondWith(fromCacheFirst(request))
  } else if (url.pathname.startsWith('/api/')) {
    event.respondWith(fromCacheThenRefresh(event, request))
  }
})

// Every route is the same React app, so one saved index.html serves any page.
async function pageFromNetworkOrCache() {
  const cache = await caches.open(CACHE_NAME)
  const fromNetwork = fetch('/index.html').then((response) => {
    if (response.ok) cache.put('/index.html', response.clone())
    return response
  })
  const saved = await cache.match('/index.html')
  if (!saved) return fromNetwork
  const timeout = new Promise((resolve) => setTimeout(() => resolve(saved), PAGE_TIMEOUT_MS))
  return Promise.race([fromNetwork.catch(() => saved), timeout])
}

// Built files have a content hash in their names, so a saved copy is never out of date.
async function fromCacheFirst(request) {
  const cache = await caches.open(CACHE_NAME)
  const saved = await cache.match(request)
  if (saved) return saved
  const response = await fetch(request)
  if (response.ok) cache.put(request, response.clone())
  return response
}

// Recipes show instantly from the last visit, and the fresh copy is saved for next time.
async function fromCacheThenRefresh(event, request) {
  const cache = await caches.open(CACHE_NAME)
  const saved = await cache.match(request)
  const refresh = fetch(request).then((response) => {
    if (response.ok) cache.put(request, response.clone())
    return response
  })
  if (!saved) return refresh
  event.waitUntil(refresh.catch(() => {}))
  return saved
}
