class ProfileVisitsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    ensureColumnExists(columnName, columnDefinition) {
        const checkSql = "SELECT COUNT(*) AS c FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'profile_visits' AND COLUMN_NAME = ?";
        return this.dao.get(checkSql, [columnName]).then((row) => {
            const exists = row && Number(row.c) > 0;
            if (exists) {
                return true;
            }
            return this.dao.run("ALTER TABLE profile_visits ADD COLUMN " + columnName + " " + columnDefinition).catch((err) => {
                if (err && (err.code === "ER_DUP_FIELDNAME" || Number(err.errno) === 1060)) {
                    return true;
                }
                throw err;
            });
        });
    }

    createTable() {
        const sql = `
        CREATE TABLE IF NOT EXISTS profile_visits (
            id INTEGER PRIMARY KEY AUTO_INCREMENT,
            owner_id VARCHAR(255),
            visitor_id VARCHAR(255),
            visitor_name VARCHAR(255),
            visitor_pic VARCHAR(255),
            visitor_type VARCHAR(20) DEFAULT 'عضو',
            seen INTEGER DEFAULT 0,
            time BIGINT
        )`;
        return this.dao.run(sql).then(() => {
            return this.ensureColumnExists("visitor_type", "VARCHAR(20) DEFAULT 'عضو'");
        });
    }

    create(data) {
        return this.dao.run(
            "INSERT INTO profile_visits (owner_id, visitor_id, visitor_name, visitor_pic, visitor_type, seen, time) VALUES (?, ?, ?, ?, ?, 0, ?)",
            [data.owner_id, data.visitor_id, data.visitor_name, data.visitor_pic, data.visitor_type || "عضو", Date.now()]
        );
    }

    getVisitors(owner_id) {
        return this.dao.all(
            `SELECT pv.id, pv.owner_id, pv.visitor_id, pv.visitor_name, pv.visitor_pic, COALESCE(NULLIF(pv.visitor_type, ''), 'عضو') as visitor_type, pv.seen, pv.time as visit_time, vc.visit_count
             FROM (
                SELECT visitor_id, COUNT(*) as visit_count, MAX(id) as latest_id
                FROM profile_visits
                WHERE owner_id = ?
                GROUP BY visitor_id
             ) vc
             JOIN profile_visits pv ON pv.id = vc.latest_id
             ORDER BY pv.time DESC
             LIMIT 50`,
            [owner_id]
        );
    }

    getVisitCount(owner_id) {
        return this.dao.get(
            "SELECT COUNT(*) as count FROM profile_visits WHERE owner_id = ?",
            [owner_id]
        );
    }

    getUnseenCount(owner_id) {
        return this.dao.get(
            "SELECT COUNT(*) as count FROM profile_visits WHERE owner_id = ? AND seen = 0",
            [owner_id]
        );
    }

    markAsSeen(owner_id) {
        return this.dao.run(
            "UPDATE profile_visits SET seen = 1 WHERE owner_id = ?",
            [owner_id]
        );
    }

    deleteOldVisits(owner_id) {
        // Keep only last 50 visits to save space
        return this.dao.run(
            "DELETE FROM profile_visits WHERE owner_id = ? AND id NOT IN (SELECT id FROM (SELECT id FROM profile_visits WHERE owner_id = ? ORDER BY time DESC LIMIT 50) as t)",
            [owner_id, owner_id]
        );
    }

    clearDailyVisits() {
        // Keep profile visit history because totals and repeat counts are read from this table.
        return Promise.resolve();
    }
    
    checkIfVisitedToday(owner_id, visitor_id) {
        // Prevent spamming visits. Only count once every 6 hours.
        const sixHoursAgo = Date.now() - (6 * 60 * 60 * 1000);
        return this.dao.get(
            "SELECT id FROM profile_visits WHERE owner_id = ? AND visitor_id = ? AND time > ?",
            [owner_id, visitor_id, sixHoursAgo]
        );
    }
}

module.exports = ProfileVisitsRepo;
