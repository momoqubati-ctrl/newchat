const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, '..', 'server.js');
const injectFile = path.join(__dirname, 'carrom_inject.js');

let serverContent = fs.readFileSync(serverFile, 'utf8');
const injectContent = fs.readFileSync(injectFile, 'utf8');

const targetStr = 'http.listen(PORT, function () {';

if (serverContent.includes('// --- CARROM MULTIPLAYER INTEGRATION ---')) {
    console.log("Already injected!");
    process.exit(0);
}

if (!serverContent.includes(targetStr)) {
    console.log("Target string not found!");
    process.exit(1);
}

serverContent = serverContent.replace(targetStr, injectContent + '\n' + targetStr);

fs.writeFileSync(serverFile, serverContent, 'utf8');
console.log("Successfully injected!");
