class TopupOrderEventsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS topup_order_events (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      order_id BIGINT NOT NULL,
      order_no VARCHAR(64) DEFAULT '',
      event_type VARCHAR(64) NOT NULL,
      old_status VARCHAR(32) DEFAULT '',
      new_status VARCHAR(32) DEFAULT '',
      actor_type VARCHAR(64) DEFAULT '',
      actor_id VARCHAR(255) DEFAULT '',
      note TEXT,
      created_at BIGINT NOT NULL,
      INDEX idx_topup_order_events_order (order_id),
      INDEX idx_topup_order_events_created (created_at)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.order_id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            `INSERT INTO topup_order_events (order_id,order_no,event_type,old_status,new_status,actor_type,actor_id,note,created_at)
             VALUES (?,?,?,?,?,?,?,?,?)`,
            [
                parseInt(data.order_id, 10) || 0,
                data.order_no || "",
                data.event_type || "",
                data.old_status || "",
                data.new_status || "",
                data.actor_type || "",
                data.actor_id || "",
                data.note || "",
                parseInt(data.created_at, 10) || Date.now()
            ]
        );
    }

    getByOrderId(orderId, limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 50));
        return this.dao.all(
            `SELECT * FROM topup_order_events WHERE order_id = ? ORDER BY id DESC LIMIT ${lim}`,
            [parseInt(orderId, 10) || 0]
        );
    }

    getRecentForAdmin(limit) {
        const lim = Math.min(200, Math.max(1, parseInt(limit, 10) || 20));
        return this.dao.all(
            `SELECT e.*,
                    o.user_uid,
                    o.user_idreg,
                    o.user_topic,
                    o.user_username,
                    o.agent_id,
                    o.agent_name,
                    o.package_id,
                    o.package_title,
                    o.package_coins,
                    o.currency,
                    o.status AS order_status,
                    o.requested_at,
                    o.processed_at
             FROM topup_order_events e
             LEFT JOIN topup_orders o ON o.id = e.order_id
             ORDER BY e.id DESC
             LIMIT ${lim}`
        );
    }
}

module.exports = TopupOrderEventsRepo;
