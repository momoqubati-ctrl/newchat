const fs = require('fs');
const path = 'public/js/app-users.js';
let content = fs.readFileSync(path, 'utf8');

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
        text.text("\\u0625\\u0644\\u063a\\u0627\\u0621 \\u0627\\u0644\\u0645\\u062a\\u0627\\u0628\\u0639\\u0629");
        icon.removeClass('fa-user-plus').addClass('fa-user-times');
    } else {
        btn.attr('data-following', 'false');
        btn.removeClass('bg-rose-500').addClass('bg-indigo-600');
        text.text("\\u0645\\u062a\\u0627\\u0628\\u0639\\u0629");
        icon.removeClass('fa-user-times').addClass('fa-user-plus');
    }
}
window.updateFollowUI = updateFollowUI;`;

const lines = content.split('\n');
const startIndex = lines.findIndex(line => line.includes('function updateFollowUI(targetId, isFollowing, stats) {'));

if (startIndex !== -1) {
    const newLines = lines.slice(0, startIndex);
    fs.writeFileSync(path, newLines.join('\n') + '\n' + goodCode, 'utf8');
    console.log('Fixed app-users.js with escapes');
} else {
    console.log('Could not find bad code start');
}
