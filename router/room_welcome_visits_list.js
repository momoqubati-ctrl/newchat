class RoomWelcomeVisits {
    constructor(dao) {
        this.dao = dao;
        this._createTablePromise = null;
    }

    createTable() {
        if (this._createTablePromise) {
            return this._createTablePromise;
        }
        const sql = `
    CREATE TABLE IF NOT EXISTS room_welcome_visits (
      id INTEGER PRIMARY KEY AUTO_INCREMENT,
      room_id VARCHAR(255) NOT NULL,
      identity_key VARCHAR(255) NOT NULL,
      is_guest BOOLEAN DEFAULT false,
      first_seen BIGINT DEFAULT 0,
      last_seen BIGINT DEFAULT 0,
      visits INT DEFAULT 1,
      UNIQUE KEY uniq_room_identity (room_id, identity_key)
    )`;
        this._createTablePromise = this.dao.run(sql).catch((err) => {
            this._createTablePromise = null;
            throw err;
        });
        return this._createTablePromise;
    }

    touchVisit(roomId, identityKey, isGuest) {
        if (!roomId || !identityKey) {
            return Promise.resolve({ isFirstVisit: false, visits: 0 });
        }
        const now = Date.now();
        return this.createTable().then(() => {
            return this.dao.transaction(async (tx) => {
                const row = await tx.get(
                    "SELECT id, visits, first_seen FROM room_welcome_visits WHERE room_id = ? AND identity_key = ? FOR UPDATE",
                    [roomId, identityKey]
                );
                if (!row) {
                    await tx.run(
                        "INSERT INTO room_welcome_visits (room_id, identity_key, is_guest, first_seen, last_seen, visits) VALUES (?,?,?,?,?,?)",
                        [roomId, identityKey, Number(isGuest ? 1 : 0), now, now, 1]
                    );
                    return { isFirstVisit: true, visits: 1, firstSeen: now };
                }
                const nextVisits = Math.max(1, parseInt(row.visits, 10) || 0) + 1;
                await tx.run(
                    "UPDATE room_welcome_visits SET last_seen = ?, visits = ?, is_guest = ? WHERE id = ?",
                    [now, nextVisits, Number(isGuest ? 1 : 0), row.id]
                );
                return {
                    isFirstVisit: false,
                    visits: nextVisits,
                    firstSeen: Number(row.first_seen || 0)
                };
            });
        });
    }
}

module.exports = RoomWelcomeVisits;
