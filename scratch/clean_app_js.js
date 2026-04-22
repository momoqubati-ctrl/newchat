const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, '..', 'public', 'js', 'app.js');
const content = fs.readFileSync(appJsPath, 'utf8');
const lines = content.split(/\r?\n/);

let newLines = [];
let skip = false;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check for start of first carrom block
    if (line.includes('var CARROM_BOARD_SIZE = 620;')) {
        skip = true;
    }

    // Check for end of first carrom block
    if (skip && line.includes('function brbAssetPath(path) {')) {
        skip = false;
        newLines.push('// --- OLD CARROM LOGIC REMOVED ---');
    }

    // Check for start of second carrom block
    if (!skip && line.includes('function updateCarromTurnTimer() {')) {
        skip = true;
    }

    if (!skip) {
        newLines.push(line);
    }
}

// Append new simple carrom modal logic
newLines.push(`
// --- NEW CARROM OVERLAY INTEGRATION ---
window.openCarromModal = function () {
    if (!myid) {
        alert("يجب تسجيل الدخول أولاً");
        return;
    }
    
    var overlay = $("#actualCarromProjectOverlay");
    if (!overlay.length) {
        // Create the overlay if it doesn't exist
        var overlayHtml = 
            '<div id="actualCarromProjectOverlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:flex; flex-direction:column;">' +
                '<div style="background:#222; color:#fff; padding:10px; display:flex; justify-content:space-between; align-items:center;">' +
                    '<span style="font-size:18px; font-weight:bold;">لعبة الكيرم</span>' +
                    '<button type="button" class="btn btn-danger btn-sm" onclick="closeCarromModal()">إغلاق</button>' +
                '</div>' +
                '<div style="flex-grow:1; position:relative;">' +
                    '<iframe src="/carrom-game/carrom.html" style="width:100%; height:100%; border:none;" allowfullscreen></iframe>' +
                '</div>' +
            '</div>';
        overlay = $(overlayHtml).appendTo("body");
    }
    
    // Close other modals
    $(".modal").removeClass("in").hide().attr("aria-hidden", "true");
    $(".modal-backdrop").remove();
    
    overlay.show();
    $("body").addClass("carrom-overlay-open");
};

window.closeCarromModal = function () {
    $("#actualCarromProjectOverlay").hide();
    $("body").removeClass("carrom-overlay-open");
};
`);

fs.writeFileSync(appJsPath, newLines.join('\n'), 'utf8');
console.log('Successfully cleaned app.js and injected new carrom modal code.');
