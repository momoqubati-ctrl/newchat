"use strict";

const mysql = require("mysql");
const Config = require("../config");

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

function randomString(length) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let out = "";
    for (let i = 0; i < length; i += 1) {
        out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
}

function randomIp() {
    function chunk(min, max) {
        return String(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return [chunk(11, 223), chunk(0, 255), chunk(0, 255), chunk(1, 254)].join(".");
}

function escapeRegex(value) {
    return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const count = Math.max(1, asInt(argValue("count", "100"), 100));
const source = String(argValue("source", "mohammed")).trim();
const prefix = String(argValue("prefix", source + " bot")).trim();
const room = String(argValue("room", "D8D8A9A9C00")).trim();
const rooms = String(argValue("rooms", "")).split(",").map((item) => item.trim()).filter(Boolean);
const roomList = rooms.length ? rooms : [room];
const country = String(argValue("country", "ye")).trim();
const power = String(argValue("power", "")).trim();
const status = Math.max(0, asInt(argValue("status", "0"), 0));
const message = String(argValue("message", "مرحبا بكم")).trim();

const conn = mysql.createConnection({
    host: Config.HostDB,
    user: Config.UserDB,
    password: Config.PassDB,
    database: Config.DBDB,
    charset: "utf8mb4"
});

function query(sql, params) {
    return new Promise((resolve, reject) => {
        conn.query(sql, params, (err, rows) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(rows);
        });
    });
}

async function getSourceUser() {
    const rows = await query(
        "SELECT topic, username, pic FROM users WHERE username = ? OR topic = ? ORDER BY idreg ASC LIMIT 1",
        [source, source]
    );
    return Array.isArray(rows) && rows.length ? rows[0] : null;
}

async function getExistingBotTopics() {
    const rows = await query("SELECT topic FROM bots WHERE topic LIKE ?", [prefix + "%"]);
    const suffixRegex = new RegExp("^" + escapeRegex(prefix) + "\\s+(\\d+)$");
    const used = new Set();
    (rows || []).forEach((row) => {
        const topic = String(row && row.topic || "").trim();
        const match = suffixRegex.exec(topic);
        if (match) {
            used.add(parseInt(match[1], 10));
        }
    });
    return used;
}

function nextAvailableNumber(usedSet, startAt) {
    let current = Math.max(1, startAt);
    while (usedSet.has(current)) {
        current += 1;
    }
    usedSet.add(current);
    return current;
}

async function insertBots(picPath) {
    const usedSuffixes = await getExistingBotTopics();
    const rows = [];
    for (let i = 1; i <= count; i += 1) {
        const suffix = nextAvailableNumber(usedSuffixes, i);
        rows.push([
            message,
            picPath,
            power,
            country,
            roomList[(i - 1) % roomList.length],
            randomIp(),
            "bot-" + randomString(18),
            status,
            prefix + " " + suffix
        ]);
    }

    return query(
        "INSERT INTO bots (msg, pic, power, country, room, ip, id, stat, topic) VALUES ?",
        [rows]
    );
}

async function main() {
    await new Promise((resolve, reject) => {
        conn.connect((err) => {
            if (err) {
                reject(err);
                return;
            }
            resolve();
        });
    });

    try {
        const sourceUser = await getSourceUser();
        const picPath = sourceUser && sourceUser.pic ? String(sourceUser.pic) : "pic.png";
        const result = await insertBots(picPath);
        console.log("[bots:create-talking] done", JSON.stringify({
            count: count,
            source: source,
            sourcePic: picPath,
            prefix: prefix,
            room: room,
            rooms: roomList,
            country: country,
            status: status,
            power: power,
            affectedRows: result && result.affectedRows
        }));
    } finally {
        conn.end();
    }
}

main().catch((err) => {
    console.error("[bots:create-talking] failed", err && err.message ? err.message : err);
    process.exit(1);
});
