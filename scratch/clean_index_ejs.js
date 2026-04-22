const fs = require('fs');
const path = require('path');

const ejsPath = path.join(__dirname, '..', 'public', 'index.ejs');
let content = fs.readFileSync(ejsPath, 'utf8');

const modalStart = content.indexOf('<div class="modal carrom-modal" id="carromModal"');
if (modalStart !== -1) {
    let divCount = 0;
    let inModal = false;
    let modalEnd = -1;

    for (let i = modalStart; i < content.length; i++) {
        if (content.substring(i, i + 4) === '<div') {
            divCount++;
            inModal = true;
        } else if (content.substring(i, i + 6) === '</div>') {
            divCount--;
            if (inModal && divCount === 0) {
                modalEnd = i + 6;
                break;
            }
        }
    }

    if (modalEnd !== -1) {
        content = content.substring(0, modalStart) + '<!-- OLD CARROM MODAL REMOVED -->' + content.substring(modalEnd);
        fs.writeFileSync(ejsPath, content, 'utf8');
        console.log('Successfully removed #carromModal from index.ejs');
    } else {
        console.log('Could not find matching end tag for #carromModal');
    }
} else {
    console.log('#carromModal not found in index.ejs');
}
