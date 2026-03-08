"use strict";

const mysql = require("mysql");
const passwordHash = require("password-hash");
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

const count = asInt(argValue("count", "500"), 500);
const prefix = argValue("prefix", "loaduser");
const password = argValue("password", "LoadTest@123");
const topicPrefix = argValue("topic-prefix", "عضو اختبار");

const conn = mysql.createConnection({
    host: Config.HostDB,
    user: Config.UserDB,
    password: Config.PassDB,
    database: Config.DBDB,
    charset: "utf8mb4"
});

function buildRows() {
    const rows = [];
    const now = Date.now();
    for (let i = 1; i <= count; i += 1) {
        const serial = String(i).padStart(4, "0");
        const username = prefix + serial;
        rows.push([
            0,
            "127.0.0.1",
            "load.seed." + serial,
            "",
            "seed-" + serial,
            randomString(31),
            randomString(22),
            topicPrefix + " " + i,
            username,
            passwordHash.generate(password),
            randomString(177),
            now
        ]);
    }
    return rows;
}

const rows = buildRows();
const sql = "" +
    "INSERT INTO users " +
    "(documentationc, ip, fp, power, id, lid, uid, topic, username, password, token, joinuser) " +
    "VALUES ? " +
    "ON DUPLICATE KEY UPDATE " +
    "topic = VALUES(topic), " +
    "password = VALUES(password), " +
    "joinuser = VALUES(joinuser)";

conn.connect((connectErr) => {
    if (connectErr) {
        console.error("[loadtest:create-users] db connect failed", connectErr.message);
        process.exit(1);
        return;
    }

    conn.query(sql, [rows], (err, result) => {
        conn.end();
        if (err) {
            console.error("[loadtest:create-users] insert failed", err.message);
            process.exit(1);
            return;
        }
        console.log("[loadtest:create-users] done", JSON.stringify({
            count,
            prefix,
            password,
            affectedRows: result && result.affectedRows
        }));
    });
});
