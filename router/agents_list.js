class AgentsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS agents (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      code VARCHAR(64) NOT NULL,
      name VARCHAR(255) NOT NULL,
      country_code VARCHAR(16) DEFAULT '',
      city VARCHAR(255) DEFAULT '',
      phone VARCHAR(64) DEFAULT '',
      username VARCHAR(64) NOT NULL,
      password_hash TEXT,
      status VARCHAR(32) DEFAULT 'active',
      commission_type VARCHAR(32) DEFAULT 'spread',
      commission_value DECIMAL(18,4) DEFAULT 0,
      can_receive_orders TINYINT(1) DEFAULT 1,
      notes TEXT,
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL,
      UNIQUE KEY uniq_agents_code (code),
      UNIQUE KEY uniq_agents_username (username),
      INDEX idx_agents_status (status),
      INDEX idx_agents_country (country_code)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.name || !data.username) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        const now = parseInt(data.updated_at, 10) || parseInt(data.created_at, 10) || Date.now();
        return db.run(
            `INSERT INTO agents (code,name,country_code,city,phone,username,password_hash,status,commission_type,commission_value,can_receive_orders,notes,created_at,updated_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.code || "",
                data.name || "",
                data.country_code || "",
                data.city || "",
                data.phone || "",
                data.username || "",
                data.password_hash || "",
                data.status || "active",
                data.commission_type || "spread",
                Number(data.commission_value || 0),
                data.can_receive_orders ? 1 : 0,
                data.notes || "",
                parseInt(data.created_at, 10) || now,
                now
            ]
        );
    }

    getAllWithWallets() {
        return this.dao.all(
            `SELECT a.*, COALESCE(w.balance_coins, 0) AS wallet_balance_coins, COALESCE(w.reserved_coins, 0) AS wallet_reserved_coins, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             ORDER BY a.id DESC`
        );
    }

    getById(agentId) {
        return this.dao.get("SELECT * FROM agents WHERE id = ?", [parseInt(agentId, 10) || 0]);
    }

    getByIdWithWallet(agentId) {
        return this.dao.get(
            `SELECT a.*, COALESCE(w.balance_coins, 0) AS wallet_balance_coins, COALESCE(w.reserved_coins, 0) AS wallet_reserved_coins, COALESCE(w.status, a.status) AS wallet_status
             FROM agents a
             LEFT JOIN agent_wallets w ON w.agent_id = a.id
             WHERE a.id = ?`,
            [parseInt(agentId, 10) || 0]
        );
    }

    getByUsername(username) {
        return this.dao.get("SELECT * FROM agents WHERE username = ?", [String(username || "").trim().toLowerCase()]);
    }

    updateStatus(data, executor) {
        if (!data || !data.id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            "UPDATE agents SET status = ?, can_receive_orders = ?, updated_at = ? WHERE id = ?",
            [
                data.status || "active",
                data.can_receive_orders ? 1 : 0,
                parseInt(data.updated_at, 10) || Date.now(),
                parseInt(data.id, 10) || 0
            ]
        );
    }

    updateCommission(data, executor) {
        if (!data || !data.id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            "UPDATE agents SET commission_type = ?, commission_value = ?, updated_at = ? WHERE id = ?",
            [
                data.commission_type || "spread",
                Number(data.commission_value || 0),
                parseInt(data.updated_at, 10) || Date.now(),
                parseInt(data.id, 10) || 0
            ]
        );
    }
}

module.exports = AgentsRepo;
