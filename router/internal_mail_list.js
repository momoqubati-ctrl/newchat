class InternalMailRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS internal_mail (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      from_uid VARCHAR(255) NOT NULL,
      from_username VARCHAR(255) DEFAULT '',
      from_topic VARCHAR(255) DEFAULT '',
      from_pic VARCHAR(255) DEFAULT '',
      to_uid VARCHAR(255) NOT NULL,
      to_username VARCHAR(255) DEFAULT '',
      to_topic VARCHAR(255) DEFAULT '',
      to_pic VARCHAR(255) DEFAULT '',
      body TEXT,
      is_read TINYINT(1) DEFAULT 0,
      created_at BIGINT NOT NULL,
      read_at BIGINT DEFAULT 0,
      INDEX idx_internal_mail_to_uid_read (to_uid, is_read),
      INDEX idx_internal_mail_to_uid_created (to_uid, created_at),
      INDEX idx_internal_mail_from_uid_created (from_uid, created_at)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.from_uid || !data.to_uid) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO internal_mail (
                from_uid, from_username, from_topic, from_pic,
                to_uid, to_username, to_topic, to_pic,
                body, is_read, created_at, read_at
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.from_uid,
                data.from_username || "",
                data.from_topic || "",
                data.from_pic || "",
                data.to_uid,
                data.to_username || "",
                data.to_topic || "",
                data.to_pic || "",
                data.body || "",
                data.is_read ? 1 : 0,
                parseInt(data.created_at, 10) || Date.now(),
                parseInt(data.read_at, 10) || 0
            ]
        );
    }

    getById(id) {
        return this.dao.get(`SELECT * FROM internal_mail WHERE id = ? LIMIT 1`, [parseInt(id, 10) || 0]);
    }

    getInboxByUid(toUid, limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 50));
        return this.dao.all(
            `SELECT * FROM internal_mail WHERE to_uid = ? ORDER BY id DESC LIMIT ${lim}`,
            [String(toUid || "")]
        );
    }

    getSentByUid(fromUid, limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 50));
        return this.dao.all(
            `SELECT * FROM internal_mail WHERE from_uid = ? ORDER BY id DESC LIMIT ${lim}`,
            [String(fromUid || "")]
        );
    }

    countUnreadByToUid(toUid) {
        return this.dao.get(
            `SELECT COUNT(*) AS c FROM internal_mail WHERE to_uid = ? AND is_read = 0`,
            [String(toUid || "")]
        ).then((row) => parseInt(row && row.c, 10) || 0);
    }

    markReadById(id, toUid, readAt, executor) {
        const db = executor || this.dao;
        return db.run(
            `UPDATE internal_mail SET is_read = 1, read_at = ? WHERE id = ? AND to_uid = ? AND is_read = 0`,
            [
                parseInt(readAt, 10) || Date.now(),
                parseInt(id, 10) || 0,
                String(toUid || "")
            ]
        );
    }
}

module.exports = InternalMailRepo;
