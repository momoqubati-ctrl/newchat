const { ConnectionOptions } = require('bullmq');

const REDIS_URL = String(process.env.REDIS_URL || "redis://127.0.0.1:6379").trim();

const connection = {
    url: REDIS_URL,
    // خيارات إضافية لتحسين الاستقرار
    maxRetriesPerRequest: null,
    enableReadyCheck: false
};

module.exports = connection;
