importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js');

if (workbox) {
    console.log("Workbox is loaded \uD83C\uDF89");

    // تخزين ملفات التصميم والجافاسكريبت لتسريع التحميل
    workbox.routing.registerRoute(
        ({request}) => request.destination === 'style' || request.destination === 'script' || request.destination === 'worker',
        new workbox.strategies.StaleWhileRevalidate({
            cacheName: 'static-resources',
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 100,
                    maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
                }),
            ],
        })
    );

    // تخزين الصور
    workbox.routing.registerRoute(
        ({request}) => request.destination === 'image',
        new workbox.strategies.CacheFirst({
            cacheName: 'image-cache',
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 200,
                    maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
                }),
                new workbox.cacheableResponse.CacheableResponsePlugin({
                    statuses: [0, 200],
                }),
            ],
        })
    );

    // تخزين الخطوط
    workbox.routing.registerRoute(
        ({request}) => request.destination === 'font',
        new workbox.strategies.CacheFirst({
            cacheName: 'font-cache',
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 50,
                    maxAgeSeconds: 365 * 24 * 60 * 60, // 1 Year
                }),
            ],
        })
    );

    // التأكد من عمل وضع الأوفلاين وإعادة المزامنة
    workbox.routing.registerRoute(
        ({request}) => request.mode === 'navigate',
        new workbox.strategies.NetworkFirst({
            cacheName: 'html-pages',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({
                    statuses: [200],
                }),
            ],
        })
    );

    // تحديث السيرفر وركر مباشرة
    self.addEventListener('install', () => {
        self.skipWaiting();
    });

    self.addEventListener('activate', (event) => {
        event.waitUntil(clients.claim());
    });

} else {
    console.log("Workbox didn't load \uD83D\uDE22");
}
