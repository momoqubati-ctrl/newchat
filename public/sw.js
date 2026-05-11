importScripts("https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js");

const CACHE_VERSION = "alhawia-v11-pagespeed-audit-guard";
const APP_SHELL_CACHE = CACHE_VERSION + "-shell";
const STATIC_CACHE = CACHE_VERSION + "-static";
const IMAGE_CACHE = CACHE_VERSION + "-images";
const FONT_CACHE = CACHE_VERSION + "-fonts";
const PAGE_CACHE = CACHE_VERSION + "-pages";

const APP_SHELL_ASSETS = [
    "/manifest.json",
    "/favicon-192.webp",
    "/pic.webp",
    "/room.webp",
    "/css/bootstrap.min.min.css",
    "/css/font-awesome.min.css",
    "/css/style.css",
    "/css/app-inline-extracted.min.css",
    "/css/customize.min.css",
    "/js/app.min.js",
    "/js/app-runtime.js",
    "/js/app-message-events.js",
    "/imgs/2.png",
    "/imgs/icon.gif",
    "/fonts/fontawesome-webfont3295.woff2"
];

function isBypassedRequest(url) {
    return url.pathname.indexOf("/socket.io/") === 0 ||
        url.pathname.indexOf("/livekit/") === 0 ||
        url.pathname.indexOf("/wallet/") === 0 ||
        url.pathname.indexOf("/upload") === 0 ||
        url.pathname.indexOf("/pic") === 0 ||
        url.pathname.indexOf("/cp.nd") !== -1 ||
        url.pathname.indexOf(".nd") !== -1;
}

if (self.workbox) {
    workbox.core.setCacheNameDetails({ prefix: CACHE_VERSION });

    self.addEventListener("install", function (event) {
        event.waitUntil(
            caches.open(APP_SHELL_CACHE).then(function (cache) {
                return cache.addAll(APP_SHELL_ASSETS).catch(function () {
                    return Promise.resolve();
                });
            }).then(function () {
                return self.skipWaiting();
            })
        );
    });

    self.addEventListener("activate", function (event) {
        event.waitUntil(
            caches.keys().then(function (keys) {
                return Promise.all(keys.map(function (key) {
                    if (key.indexOf(CACHE_VERSION) !== 0 && key.indexOf("workbox") !== 0) {
                        return caches.delete(key);
                    }
                    return Promise.resolve();
                }));
            }).then(function () {
                return self.clients.claim();
            })
        );
    });

    workbox.routing.registerRoute(
        function ({ url, request }) {
            return !isBypassedRequest(url) &&
                (request.destination === "script" || request.destination === "style" || request.destination === "worker");
        },
        new workbox.strategies.StaleWhileRevalidate({
            cacheName: STATIC_CACHE,
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 160,
                    maxAgeSeconds: 30 * 24 * 60 * 60
                }),
                new workbox.cacheableResponse.CacheableResponsePlugin({
                    statuses: [0, 200]
                })
            ]
        })
    );

    workbox.routing.registerRoute(
        function ({ url, request }) {
            return !isBypassedRequest(url) && request.destination === "image";
        },
        new workbox.strategies.CacheFirst({
            cacheName: IMAGE_CACHE,
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 350,
                    maxAgeSeconds: 30 * 24 * 60 * 60,
                    purgeOnQuotaError: true
                }),
                new workbox.cacheableResponse.CacheableResponsePlugin({
                    statuses: [0, 200]
                })
            ]
        })
    );

    workbox.routing.registerRoute(
        function ({ url, request }) {
            return !isBypassedRequest(url) && request.destination === "font";
        },
        new workbox.strategies.CacheFirst({
            cacheName: FONT_CACHE,
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 50,
                    maxAgeSeconds: 365 * 24 * 60 * 60,
                    purgeOnQuotaError: true
                }),
                new workbox.cacheableResponse.CacheableResponsePlugin({
                    statuses: [0, 200]
                })
            ]
        })
    );

    workbox.routing.registerRoute(
        function ({ url, request }) {
            return !isBypassedRequest(url) && request.mode === "navigate";
        },
        new workbox.strategies.NetworkFirst({
            cacheName: PAGE_CACHE,
            networkTimeoutSeconds: 3,
            plugins: [
                new workbox.expiration.ExpirationPlugin({
                    maxEntries: 10,
                    maxAgeSeconds: 24 * 60 * 60
                }),
                new workbox.cacheableResponse.CacheableResponsePlugin({
                    statuses: [200]
                })
            ]
        })
    );
}
