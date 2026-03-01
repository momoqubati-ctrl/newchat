class GiftNotificationsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS gift_notifications (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      txid VARCHAR(128) DEFAULT '',
      to_uid VARCHAR(255) NOT NULL,
      to_idreg INT DEFAULT 0,
      from_uid VARCHAR(255) DEFAULT '',
      from_idreg INT DEFAULT 0,
      from_topic VARCHAR(255) DEFAULT '',
      gift_file VARCHAR(255) DEFAULT '',
      coin BIGINT DEFAULT 0,
      note TEXT,
      is_read TINYINT(1) DEFAULT 0,
      created_at BIGINT NOT NULL,
      read_at BIGINT DEFAULT 0,
      INDEX idx_to_uid_read (to_uid, is_read),
      INDEX idx_created_at (created_at),
      INDEX idx_txid (txid)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.to_uid) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO gift_notifications (txid,to_uid,to_idreg,from_uid,from_idreg,from_topic,gift_file,coin,note,is_read,created_at,read_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.txid || "",
                data.to_uid,
                parseInt(data.to_idreg, 10) || 0,
                data.from_uid || "",
                parseInt(data.from_idreg, 10) || 0,
                data.from_topic || "",
                data.gift_file || "",
                parseInt(data.coin, 10) || 0,
                data.note || "",
                data.is_read ? 1 : 0,
                parseInt(data.created_at, 10) || new Date().getTime(),
                parseInt(data.read_at, 10) || 0
            ]
        );
    }

    getUnreadByToUid(toUid, limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 50));
        return this.dao.all(
            `SELECT * FROM gift_notifications WHERE to_uid = ? AND is_read = 0 ORDER BY id ASC LIMIT ${lim}`,
            [toUid]
        );
    }

    markAllRead(toUid, readAt) {
        return this.dao.run(
            `UPDATE gift_notifications SET is_read = 1, read_at = ? WHERE to_uid = ? AND is_read = 0`,
            [parseInt(readAt, 10) || new Date().getTime(), toUid]
        );
    }
}

module.exports = GiftNotificationsRepo;
