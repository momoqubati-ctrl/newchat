const { Worker } = require('bullmq');
const connection = require('./connection');
const fs = require('fs');
const path = require('path');

// دالة مساعدة لتنظيف المجلدات
function resetDirSync(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true, force: true });
        }
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`[Worker] Directory reset: ${dirPath}`);
    } catch (err) {
        console.error(`[Worker] Error resetting dir ${dirPath}:`, err);
    }
}

// تعريف العامل (Worker)
const worker = new Worker('mainQueue', async job => {
    console.log(`[Worker] Processing job: ${job.name}`);

    if (job.name === 'cleanup-sendfile') {
        const targetDir = path.join(__dirname, '../uploads/sendfile');
        resetDirSync(targetDir);
    }
    
    // يمكن إضافة مهام أخرى هنا مستقبلاً
}, { connection });

worker.on('completed', job => {
    console.log(`[Worker] Job ${job.id} has completed!`);
});

worker.on('failed', (job, err) => {
    console.log(`[Worker] Job ${job.id} has failed with ${err.message}`);
});

console.log('[BullMQ] Worker started and listening for jobs...');

module.exports = worker;
