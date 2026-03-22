class AgentPaymentMethodsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS agent_payment_methods (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      agent_id BIGINT NOT NULL,
      method_name VARCHAR(255) NOT NULL,
      account_name VARCHAR(255) DEFAULT '',
      account_identifier VARCHAR(255) DEFAULT '',
      instructions TEXT,
      is_active TINYINT(1) DEFAULT 1,
      sort_order INT DEFAULT 0,
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL,
      INDEX idx_agent_payment_methods_agent (agent_id),
      INDEX idx_agent_payment_methods_active (is_active)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.agent_id || !data.method_name) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        const now = parseInt(data.updated_at, 10) || parseInt(data.created_at, 10) || Date.now();
        return db.run(
            `INSERT INTO agent_payment_methods (agent_id,method_name,account_name,account_identifier,instructions,is_active,sort_order,created_at,updated_at)
             VALUES (?,?,?,?,?,?,?,?,?)`,
            [
                parseInt(data.agent_id, 10) || 0,
                data.method_name || "",
                data.account_name || "",
                data.account_identifier || "",
                data.instructions || "",
                data.is_active ? 1 : 0,
                parseInt(data.sort_order, 10) || 0,
                parseInt(data.created_at, 10) || now,
                now
            ]
        );
    }

    update(data, executor) {
        if (!data || !data.id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `UPDATE agent_payment_methods
             SET method_name = ?, account_name = ?, account_identifier = ?, instructions = ?, is_active = ?, sort_order = ?, updated_at = ?
             WHERE id = ?`,
            [
                data.method_name || "",
                data.account_name || "",
                data.account_identifier || "",
                data.instructions || "",
                data.is_active ? 1 : 0,
                parseInt(data.sort_order, 10) || 0,
                parseInt(data.updated_at, 10) || Date.now(),
                parseInt(data.id, 10) || 0
            ]
        );
    }

    updateStatus(data, executor) {
        if (!data || !data.id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            "UPDATE agent_payment_methods SET is_active = ?, updated_at = ? WHERE id = ?",
            [
                data.is_active ? 1 : 0,
                parseInt(data.updated_at, 10) || Date.now(),
                parseInt(data.id, 10) || 0
            ]
        );
    }

    getById(id, executor) {
        const db = executor || this.dao;
        return db.get("SELECT * FROM agent_payment_methods WHERE id = ?", [parseInt(id, 10) || 0]);
    }

    getByAgentId(agentId, activeOnly) {
        const aid = parseInt(agentId, 10) || 0;
        if (activeOnly) {
            return this.dao.all(
                "SELECT * FROM agent_payment_methods WHERE agent_id = ? AND is_active = 1 ORDER BY sort_order ASC, id ASC",
                [aid]
            );
        }
        return this.dao.all(
            "SELECT * FROM agent_payment_methods WHERE agent_id = ? ORDER BY is_active DESC, sort_order ASC, id ASC",
            [aid]
        );
    }

    getByAgentIds(agentIds, activeOnly) {
        const ids = (Array.isArray(agentIds) ? agentIds : [])
            .map((id) => parseInt(id, 10) || 0)
            .filter((id) => id > 0);
        if (!ids.length) {
            return Promise.resolve([]);
        }
        const placeholders = ids.map(() => "?").join(",");
        const whereActive = activeOnly ? " AND is_active = 1" : "";
        return this.dao.all(
            `SELECT * FROM agent_payment_methods WHERE agent_id IN (${placeholders})${whereActive} ORDER BY agent_id ASC, is_active DESC, sort_order ASC, id ASC`,
            ids
        );
    }
}

module.exports = AgentPaymentMethodsRepo;
