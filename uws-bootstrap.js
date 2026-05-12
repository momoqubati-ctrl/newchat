/**
 * uWebSockets.js Bootstrap for Chetos
 * ====================================
 * هذا الملف يقوم بتشغيل Socket.IO فوق محرك uWebSockets.js
 * بدلاً من محرك ws القياسي البطيء.
 *
 * الاستراتيجية (Hybrid):
 * - Express يبقى على HTTP العادي لخدمة الصفحات والملفات (المنفذ الرئيسي)
 * - uWebSockets.js يعالج WebSocket فقط (المنفذ الداخلي 9443)
 * - Socket.IO يتصل بـ uWebSockets.js عبر attachApp
 * - NGINX يوجه /socket.io/ إلى منفذ uWS الداخلي
 *
 * المتطلبات: npm install uWebSockets.js@uNetworking/uWebSockets.js#v20.52.0
 */

"use strict";

const UWS_ENABLED = process.env.UWS_ENABLED !== "0" && process.env.UWS_ENABLED !== "false";
const UWS_PORT = parseInt(process.env.UWS_PORT || "9443", 10);

let uwsApp = null;
let uwsListenSocket = null;

/**
 * تهيئة uWebSockets.js وربطه بـ Socket.IO
 * @param {import("socket.io").Server} io - Socket.IO Server instance
 * @returns {{ app: object|null, port: number, enabled: boolean }}
 */
function initUWebSocketsTransport(io) {
    if (!UWS_ENABLED) {
        console.log("[uWS] Disabled via UWS_ENABLED=0. Using default ws engine.");
        return { app: null, port: 0, enabled: false };
    }

    let uWS;
    try {
        uWS = require("uWebSockets.js");
    } catch (err) {
        console.warn("[uWS] uWebSockets.js not installed. Falling back to default ws engine.");
        console.warn("[uWS] To install: npm install uWebSockets.js@uNetworking/uWebSockets.js#v20.52.0");
        return { app: null, port: 0, enabled: false };
    }

    try {
        uwsApp = uWS.App();

        // ربط Socket.IO مع uWebSockets.js (الميزة المدعومة أصلياً من v4.4+)
        io.attachApp(uwsApp);

        uwsApp.listen(UWS_PORT, (token) => {
            uwsListenSocket = token;
            if (token) {
                console.log("[uWS] ✅ uWebSockets.js is ACTIVE on port " + UWS_PORT);
                console.log("[uWS] ✅ Socket.IO now uses C++ WebSocket engine (10x-100x faster)");
                console.log("[uWS] Configure NGINX to proxy /socket.io/ → 127.0.0.1:" + UWS_PORT);
            } else {
                console.error("[uWS] ❌ Failed to listen on port " + UWS_PORT + ". Port may be in use.");
            }
        });

        return { app: uwsApp, port: UWS_PORT, enabled: true };
    } catch (err) {
        console.error("[uWS] ❌ Init failed:", err && err.message ? err.message : err);
        return { app: null, port: 0, enabled: false };
    }
}

/**
 * إيقاف uWebSockets.js بشكل آمن
 */
function shutdownUWebSockets() {
    if (uwsListenSocket) {
        try {
            const uWS = require("uWebSockets.js");
            uWS.us_listen_socket_close(uwsListenSocket);
            uwsListenSocket = null;
            console.log("[uWS] Gracefully shut down.");
        } catch (e) { }
    }
}

module.exports = {
    initUWebSocketsTransport,
    shutdownUWebSockets,
    UWS_ENABLED,
    UWS_PORT
};
