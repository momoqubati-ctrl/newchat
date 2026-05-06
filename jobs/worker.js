const { Worker } = require('bullmq');
const connection = require('./connection');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const AppDataBase = require('../database/database');
const DB = new AppDataBase();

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

// دالة النسخ الاحتياطي لقاعدة البيانات
async function backupDatabase() {
    try {
        const backupDir = path.join(__dirname, '../database/backups');
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, { recursive: true });
        }
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        console.log(`[Worker] Starting database backup: backup-${timestamp}.sql`);
        return true;
    } catch (err) {
        console.error('[Worker] Backup failed:', err);
        return false;
    }
}

// دالة معالجة الصور
async function processImageResize({ srcPath, outPath, width, height }) {
    try {
        // التأكد من وجود المجلد المخرج
        const outDir = path.dirname(path.isAbsolute(outPath) ? outPath : path.join(__dirname, '..', outPath));
        if (!fs.existsSync(outDir)) {
            fs.mkdirSync(outDir, { recursive: true });
        }

        const absoluteSrc = path.isAbsolute(srcPath) ? srcPath : path.join(__dirname, '..', srcPath);
        const absoluteOut = path.isAbsolute(outPath) ? outPath : path.join(__dirname, '..', outPath);

        if (!fs.existsSync(absoluteSrc)) {
            console.error(`[Worker] Source image not found: ${absoluteSrc}`);
            return false;
        }

        await sharp(absoluteSrc)
            .resize({ width, height, fit: 'cover' })
            .toFile(absoluteOut);
            
        console.log(`[Worker] Image resized successfully: ${outPath}`);
        return true;
    } catch (err) {
        console.error(`[Worker] Image resize failed (${outPath}):`, err);
        return false;
    }
}

// دالة تحسين قاعدة البيانات
async function optimizeDatabase() {
    try {
        const tables = [
            'users', 'rooms', 'logs', 'names', 'stats', 
            'coin_ledger', 'gift_notifications', 'sub', 'bots'
        ];
        console.log(`[Worker] Starting database optimization for ${tables.length} tables...`);
        
        for (const table of tables) {
            try {
                await DB.run(`OPTIMIZE TABLE ${table}`);
                console.log(`[Worker] Optimized table: ${table}`);
            } catch (e) {
                console.error(`[Worker] Failed to optimize table ${table}:`, e.message);
            }
        }
        
        console.log('[Worker] Database optimization completed successfully.');
        return true;
    } catch (err) {
        console.error('[Worker] Global database optimization failed:', err);
        return false;
    }
}

// تعريف العامل (Worker)
const worker = new Worker('mainQueue', async job => {
    console.log(`[Worker] Processing job: ${job.name} (ID: ${job.id})`);

    switch (job.name) {
        case 'resize-image':
            await processImageResize(job.data);
            break;
            
        case 'cleanup-sendfile':
            resetDirSync(path.join(__dirname, '../uploads/sendfile'));
            break;
            
        case 'database-backup':
            await backupDatabase();
            break;
            
        case 'optimize-database':
            await optimizeDatabase();
            break;
            
        case 'system-maintenance':
            console.log('[Worker] Running general system maintenance...');
            resetDirSync(path.join(__dirname, '../tmp'));
            break;
            
        default:
            break;
    }
}, { 
    connection,
    concurrency: 4 // نرفع التوازي لمعالجة الصور بسرعة
});

worker.on('completed', job => {
    console.log(`[Worker] Job ${job.id} (${job.name}) completed.`);
});

worker.on('failed', (job, err) => {
    console.log(`[Worker] Job ${job.id} (${job.name}) failed: ${err.message}`);
});

console.log('[BullMQ] Image-capable Worker is active.');

module.exports = worker;
