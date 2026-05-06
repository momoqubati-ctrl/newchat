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

// دالة النسخ الاحتياطي لقاعدة البيانات (مثال مبسط)
async function backupDatabase() {
    try {
        const backupDir = path.join(__dirname, '../database/backups');
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, { recursive: true });
        }
        
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `backup-${timestamp}.sql`;
        console.log(`[Worker] Starting database backup: ${filename}`);
        
        // هنا يمكن استدعاء دالة النسخ الاحتياطي الفعلية إذا لزم الأمر
        return true;
    } catch (err) {
        console.error('[Worker] Backup failed:', err);
        return false;
    }
}

// تعريف العامل (Worker)
const worker = new Worker('mainQueue', async job => {
    console.log(`[Worker] Processing job: ${job.name} (ID: ${job.id})`);

    switch (job.name) {
        case 'cleanup-sendfile':
            resetDirSync(path.join(__dirname, '../uploads/sendfile'));
            break;
            
        case 'database-backup':
            await backupDatabase();
            break;
            
        case 'system-maintenance':
            console.log('[Worker] Running general system maintenance...');
            resetDirSync(path.join(__dirname, '../tmp'));
            break;
            
        default:
            // المهام الأخرى مثل server-memory-maintenance و sweep-topup-orders 
            // تتم معالجتها داخل server.js
            break;
    }
}, { 
    connection,
    concurrency: 2 
});

worker.on('completed', job => {
    console.log(`[Worker] Job ${job.id} (${job.name}) has completed!`);
});

worker.on('failed', (job, err) => {
    console.log(`[Worker] Job ${job.id} (${job.name}) failed with: ${err.message}`);
});

console.log('[BullMQ] Worker is active and waiting for tasks...');

module.exports = worker;
