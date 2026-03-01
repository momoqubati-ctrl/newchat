class CoinLedgerRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS coin_ledger (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      txid VARCHAR(128) DEFAULT '',
      event_type VARCHAR(64) NOT NULL,
      actor_uid VARCHAR(255) DEFAULT '',
      actor_idreg INT DEFAULT 0,
      user_uid VARCHAR(255) DEFAULT '',
      user_idreg INT DEFAULT 0,
      counterparty_uid VARCHAR(255) DEFAULT '',
      counterparty_idreg INT DEFAULT 0,
      amount BIGINT NOT NULL,
      before_balance BIGINT NOT NULL,
      after_balance BIGINT NOT NULL,
      gift_file VARCHAR(255) DEFAULT '',
      note TEXT,
      ip VARCHAR(255) DEFAULT '',
      created_at BIGINT NOT NULL,
      INDEX idx_txid (txid),
      INDEX idx_user_uid (user_uid),
      INDEX idx_created_at (created_at)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO coin_ledger (txid,event_type,actor_uid,actor_idreg,user_uid,user_idreg,counterparty_uid,counterparty_idreg,amount,before_balance,after_balance,gift_file,note,ip,created_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.txid || "",
                data.event_type || "",
                data.actor_uid || "",
                parseInt(data.actor_idreg, 10) || 0,
                data.user_uid || "",
                parseInt(data.user_idreg, 10) || 0,
                data.counterparty_uid || "",
                parseInt(data.counterparty_idreg, 10) || 0,
                parseInt(data.amount, 10) || 0,
                parseInt(data.before_balance, 10) || 0,
                parseInt(data.after_balance, 10) || 0,
                data.gift_file || "",
                data.note || "",
                data.ip || "",
                parseInt(data.created_at, 10) || new Date().getTime()
            ]
        );
    }

    getByUserUid(userUid, limit) {
        const lim = Math.min(500, Math.max(1, parseInt(limit, 10) || 100));
        return this.dao.all(
            `SELECT * FROM coin_ledger WHERE user_uid = ? ORDER BY id DESC LIMIT ${lim}`,
            [userUid]
        );
    }
}

module.exports = CoinLedgerRepo;
