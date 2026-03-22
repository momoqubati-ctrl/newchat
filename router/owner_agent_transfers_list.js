class OwnerAgentTransfersRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS owner_agent_transfers (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      txid VARCHAR(128) DEFAULT '',
      agent_id BIGINT NOT NULL,
      coins_amount BIGINT NOT NULL,
      settlement_amount_local DECIMAL(18,4) DEFAULT 0,
      currency VARCHAR(16) DEFAULT '',
      status VARCHAR(32) DEFAULT 'approved',
      note TEXT,
      created_by VARCHAR(255) DEFAULT '',
      approved_by VARCHAR(255) DEFAULT '',
      created_at BIGINT NOT NULL,
      approved_at BIGINT DEFAULT 0,
      INDEX idx_owner_agent_transfers_agent (agent_id),
      INDEX idx_owner_agent_transfers_txid (txid),
      INDEX idx_owner_agent_transfers_created (created_at)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.agent_id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO owner_agent_transfers (txid,agent_id,coins_amount,settlement_amount_local,currency,status,note,created_by,approved_by,created_at,approved_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.txid || "",
                parseInt(data.agent_id, 10) || 0,
                parseInt(data.coins_amount, 10) || 0,
                Number(data.settlement_amount_local || 0),
                data.currency || "",
                data.status || "approved",
                data.note || "",
                data.created_by || "",
                data.approved_by || "",
                parseInt(data.created_at, 10) || Date.now(),
                parseInt(data.approved_at, 10) || 0
            ]
        );
    }

    getRecent(limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        return this.dao.all(
            `SELECT t.*, a.name AS agent_name, a.code AS agent_code
             FROM owner_agent_transfers t
             LEFT JOIN agents a ON a.id = t.agent_id
             ORDER BY t.id DESC
             LIMIT ${lim}`
        );
    }

    getRecentByAgentId(agentId, limit) {
        const aid = parseInt(agentId, 10) || 0;
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        return this.dao.all(
            `SELECT t.*, a.name AS agent_name, a.code AS agent_code
             FROM owner_agent_transfers t
             LEFT JOIN agents a ON a.id = t.agent_id
             WHERE t.agent_id = ?
             ORDER BY t.id DESC
             LIMIT ${lim}`,
            [aid]
        );
    }
}

module.exports = OwnerAgentTransfersRepo;
