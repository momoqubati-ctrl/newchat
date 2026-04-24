const fs = require('fs');
const path = 'c:/xampp/htdocs/chetos216-08-2024/public/index.ejs';

try {
    const content = fs.readFileSync(path, 'utf8');
    const lines = content.split('\n');
    for (let i = 5950; i < 6000; i++) {
        if (lines[i]) {
            console.log(`${i + 1}: ${lines[i]}`);
        }
    }
} catch (err) {
    console.error(err);
}
