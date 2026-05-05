const bcrypt = require('bcryptjs');
const passwordHash = require('password-hash');

function generateSync(password) {
    if (!password) return "";
    return bcrypt.hashSync(password, 10);
}

async function verifyAsync(password, hash) {
    if (!password || !hash) return false;
    
    // Fallback for old sha1 hashes created by password-hash
    if (hash.startsWith('sha1$') || hash.startsWith('sha256$')) {
        return passwordHash.verify(password, hash);
    }
    
    // New bcrypt hashes
    return await bcrypt.compare(password, hash);
}

module.exports = {
    generateSync,
    verifyAsync
};
