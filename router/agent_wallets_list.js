class AgentWalletsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS agent_wallets (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      agent_id BIGINT NOT NULL,
      balance_coins BIGINT DEFAULT 0,
      reserved_coins BIGINT DEFAULT 0,
      status VARCHAR(32) DEFAULT 'active',
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL,
      UNIQUE KEY uniq_agent_wallets_agent_id (agent_id),
      INDEX idx_agent_wallets_status (status)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.agent_id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        const now = parseInt(data.updated_at, 10) || parseInt(data.created_at, 10) || Date.now();
        return db.run(
            `INSERT INTO agent_wallets (agent_id,balance_coins,reserved_coins,status,created_at,updated_at)
             VALUES (?,?,?,?,?,?)`,
            [
                parseInt(data.agent_id, 10) || 0,
                parseInt(data.balance_coins, 10) || 0,
                parseInt(data.reserved_coins, 10) || 0,
                data.status || "active",
                parseInt(data.created_at, 10) || now,
                now
            ]
        );
    }

    ensureByAgentId(agentId) {
        const aid = parseInt(agentId, 10) || 0;
        if (aid < 1) {
            return Promise.resolve(null);
        }
        return this.dao.get("SELECT id FROM agent_wallets WHERE agent_id = ?", [aid]).then((row) => {
            if (row && row.id) {
                return row;
            }
            const now = Date.now();
            return this.dao.run(
                "INSERT INTO agent_wallets (agent_id,balance_coins,reserved_coins,status,created_at,updated_at) VALUES (?,?,?,?,?,?)",
                [aid, 0, 0, "active", now, now]
            ).catch((err) => {
                if (err && (err.code === "ER_DUP_ENTRY" || Number(err.errno) === 1062)) {
                    return true;
                }
                throw err;
            });
        });
    }

    getByAgentId(agentId) {
        const aid = parseInt(agentId, 10) || 0;
        return this.ensureByAgentId(aid).then(() => {
            return this.dao.get("SELECT * FROM agent_wallets WHERE agent_id = ?", [aid]);
        });
    }
}

module.exports = AgentWalletsRepo;
