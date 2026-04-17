class TopupOrdersRepo {
    constructor(dao) {
        this.dao = dao;
        this._createTablePromise = null;
    }

    ensureColumnExists(columnName, columnDefinition) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'topup_orders' AND COLUMN_NAME = ?";
        return this.dao.get(checkSql, [columnName]).then((row) => {
            const exists = row && Number(row.c) > 0;
            if (exists) {
                return true;
            }
            return this.dao.run("ALTER TABLE topup_orders ADD COLUMN " + columnName + " " + columnDefinition).catch((err) => {
                if (err && (err.code === "ER_DUP_FIELDNAME" || Number(err.errno) === 1060)) {
                    return true;
                }
                throw err;
            });
        });
    }

    createTable() {
        if (this._createTablePromise) {
            return this._createTablePromise;
        }
        const sql = `
    CREATE TABLE IF NOT EXISTS topup_orders (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      order_no VARCHAR(64) NOT NULL,
      user_uid VARCHAR(255) DEFAULT '',
      user_idreg INT DEFAULT 0,
      user_topic VARCHAR(255) DEFAULT '',
      user_username VARCHAR(64) DEFAULT '',
      agent_id BIGINT NOT NULL,
      agent_code VARCHAR(64) DEFAULT '',
      agent_name VARCHAR(255) DEFAULT '',
      agent_phone VARCHAR(64) DEFAULT '',
      agent_country_code VARCHAR(16) DEFAULT '',
      agent_city VARCHAR(255) DEFAULT '',
      package_id BIGINT NOT NULL,
      package_title VARCHAR(255) DEFAULT '',
      package_coins BIGINT NOT NULL,
      package_price_local DECIMAL(18,4) DEFAULT 0,
      customer_price_local DECIMAL(18,4) DEFAULT 0,
      agent_profit_local DECIMAL(18,4) DEFAULT 0,
      agent_commission_coins BIGINT DEFAULT 0,
      agent_commission_type VARCHAR(32) DEFAULT 'spread',
      agent_commission_value DECIMAL(18,4) DEFAULT 0,
      currency VARCHAR(16) DEFAULT '',
      package_country_code VARCHAR(16) DEFAULT '',
      package_city VARCHAR(255) DEFAULT '',
      payment_method_id BIGINT DEFAULT 0,
      payment_method_name VARCHAR(255) DEFAULT '',
      payment_method_account_name VARCHAR(255) DEFAULT '',
      payment_method_identifier VARCHAR(255) DEFAULT '',
      receipt_path VARCHAR(255) DEFAULT '',
      receipt_uploaded_at BIGINT DEFAULT 0,
      payment_reference VARCHAR(255) DEFAULT '',
      payment_note TEXT,
      status VARCHAR(32) DEFAULT 'pending',
      processed_by VARCHAR(255) DEFAULT '',
      processed_note TEXT,
      reject_reason TEXT,
      requested_at BIGINT NOT NULL,
      processed_at BIGINT DEFAULT 0,
      source_ip VARCHAR(255) DEFAULT '',
      UNIQUE KEY uniq_topup_orders_order_no (order_no),
      INDEX idx_topup_orders_status (status),
      INDEX idx_topup_orders_user_uid (user_uid),
      INDEX idx_topup_orders_agent_id (agent_id),
      INDEX idx_topup_orders_requested_at (requested_at)
    )`;
        this._createTablePromise = this.dao.run(sql).then(() => {
            return Promise.all([
                this.ensureColumnExists("customer_price_local", "DECIMAL(18,4) DEFAULT 0"),
                this.ensureColumnExists("agent_profit_local", "DECIMAL(18,4) DEFAULT 0"),
                this.ensureColumnExists("agent_commission_coins", "BIGINT DEFAULT 0"),
                this.ensureColumnExists("agent_commission_type", "VARCHAR(32) DEFAULT 'spread'"),
                this.ensureColumnExists("agent_commission_value", "DECIMAL(18,4) DEFAULT 0"),
                this.ensureColumnExists("payment_method_id", "BIGINT DEFAULT 0"),
                this.ensureColumnExists("payment_method_name", "VARCHAR(255) DEFAULT ''"),
                this.ensureColumnExists("payment_method_account_name", "VARCHAR(255) DEFAULT ''"),
                this.ensureColumnExists("payment_method_identifier", "VARCHAR(255) DEFAULT ''"),
                this.ensureColumnExists("receipt_path", "VARCHAR(255) DEFAULT ''"),
                this.ensureColumnExists("receipt_uploaded_at", "BIGINT DEFAULT 0")
            ]).then(() => {
                return Promise.all([
                    this.dao.run("UPDATE topup_orders SET customer_price_local = package_price_local WHERE (customer_price_local IS NULL OR customer_price_local = 0) AND package_price_local > 0 AND (agent_profit_local IS NULL OR agent_profit_local = 0) AND (agent_commission_value IS NULL OR agent_commission_value = 0)"),
                    this.dao.run("UPDATE topup_orders SET agent_profit_local = 0 WHERE agent_profit_local IS NULL"),
                    this.dao.run("UPDATE topup_orders SET agent_commission_coins = 0 WHERE agent_commission_coins IS NULL"),
                    this.dao.run("UPDATE topup_orders SET agent_commission_type = 'spread' WHERE agent_commission_type IS NULL OR agent_commission_type = ''"),
                    this.dao.run("UPDATE topup_orders SET agent_commission_value = 0 WHERE agent_commission_value IS NULL"),
                    this.dao.run("UPDATE topup_orders SET payment_method_id = 0 WHERE payment_method_id IS NULL"),
                    this.dao.run("UPDATE topup_orders SET payment_method_name = '' WHERE payment_method_name IS NULL"),
                    this.dao.run("UPDATE topup_orders SET payment_method_account_name = '' WHERE payment_method_account_name IS NULL"),
                    this.dao.run("UPDATE topup_orders SET payment_method_identifier = '' WHERE payment_method_identifier IS NULL"),
                    this.dao.run("UPDATE topup_orders SET receipt_path = '' WHERE receipt_path IS NULL"),
                    this.dao.run("UPDATE topup_orders SET receipt_uploaded_at = 0 WHERE receipt_uploaded_at IS NULL")
                ]);
            });
        }).catch((err) => {
            this._createTablePromise = null;
            throw err;
        });
        return this._createTablePromise;
    }

    create(data, executor) {
        if (!data || !data.order_no) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO topup_orders (order_no,user_uid,user_idreg,user_topic,user_username,agent_id,agent_code,agent_name,agent_phone,agent_country_code,agent_city,package_id,package_title,package_coins,package_price_local,customer_price_local,agent_profit_local,agent_commission_coins,agent_commission_type,agent_commission_value,currency,package_country_code,package_city,payment_method_id,payment_method_name,payment_method_account_name,payment_method_identifier,receipt_path,receipt_uploaded_at,payment_reference,payment_note,status,processed_by,processed_note,reject_reason,requested_at,processed_at,source_ip)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.order_no || "",
                data.user_uid || "",
                parseInt(data.user_idreg, 10) || 0,
                data.user_topic || "",
                data.user_username || "",
                parseInt(data.agent_id, 10) || 0,
                data.agent_code || "",
                data.agent_name || "",
                data.agent_phone || "",
                data.agent_country_code || "",
                data.agent_city || "",
                parseInt(data.package_id, 10) || 0,
                data.package_title || "",
                parseInt(data.package_coins, 10) || 0,
                Number(data.package_price_local || 0),
                Number(data.customer_price_local || 0),
                Number(data.agent_profit_local || 0),
                parseInt(data.agent_commission_coins, 10) || 0,
                data.agent_commission_type || "spread",
                Number(data.agent_commission_value || 0),
                data.currency || "",
                data.package_country_code || "",
                data.package_city || "",
                parseInt(data.payment_method_id, 10) || 0,
                data.payment_method_name || "",
                data.payment_method_account_name || "",
                data.payment_method_identifier || "",
                data.receipt_path || "",
                parseInt(data.receipt_uploaded_at, 10) || 0,
                data.payment_reference || "",
                data.payment_note || "",
                data.status || "pending",
                data.processed_by || "",
                data.processed_note || "",
                data.reject_reason || "",
                parseInt(data.requested_at, 10) || Date.now(),
                parseInt(data.processed_at, 10) || 0,
                data.source_ip || ""
            ]
        );
    }

    getById(id, executor) {
        const db = executor || this.dao;
        return db.get("SELECT * FROM topup_orders WHERE id = ?", [parseInt(id, 10) || 0]);
    }

    getRecentForDashboard(limit, status) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        const safeStatus = String(status || "").trim().toLowerCase();
        if (safeStatus) {
            return this.dao.all(
                `SELECT * FROM topup_orders WHERE status = ? ORDER BY id DESC LIMIT ${lim}`,
                [safeStatus]
            );
        }
        return this.dao.all(`SELECT * FROM topup_orders ORDER BY id DESC LIMIT ${lim}`);
    }

    getRecentByUserUid(userUid, limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        return this.dao.all(
            `SELECT * FROM topup_orders WHERE user_uid = ? ORDER BY id DESC LIMIT ${lim}`,
            [String(userUid || "")]
        );
    }

    getRecentByAgentId(agentId, limit, status) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        const aid = parseInt(agentId, 10) || 0;
        const safeStatus = String(status || "").trim().toLowerCase();
        if (safeStatus) {
            return this.dao.all(
                `SELECT * FROM topup_orders WHERE agent_id = ? AND status = ? ORDER BY id DESC LIMIT ${lim}`,
                [aid, safeStatus]
            );
        }
        return this.dao.all(
            `SELECT * FROM topup_orders WHERE agent_id = ? ORDER BY id DESC LIMIT ${lim}`,
            [aid]
        );
    }
}

module.exports = TopupOrdersRepo;
