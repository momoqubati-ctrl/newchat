const { Queue } = require('bullmq');
const connection = require('./connection');

// تعريف الطابور الأساسي للمهام الخلفية
const mainQueue = new Queue('mainQueue', { connection });

/**
 * دالة لإضافة المهام المتكررة (المؤقتات)
 */
async function setupRepeatableJobs() {
    // مهمة تنظيف مجلد uploads/sendfile كل 10 ساعات
    await mainQueue.add('cleanup-sendfile', {}, {
        repeat: {
            pattern: '0 */10 * * *' // كل 10 ساعات
        }
    });

    // مهمة الصيانة العامة (ملفات مؤقتة) كل ساعة
    await mainQueue.add('system-maintenance', {}, {
        repeat: {
            every: 60 * 60 * 1000 // كل ساعة
        }
    });

    // مهمة تنظيف الذاكرة في السيرفر كل دقيقة
    await mainQueue.add('server-memory-maintenance', {}, {
        repeat: {
            every: 60 * 1000 // كل دقيقة
        }
    });

    // مهمة فحص طلبات الشحن المنتهية كل دقيقة
    await mainQueue.add('sweep-topup-orders', {}, {
        repeat: {
            every: 60 * 1000 // كل دقيقة
        }
    });

    // مهمة النسخ الاحتياطي لقاعدة البيانات كل 5 ساعات
    await mainQueue.add('database-backup', {}, {
        repeat: {
            every: 5 * 60 * 60 * 1000 // كل 5 ساعات
        }
    });

    console.log('[BullMQ] Repeatable jobs scheduled successfully.');
}

module.exports = {
    mainQueue,
    setupRepeatableJobs
};
