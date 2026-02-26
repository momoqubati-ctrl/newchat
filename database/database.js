const mysql = require('mysql');
const Promise = require('bluebird');
const fs = require('fs');
const path = require('path');
const Config = require("../config");

const pool = mysql.createPool({
    connectionLimit: 20,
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
                console.log("Database connection error:", err);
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
                    throw err;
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
            pool.query(sql, params, function (err, result) {
                if (err) {
                    console.log('Error running sql ' + sql);
                    console.log(err);
                    reject(err);
                } else {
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
            pool.query(sql, params, (err, result) => {
                if (err) {
                    console.log('Error running sql: ' + sql);
                    console.log(err);
                    reject(err);
                } else {
                    const rows = JSON.parse(JSON.stringify(result));
                    resolve(rows[0]);
                }
            });
        });
    }

    all(sql, params = []) {
        return new Promise((resolve, reject) => {
            pool.query(sql, params, (err, rows) => {
                if (err) {
                    console.log('Error running sql: ' + sql);
                    console.log(err);
                    reject(err);
                } else {
                    resolve(JSON.parse(JSON.stringify(rows)));
                }
            });
        });
    }
}

module.exports = AppDataBase;
