const mysql = require('mysql2');
const Promise = require('bluebird');
const fs = require('fs');
const path = require('path');
const Config = require("../config");
const ENABLE_SLOW_QUERY_LOG = /^(1|true|yes)$/i.test(String(process.env.ENABLE_SLOW_QUERY_LOG || ""));
const SLOW_QUERY_MS = Math.max(50, parseInt(process.env.SLOW_QUERY_MS || Config.SlowQueryMs || 350, 10) || 350);
const DB_POOL_LIMIT = Math.max(10, parseInt(process.env.DB_POOL_LIMIT || Config.DBPoolLimit || 20, 10) || 20);

function logDatabaseError(scope, err, sql) {
    const code = err && err.code ? String(err.code) : "";
    const message = err && err.message ? String(err.message) : String(err || "");
    const sqlText = sql ? (" | sql=" + compactSql(sql)) : "";
    console.log("[DB:ERROR][" + scope + "] " + (code ? (code + " | ") : "") + message + sqlText);
}

function compactSql(sql) {
    return String(sql || "").replace(/\s+/g, " ").trim().slice(0, 400);
}

function logSlowQuery(kind, sql, startedAt, params) {
    if (!ENABLE_SLOW_QUERY_LOG) {
        return;
    }
    const ms = Date.now() - startedAt;
    if (ms < SLOW_QUERY_MS) {
        return;
    }
    try {
        const pCount = Array.isArray(params) ? params.length : 0;
        console.log("[DB:SLOW][" + kind + "] " + ms + "ms | params=" + pCount + " | " + compactSql(sql));
    } catch (err) {
        console.log("[DB:SLOW] " + ms + "ms");
    }
}

const pool = mysql.createPool({
    connectionLimit: DB_POOL_LIMIT,
    waitForConnections: true,
    queueLimit: 0,
    connectTimeout: 10000,
    host: Config.HostDB,
    user: Config.UserDB,
    password: Config.PassDB,
    database: Config.DBDB,
    charset: 'utf8mb4'
});

class AppDataBase {
    constructor() {
        pool.getConnection((err, connection) => {
            if (err) {
                logDatabaseError("connect", err);
                return;
            }
            console.log("Connected database!");
            connection.release();
        });
    }

    DatabaseTable() {
        pool.query("CREATE DATABASE IF NOT EXISTS " + Config.DBDB, function (err) {
            if (err) throw err;
        });
    }

    ExportDatabase(data) {
        if (data) {
            const users = fs.readFileSync(data).toString();
            pool.query(users, (err) => {
                if (err) {
                    logDatabaseError("export", err);
                    return;
                }
            });
        }
    }

    DeleteTable() {
        pool.query("DROP DATABASE " + Config.DBDB, function (err) {
            if (err) throw err;
        });
    }

    run(sql, params = []) {
        return new Promise((resolve, reject) => {
            const startedAt = Date.now();
            pool.query(sql, params, function (err, result) {
                if (err) {
                    logDatabaseError("run", err, sql);
                    reject(err);
                } else {
                    logSlowQuery("run", sql, startedAt, params);
                    resolve({
                        id: result && result.insertId ? result.insertId : 0,
                        affectedRows: result && result.affectedRows ? result.affectedRows : 0
                    });
                }
            });
        });
    }

    get(sql, params = []) {
        return new Promise((resolve, reject) => {
            const startedAt = Date.now();
            pool.query(sql, params, (err, result) => {
                if (err) {
                    logDatabaseError("get", err, sql);
                    reject(err);
                } else {
                    logSlowQuery("get", sql, startedAt, params);
                    resolve(result[0]);
                }
            });
        });
    }

    all(sql, params = []) {
        return new Promise((resolve, reject) => {
            const startedAt = Date.now();
            pool.query(sql, params, (err, rows) => {
                if (err) {
                    logDatabaseError("all", err, sql);
                    reject(err);
                } else {
                    logSlowQuery("all", sql, startedAt, params);
                    resolve(rows);
                }
            });
        });
    }

    getConnection() {
        return new Promise((resolve, reject) => {
            pool.getConnection((err, connection) => {
                if (err) {
                    logDatabaseError("getConnection", err);
                    reject(err);
                    return;
                }
                resolve(connection);
            });
        });
    }

    transaction(work) {
        return this.getConnection().then((connection) => {
            const tx = {
                run: (sql, params = []) => {
                    return new Promise((resolve, reject) => {
                        const startedAt = Date.now();
                        connection.query(sql, params, (err, result) => {
                            if (err) {
                                logDatabaseError("tx.run", err, sql);
                                reject(err);
                                return;
                            }
                            logSlowQuery("tx.run", sql, startedAt, params);
                            resolve({
                                id: result && result.insertId ? result.insertId : 0,
                                affectedRows: result && result.affectedRows ? result.affectedRows : 0
                            });
                        });
                    });
                },
                get: (sql, params = []) => {
                    return new Promise((resolve, reject) => {
                        const startedAt = Date.now();
                        connection.query(sql, params, (err, rows) => {
                            if (err) {
                                logDatabaseError("tx.get", err, sql);
                                reject(err);
                                return;
                            }
                            logSlowQuery("tx.get", sql, startedAt, params);
                            resolve(rows[0]);
                        });
                    });
                },
                all: (sql, params = []) => {
                    return new Promise((resolve, reject) => {
                        const startedAt = Date.now();
                        connection.query(sql, params, (err, rows) => {
                            if (err) {
                                logDatabaseError("tx.all", err, sql);
                                reject(err);
                                return;
                            }
                            logSlowQuery("tx.all", sql, startedAt, params);
                            resolve(rows || []);
                        });
                    });
                }
            };

            return new Promise((resolve, reject) => {
                connection.beginTransaction((beginErr) => {
                    if (beginErr) {
                        logDatabaseError("tx.begin", beginErr);
                        connection.release();
                        reject(beginErr);
                        return;
                    }
                    Promise.resolve()
                        .then(() => work(tx))
                        .then((result) => {
                            connection.commit((commitErr) => {
                                connection.release();
                                if (commitErr) {
                                    logDatabaseError("tx.commit", commitErr);
                                    reject(commitErr);
                                    return;
                                }
                                resolve(result);
                            });
                        })
                        .catch((workErr) => {
                            connection.rollback(() => {
                                logDatabaseError("tx.rollback", workErr);
                                connection.release();
                                reject(workErr);
                            });
                        });
                });
            });
        }).catch((err) => {
            logDatabaseError("transaction", err);
            throw err;
        });
    }
}

module.exports = AppDataBase;
