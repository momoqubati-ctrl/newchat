class FollowersRepo {
    constructor(dao) {
        this.dao = dao;
    }

    follow(followerId, followingId) {
        const sql = `INSERT IGNORE INTO followers (follower_id, following_id, created_at) VALUES (?, ?, ?)`;
        return this.dao.run(sql, [followerId, followingId, Date.now()]);
    }

    unfollow(followerId, followingId) {
        const sql = `DELETE FROM followers WHERE follower_id = ? AND following_id = ?`;
        return this.dao.run(sql, [followerId, followingId]);
    }

    isFollowing(followerId, followingId) {
        const sql = `SELECT COUNT(*) as c FROM followers WHERE follower_id = ? AND following_id = ?`;
        return this.dao.get(sql, [followerId, followingId]).then(row => !!(row && row.c > 0));
    }

    getFollowersCount(userId) {
        const sql = `SELECT COUNT(*) as c FROM followers WHERE following_id = ?`;
        return this.dao.get(sql, [userId]).then(row => (row && row.c) || 0);
    }

    getFollowingCount(userId) {
        const sql = `SELECT COUNT(*) as c FROM followers WHERE follower_id = ?`;
        return this.dao.get(sql, [userId]).then(row => (row && row.c) || 0);
    }

    getFollowStats(userId) {
        return Promise.all([
            this.getFollowersCount(userId),
            this.getFollowingCount(userId)
        ]).then(([followers, following]) => ({
            followers,
            following
        }));
    }
}

module.exports = FollowersRepo;
