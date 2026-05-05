const redis = require('redis');

const REDIS_URL = String(process.env.REDIS_URL || "").trim();
const USE_REDIS = !!REDIS_URL;

class CacheService {
    constructor() {
        this.memoryCache = new Map();
        if (USE_REDIS) {
            this.redisClient = redis.createClient({ url: REDIS_URL });
            this.redisClient.on('error', (err) => console.error('[Cache] Redis Error:', err));
            this.redisClient.connect().then(() => {
                console.log('[Cache] Connected to Redis successfully!');
            }).catch((err) => {
                console.error('[Cache] Redis Connection Failed:', err);
            });
        } else {
            console.log('[Cache] REDIS_URL is empty, using built-in Memory Cache instead. (Fast & Local)');
        }
    }

    async get(key) {
        // Try Redis first if enabled and ready
        if (USE_REDIS && this.redisClient && this.redisClient.isReady) {
            try {
                const val = await this.redisClient.get(key);
                return val ? JSON.parse(val) : null;
            } catch (err) {
                console.error("[Cache] Redis Get Error:", err);
            }
        }
        // Fallback to internal Memory Cache
        const item = this.memoryCache.get(key);
        if (item) {
            if (Date.now() > item.expireAt) {
                this.memoryCache.delete(key);
                return null;
            }
            return item.value;
        }
        return null;
    }

    async set(key, value, ttlSeconds = 60) {
        if (!value) return; // don't cache empty values

        // Try Redis first
        if (USE_REDIS && this.redisClient && this.redisClient.isReady) {
            try {
                await this.redisClient.setEx(key, ttlSeconds, JSON.stringify(value));
                return;
            } catch (err) {
                console.error("[Cache] Redis Set Error:", err);
            }
        }
        // Fallback to internal Memory Cache
        this.memoryCache.set(key, {
            value: value,
            expireAt: Date.now() + (ttlSeconds * 1000)
        });
    }

    async del(key) {
        if (USE_REDIS && this.redisClient && this.redisClient.isReady) {
            try {
                await this.redisClient.del(key);
            } catch (err) {
                console.error("[Cache] Redis Del Error:", err);
            }
        }
        this.memoryCache.delete(key);
    }
}

module.exports = new CacheService();
