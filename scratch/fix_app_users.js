const fs = require('fs');
const path = 'public/js/app-users.js';
let content = fs.readFileSync(path, 'utf8');

// Find the bad function and replace it
const badCode = `function updateFollowUI(targetId, isFollowing, stats) {
    var ht = #upro;
    if (stats) {
        ht.find('.upro-followers-count').text(abbreviateNumber(stats.followers || 0));
        ht.find('.upro-following-count').text(abbreviateNumber(stats.following || 0));
    }

    var btn = ht.find('.upro-follow-btn');
    var text = btn.find('.follow-text');
    var icon = btn.find('i');
    if (isFollowing) {
        btn.attr('data-following', 'true');
        btn.removeClass('bg-indigo-600').addClass('bg-rose-500');
        text.text('䟘 ꢟ');
        icon.removeClass('fa-user-plus').addClass('fa-user-times');
    } else {
        btn.attr('data-following', 'false');
        btn.removeClass('bg-rose-500').addClass('bg-indigo-600');
        text.text('ꢟ');
        icon.removeClass('fa-user-times').addClass('fa-user-plus');
    }
}
window.updateFollowUI = updateFollowUI;`;

const goodCode = `function updateFollowUI(targetId, isFollowing, stats) {
    var ht = $('#upro');
    if (stats) {
        ht.find('.upro-followers-count').text(abbreviateNumber(stats.followers || 0));
        ht.find('.upro-following-count').text(abbreviateNumber(stats.following || 0));
    }

    var btn = ht.find('.upro-follow-btn');
    var text = btn.find('.follow-text');
    var icon = btn.find('i');
    if (isFollowing) {
        btn.attr('data-following', 'true');
        btn.removeClass('bg-indigo-600').addClass('bg-rose-500');
        text.text("إلغاء المتابعة");
        icon.removeClass('fa-user-plus').addClass('fa-user-times');
    } else {
        btn.attr('data-following', 'false');
        btn.removeClass('bg-rose-500').addClass('bg-indigo-600');
        text.text("متابعة");
        icon.removeClass('fa-user-times').addClass('fa-user-plus');
    }
}
window.updateFollowUI = updateFollowUI;`;

// Using a more robust replacement in case of whitespace/encoding variations
// We know it's at the end.
const lines = content.split('\n');
// Let's find the index of the first line of bad code
const startIndex = lines.findIndex(line => line.includes('function updateFollowUI(targetId, isFollowing, stats) {'));

if (startIndex !== -1) {
    const newLines = lines.slice(0, startIndex);
    fs.writeFileSync(path, newLines.join('\n') + '\n' + goodCode, 'utf8');
    console.log('Fixed app-users.js');
} else {
    console.log('Could not find bad code start');
    // Fallback: search by part
     const partMatch = content.indexOf('var ht = #upro;');
     if (partMatch !== -1) {
         // Find start of function before it
         const funcStart = content.lastIndexOf('function updateFollowUI', partMatch);
         if (funcStart !== -1) {
             const newContent = content.substring(0, funcStart) + goodCode;
             fs.writeFileSync(path, newContent, 'utf8');
             console.log('Fixed app-users.js via substring');
         }
     }
}
