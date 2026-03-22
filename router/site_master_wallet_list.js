class SiteMasterWalletRepo {
    constructor(dao) {
        this.dao = dao;
        this._createTablePromise = null;
    }

    createTable() {
        if (this._createTablePromise) {
            return this._createTablePromise;
        }
        const sql = `
    CREATE TABLE IF NOT EXISTS site_master_wallet (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      site_id INT NOT NULL,
      balance_coins BIGINT DEFAULT 0,
      reserved_coins BIGINT DEFAULT 0,
      status VARCHAR(32) DEFAULT 'active',
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL,
      UNIQUE KEY uniq_site_master_wallet_site_id (site_id)
    )`;
        this._createTablePromise = this.dao.run(sql).then(() => {
            return this.ensureDefaultRow(1);
        }).catch((err) => {
            this._createTablePromise = null;
            throw err;
        });
        return this._createTablePromise;
    }

    ensureDefaultRow(siteId) {
        const sid = Math.max(1, parseInt(siteId, 10) || 1);
        return this.dao.get("SELECT id FROM site_master_wallet WHERE site_id = ?", [sid]).then((row) => {
            if (row && row.id) {
                return row;
            }
            const now = Date.now();
            return this.dao.run(
                "INSERT INTO site_master_wallet (site_id,balance_coins,reserved_coins,status,created_at,updated_at) VALUES (?,?,?,?,?,?)",
                [sid, 0, 0, "active", now, now]
            ).catch((err) => {
                if (err && (err.code === "ER_DUP_ENTRY" || Number(err.errno) === 1062)) {
                    return true;
                }
                throw err;
            });
        });
    }

    getBySiteId(siteId) {
        const sid = Math.max(1, parseInt(siteId, 10) || 1);
        return this.ensureDefaultRow(sid).then(() => {
            return this.dao.get("SELECT * FROM site_master_wallet WHERE site_id = ?", [sid]);
        });
    }
}

module.exports = SiteMasterWalletRepo;
