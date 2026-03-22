class CoinPackagesRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
    CREATE TABLE IF NOT EXISTS coin_packages (
      id BIGINT PRIMARY KEY AUTO_INCREMENT,
      title VARCHAR(255) NOT NULL,
      coins_amount BIGINT NOT NULL,
      price_local DECIMAL(18,4) DEFAULT 0,
      currency VARCHAR(16) DEFAULT '',
      country_code VARCHAR(16) DEFAULT '',
      city VARCHAR(255) DEFAULT '',
      is_active TINYINT(1) DEFAULT 1,
      sort_order INT DEFAULT 0,
      notes TEXT,
      created_at BIGINT NOT NULL,
      updated_at BIGINT NOT NULL,
      INDEX idx_coin_packages_active (is_active),
      INDEX idx_coin_packages_country (country_code),
      INDEX idx_coin_packages_sort (sort_order)
    )`;
        return this.dao.run(sql);
    }

    create(data, executor) {
        if (!data || !data.title) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        const now = parseInt(data.updated_at, 10) || parseInt(data.created_at, 10) || Date.now();
        return db.run(
            `INSERT INTO coin_packages (title,coins_amount,price_local,currency,country_code,city,is_active,sort_order,notes,created_at,updated_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
            [
                data.title || "",
                parseInt(data.coins_amount, 10) || 0,
                Number(data.price_local || 0),
                data.currency || "",
                data.country_code || "",
                data.city || "",
                data.is_active ? 1 : 0,
                parseInt(data.sort_order, 10) || 0,
                data.notes || "",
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
            `UPDATE coin_packages
             SET title = ?, coins_amount = ?, price_local = ?, currency = ?, country_code = ?, city = ?, is_active = ?, sort_order = ?, notes = ?, updated_at = ?
             WHERE id = ?`,
            [
                data.title || "",
                parseInt(data.coins_amount, 10) || 0,
                Number(data.price_local || 0),
                data.currency || "",
                data.country_code || "",
                data.city || "",
                data.is_active ? 1 : 0,
                parseInt(data.sort_order, 10) || 0,
                data.notes || "",
                parseInt(data.updated_at, 10) || Date.now(),
                parseInt(data.id, 10) || 0
            ]
        );
    }

    getById(id, executor) {
        const db = executor || this.dao;
        return db.get("SELECT * FROM coin_packages WHERE id = ?", [parseInt(id, 10) || 0]);
    }

    getAll() {
        return this.dao.all("SELECT * FROM coin_packages ORDER BY is_active DESC, sort_order ASC, id DESC");
    }

    getAllActive() {
        return this.dao.all("SELECT * FROM coin_packages WHERE is_active = 1 ORDER BY sort_order ASC, id DESC");
    }

    updateStatus(data, executor) {
        if (!data || !data.id) {
            return Promise.resolve({ id: 0, affectedRows: 0 });
        }
        const db = executor || this.dao;
        return db.run(
            "UPDATE coin_packages SET is_active = ?, updated_at = ? WHERE id = ?",
            [
                data.is_active ? 1 : 0,
                parseInt(data.updated_at, 10) || Date.now(),
                parseInt(data.id, 10) || 0
            ]
        );
    }
}

module.exports = CoinPackagesRepo;
