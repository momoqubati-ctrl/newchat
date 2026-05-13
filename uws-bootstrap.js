"use strict";

function isEnabled(value) {
    const normalized = String(value || "").trim().toLowerCase();
    return normalized === "1" || normalized === "true" || normalized === "yes" || normalized === "on";
}

const UWS_ENABLED = isEnabled(process.env.UWS_ENABLED);
const UWS_PORT = parseInt(process.env.UWS_PORT || "9443", 10);

let uwsApp = null;
let uwsListenSocket = null;

function loadUWebSockets() {
    try {
        return require("uWebSockets.js");
    } catch (err) {
        console.warn("[uWS] uWebSockets.js not installed. Falling back to default ws engine.");
        console.warn("[uWS] To install on staging: npm install uNetworking/uWebSockets.js#v20.64.0");
        return null;
    }
}

function createUWebSocketsSocketServer(SocketIOServer, socketOptions) {
    if (!UWS_ENABLED) {
        console.log("[uWS] Disabled. Set UWS_ENABLED=1 to enable the staging transport.");
        return { io: null, app: null, port: 0, enabled: false, reason: "disabled" };
    }

    const uWS = loadUWebSockets();
    if (!uWS) {
        return { io: null, app: null, port: 0, enabled: false, reason: "missing-package" };
    }

    try {
        const ServerCtor = SocketIOServer && SocketIOServer.Server ? SocketIOServer.Server : SocketIOServer;
        const io = new ServerCtor(socketOptions || {});

        if (!io || typeof io.attachApp !== "function") {
            console.warn("[uWS] Socket.IO attachApp() is unavailable. Falling back to default ws engine.");
            return { io: null, app: null, port: 0, enabled: false, reason: "missing-attachApp" };
        }

        uwsApp = uWS.App();
        io.attachApp(uwsApp, socketOptions || {});

        uwsApp.listen(UWS_PORT, function (token) {
            uwsListenSocket = token;
            if (token) {
                console.log("[uWS] uWebSockets.js is ACTIVE on port " + UWS_PORT);
                console.log("[uWS] Configure NGINX to proxy /socket.io/ to 127.0.0.1:" + UWS_PORT);
            } else {
                console.error("[uWS] Failed to listen on port " + UWS_PORT + ". Port may be in use.");
            }
        });

        return { io, app: uwsApp, port: UWS_PORT, enabled: true, reason: "active" };
    } catch (err) {
        console.error("[uWS] Init failed:", err && err.message ? err.message : err);
        return { io: null, app: null, port: 0, enabled: false, reason: "init-failed" };
    }
}

function initUWebSocketsTransport(io, socketOptions) {
    if (!UWS_ENABLED) {
        console.log("[uWS] Disabled. Set UWS_ENABLED=1 to enable the staging transport.");
        return { app: null, port: 0, enabled: false, reason: "disabled" };
    }
    if (!io || typeof io.attachApp !== "function") {
        console.warn("[uWS] Socket.IO attachApp() is unavailable. uWS was not started.");
        return { app: null, port: 0, enabled: false, reason: "missing-attachApp" };
    }

    const uWS = loadUWebSockets();
    if (!uWS) {
        return { app: null, port: 0, enabled: false, reason: "missing-package" };
    }

    try {
        uwsApp = uWS.App();
        io.attachApp(uwsApp, socketOptions || {});
        uwsApp.listen(UWS_PORT, function (token) {
            uwsListenSocket = token;
            if (token) {
                console.log("[uWS] uWebSockets.js is ACTIVE on port " + UWS_PORT);
            } else {
                console.error("[uWS] Failed to listen on port " + UWS_PORT + ". Port may be in use.");
            }
        });
        return { app: uwsApp, port: UWS_PORT, enabled: true, reason: "active" };
    } catch (err) {
        console.error("[uWS] Init failed:", err && err.message ? err.message : err);
        return { app: null, port: 0, enabled: false, reason: "init-failed" };
    }
}

function shutdownUWebSockets() {
    if (!uwsListenSocket) {
        return;
    }
    try {
        const uWS = require("uWebSockets.js");
        uWS.us_listen_socket_close(uwsListenSocket);
        uwsListenSocket = null;
        console.log("[uWS] Gracefully shut down.");
    } catch (e) { }
}

module.exports = {
    createUWebSocketsSocketServer,
    initUWebSocketsTransport,
    shutdownUWebSockets,
    UWS_ENABLED,
    UWS_PORT
};
