<?php
// Final polish for updateFollowUI to match the new styles
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

// Update updateFollowUI to use our new classes and logic
$newUpdateFollowUI = 'function updateFollowUI(targetId, isFollowing, stats) {
    var ht = $(\'#upro\');
    if (stats) {
        ht.find(\'.upro-followers-count\').text(abbreviateNumber(stats.followers || 0));
        ht.find(\'.upro-following-count\').text(abbreviateNumber(stats.following || 0));
    }

    var btn = ht.find(\'.upro-follow-btn\');
    btn.removeAttr(\'data-follow-pending\').prop(\'disabled\', false);
    
    if (typeof updateFollowButtonState === "function") {
        updateFollowButtonState(btn, isFollowing);
    }
}';

$oldUpdateFollowUI = '/function updateFollowUI\(targetId, isFollowing, stats\) \{.*?\}\nwindow\.updateFollowUI = updateFollowUI;/s';
$appUsersContent = preg_replace($oldUpdateFollowUI, $newUpdateFollowUI . "\nwindow.updateFollowUI = updateFollowUI;", $appUsersContent);

file_put_contents($appUsersFile, $appUsersContent);

echo "Refined updateFollowUI to support the new styling.\n";
?>
