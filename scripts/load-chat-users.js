"use strict";

const { io } = require("socket.io-client");

function argValue(name, fallback) {
    const prefix = "--" + name + "=";
    const raw = process.argv.find((item) => item.indexOf(prefix) === 0);
    if (!raw) {
        return fallback;
    }
    return raw.slice(prefix.length);
}

function asInt(value, fallback) {
    const parsed = parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : fallback;
}

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomToken(length) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let out = "";
    for (let i = 0; i < length; i += 1) {
        out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
}

const baseUrl = argValue("url", process.env.LOADTEST_URL || "http://127.0.0.1:3002");
const roomId = argValue("room", process.env.LOADTEST_ROOM_ID || "efOiAhhNdL");
const count = asInt(argValue("count", process.env.LOADTEST_USER_COUNT || "500"), 500);
const prefix = argValue("prefix", process.env.LOADTEST_USER_PREFIX || "loaduser");
const password = argValue("password", process.env.LOADTEST_PASSWORD || "LoadTest@123");
const connectDelayMs = asInt(argValue("connect-delay", process.env.LOADTEST_CONNECT_DELAY_MS || "20"), 20);
const messageEveryMs = asInt(argValue("message-every", process.env.LOADTEST_MESSAGE_EVERY_MS || "15000"), 15000);
const startSendAfterMs = asInt(argValue("warmup", process.env.LOADTEST_WARMUP_MS || "8000"), 8000);
const maxMessagesPerUser = asInt(argValue("messages-per-user", process.env.LOADTEST_MESSAGES_PER_USER || "0"), 0);

const clients = [];
const stats = {
    connected: 0,
    authenticated: 0,
    roomJoined: 0,
    sentMessages: 0,
    authErrors: 0
};

function buildFakeIp(index) {
    const part2 = Math.floor(index / 250) % 250;
    const part3 = index % 250;
    return "10.21." + part2 + "." + (part3 + 1);
}

function buildQuery(index) {
    return {
        plt: "Android",
        wk: "lt" + String(index).padStart(4, "0"),
        version: "11",
        browser: "Chrome",
        c: randomToken(10)
    };
}

function connectClient(index) {
    const serial = String(index).padStart(4, "0");
    const username = prefix + serial;
    const fakeIp = buildFakeIp(index);
    const socket = io(baseUrl, {
        path: "/socket.io",
        transports: ["polling", "websocket"],
        timeout: 20000,
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 2000,
        reconnectionDelayMax: 10000,
        forceNew: true,
        query: buildQuery(index),
        extraHeaders: {
            "x-forwarded-for": fakeIp
        }
    });

    const clientState = {
        index,
        username,
        fakeIp,
        socket,
        authed: false,
        joined: false,
        sent: 0,
        interval: null
    };
    clients.push(clientState);

    socket.on("connect", () => {
        stats.connected += 1;
        socket.emit("msg", {
            cmd: "sagin",
            data: {
                username,
                password,
                stealth: false,
                gh: "XLOAD",
                ss: "load-" + serial,
                refr: "loadtest",
                r: "*"
            }
        });
    });

    socket.on("msg", (payload) => {
        if (!payload || typeof payload !== "object") {
            return;
        }
        if (payload.cmd === "sagin") {
            const data = payload.data || {};
            if (data.msg === "ok" && !clientState.authed) {
                clientState.authed = true;
                stats.authenticated += 1;
                socket.emit("msg", {
                    cmd: "rjoin",
                    data: {
                        id: roomId,
                        pwd: "",
                        myroom: ""
                    }
                });
                return;
            }
            if (data.msg && data.msg !== "ok") {
                stats.authErrors += 1;
                console.log("[loadtest:auth-error]", username, data.msg);
            }
            return;
        }

        if (payload.cmd === "rjoin" && clientState.authed && !clientState.joined) {
            clientState.joined = true;
            stats.roomJoined += 1;
            return;
        }
    });

    socket.on("disconnect", () => {
        if (clientState.interval) {
            clearInterval(clientState.interval);
            clientState.interval = null;
        }
    });
}

function startMessaging() {
    clients.forEach((clientState) => {
        if (!clientState.joined || clientState.interval) {
            return;
        }
        const baseDelay = Math.floor(Math.random() * 3000);
        setTimeout(() => {
            clientState.interval = setInterval(() => {
                if (!clientState.socket.connected || !clientState.joined) {
                    return;
                }
                if (maxMessagesPerUser > 0 && clientState.sent >= maxMessagesPerUser) {
                    clearInterval(clientState.interval);
                    clientState.interval = null;
                    return;
                }
                clientState.sent += 1;
                stats.sentMessages += 1;
                clientState.socket.emit("msg", {
                    cmd: "msg",
                    data: {
                        msg: "[loadtest] " + clientState.username + " #" + clientState.sent,
                        reply: ""
                    }
                });
            }, messageEveryMs + Math.floor(Math.random() * 2000));
        }, baseDelay);
    });
}

function printStats() {
    console.log("[loadtest:stats]", JSON.stringify({
        url: baseUrl,
        roomId,
        count,
        connected: stats.connected,
        authenticated: stats.authenticated,
        roomJoined: stats.roomJoined,
        sentMessages: stats.sentMessages,
        authErrors: stats.authErrors
    }));
}

async function main() {
    console.log("[loadtest:start]", JSON.stringify({
        url: baseUrl,
        roomId,
        count,
        prefix,
        connectDelayMs,
        messageEveryMs,
        startSendAfterMs
    }));

    for (let i = 1; i <= count; i += 1) {
        connectClient(i);
        if (connectDelayMs > 0) {
            await wait(connectDelayMs);
        }
    }

    setInterval(printStats, 5000);
    setTimeout(startMessaging, startSendAfterMs);
}

process.on("SIGINT", () => {
    clients.forEach((clientState) => {
        if (clientState.interval) {
            clearInterval(clientState.interval);
        }
        if (clientState.socket) {
            clientState.socket.disconnect();
        }
    });
    printStats();
    process.exit(0);
});

main().catch((err) => {
    console.error("[loadtest:fatal]", err && err.stack ? err.stack : err);
    process.exit(1);
});
