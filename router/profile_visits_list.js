class ProfileVisitsRepo {
    constructor(dao) {
        this.dao = dao;
    }

    createTable() {
        const sql = `
        CREATE TABLE IF NOT EXISTS profile_visits (
            id INTEGER PRIMARY KEY AUTO_INCREMENT,
            owner_id VARCHAR(255),
            visitor_id VARCHAR(255),
            visitor_name VARCHAR(255),
            visitor_pic VARCHAR(255),
            seen INTEGER DEFAULT 0,
            time BIGINT
        )`;
        return this.dao.run(sql);
    }

    create(data) {
        return this.dao.run(
            "INSERT INTO profile_visits (owner_id, visitor_id, visitor_name, visitor_pic, seen, time) VALUES (?, ?, ?, ?, 0, ?)",
            [data.owner_id, data.visitor_id, data.visitor_name, data.visitor_pic, Date.now()]
        );
    }

    getVisitors(owner_id) {
        return this.dao.all(
            "SELECT id, owner_id, visitor_id, visitor_name, visitor_pic, seen, time as visit_time FROM profile_visits WHERE owner_id = ? ORDER BY time DESC LIMIT 50",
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
        // Delete visits older than today
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        return this.dao.run(
            "DELETE FROM profile_visits WHERE time < ?",
            [startOfToday.getTime()]
        );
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
