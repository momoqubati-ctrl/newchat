class AgentWalletLedgerRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS agent_wallet_ledger (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      txid VARCHAR(128) DEFAULT '',
      agent_id BIGINT NOT NULL,
      event_type VARCHAR(64) NOT NULL,
      amount BIGINT NOT NULL,
      before_balance BIGINT NOT NULL,
      after_balance BIGINT NOT NULL,
      actor_type VARCHAR(64) DEFAULT '',
      actor_id VARCHAR(255) DEFAULT '',
      counterparty_type VARCHAR(64) DEFAULT '',
      counterparty_id VARCHAR(255) DEFAULT '',
      note TEXT,
      reference_table VARCHAR(128) DEFAULT '',
      reference_id BIGINT DEFAULT 0,
      created_at BIGINT NOT NULL,
      INDEX idx_agent_wallet_ledger_agent (agent_id),
      INDEX idx_agent_wallet_ledger_txid (txid),
      INDEX idx_agent_wallet_ledger_created (created_at)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.agent_id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO agent_wallet_ledger (txid,agent_id,event_type,amount,before_balance,after_balance,actor_type,actor_id,counterparty_type,counterparty_id,note,reference_table,reference_id,created_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.txid || "",
                parseInt(data.agent_id, 10) || 0,
                data.event_type || "",
                parseInt(data.amount, 10) || 0,
                parseInt(data.before_balance, 10) || 0,
                parseInt(data.after_balance, 10) || 0,
                data.actor_type || "",
                data.actor_id || "",
                data.counterparty_type || "",
                data.counterparty_id || "",
                data.note || "",
                data.reference_table || "",
                parseInt(data.reference_id, 10) || 0,
                parseInt(data.created_at, 10) || Date.now()
            ]
        );
    }

    getRecentByAgentId(agentId, limit) {
        const aid = parseInt(agentId, 10) || 0;
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        return this.dao.all(
            `SELECT * FROM agent_wallet_ledger WHERE agent_id = ? ORDER BY id DESC LIMIT ${lim}`,
            [aid]
        );
    }
}

module.exports = AgentWalletLedgerRepo;
