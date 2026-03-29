const cacheName = 'profoli-v2';
const staticAssets = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

self.addEventListener('install', async event => {
    const cache = await caches.open(cacheName);
    await cache.addAll(staticAssets);
});

self.addEventListener('fetch', event => {
    const req = event.request;
    const url = new URL(req.url);

    // Bypass cache for API and Uploads to ensure fresh data and images
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/uploads/')) {
        event.respondWith(networkAndCache(req));
        return;
    }

    if (url.origin === location.origin) {
        event.respondWith(cacheFirst(req));
    } else {
        event.respondWith(networkAndCache(req));
    }
});

async function cacheFirst(req) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(req);
    return cached || fetch(req);
}

async function networkAndCache(req) {
    const cache = await caches.open(cacheName);
    try {
        const fresh = await fetch(req);
        // Only cache successful GET requests
        if (req.method === 'GET' && fresh.status === 200) {
            await cache.put(req, fresh.clone());
        }
        return fresh;
    } catch (e) {
        const cached = await cache.match(req);
        return cached;
    }
}
