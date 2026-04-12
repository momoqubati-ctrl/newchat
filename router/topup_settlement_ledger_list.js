class TopupSettlementLedgerRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS topup_settlement_ledger (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      txid VARCHAR(128) DEFAULT '',
      order_id BIGINT NOT NULL,
      order_no VARCHAR(64) DEFAULT '',
      event_type VARCHAR(64) NOT NULL,
      agent_id BIGINT DEFAULT 0,
      agent_name VARCHAR(255) DEFAULT '',
      user_uid VARCHAR(255) DEFAULT '',
      user_idreg INT DEFAULT 0,
      package_id BIGINT DEFAULT 0,
      package_title VARCHAR(255) DEFAULT '',
      package_coins BIGINT DEFAULT 0,
      currency VARCHAR(16) DEFAULT '',
      customer_price_local DECIMAL(18,4) DEFAULT 0,
      site_share_local DECIMAL(18,4) DEFAULT 0,
      agent_profit_local DECIMAL(18,4) DEFAULT 0,
      processed_by VARCHAR(255) DEFAULT '',
      note TEXT,
      created_at BIGINT NOT NULL,
      INDEX idx_topup_settlement_order (order_id),
      INDEX idx_topup_settlement_txid (txid),
      INDEX idx_topup_settlement_created (created_at),
      INDEX idx_topup_settlement_agent (agent_id)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.order_id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO topup_settlement_ledger (txid,order_id,order_no,event_type,agent_id,agent_name,user_uid,user_idreg,package_id,package_title,package_coins,currency,customer_price_local,site_share_local,agent_profit_local,processed_by,note,created_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.txid || "",
                parseInt(data.order_id, 10) || 0,
                data.order_no || "",
                data.event_type || "topup_approved",
                parseInt(data.agent_id, 10) || 0,
                data.agent_name || "",
                data.user_uid || "",
                parseInt(data.user_idreg, 10) || 0,
                parseInt(data.package_id, 10) || 0,
                data.package_title || "",
                parseInt(data.package_coins, 10) || 0,
                data.currency || "",
                Number(data.customer_price_local || 0),
                Number(data.site_share_local || 0),
                Number(data.agent_profit_local || 0),
                data.processed_by || "",
                data.note || "",
                parseInt(data.created_at, 10) || Date.now()
            ]
        );
    }

    getRecent(limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        return this.dao.all(`SELECT * FROM topup_settlement_ledger ORDER BY id DESC LIMIT ${lim}`);
    }
}

module.exports = TopupSettlementLedgerRepo;
