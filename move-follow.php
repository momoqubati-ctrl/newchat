<?php
// Move Follow button and implement dynamic status
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Move Follow button to footer-actions and remove the old one
// Remove old button
$indexContent = preg_replace('/<button class="action-btn friend upro-follow-btn".*?<\/button>/s', '', $indexContent);

// Update footer-actions to include Follow button and change grid to 4 columns
$oldFooter = '<footer class="footer-actions">
                                                <button class="action-btn gift prf ffff">♥ إعجاب</button>
                                                <button class="action-btn prf unot">🔔 تنبيه</button>

                                                <button class="action-btn primary prf upm">💬 رسالة</button>
                                            </footer>';

$newFooter = '<footer class="footer-actions">
                                                <button class="action-btn gift prf ffff">♥ إعجاب</button>
                                                <button class="action-btn prf unot">🔔 تنبيه</button>
                                                <button class="action-btn upro-follow-btn prf">👥 متابعة</button>
                                                <button class="action-btn primary prf upm">💬 رسالة</button>
                                            </footer>';

$indexContent = str_replace($oldFooter, $newFooter, $indexContent);

// Update CSS for footer-actions to handle 4 columns
$indexContent = str_replace('grid-template-columns: 1.3fr 1fr 1.3fr !important;', 'grid-template-columns: repeat(4, 1fr) !important;', $indexContent);
$indexContent = str_replace('grid-template-columns: repeat(3, 1fr) !important;', 'grid-template-columns: repeat(4, 1fr) !important;', $indexContent);

// Add CSS for follow status colors
$followStyles = '
                                        .upro-follow-btn.following {
                                            background: #ef4444 !important;
                                            color: #fff !important;
                                            border-color: #ef4444 !important;
                                        }
                                        .upro-follow-btn.not-following {
                                            background: #2563eb !important;
                                            color: #fff !important;
                                            border-color: #2563eb !important;
                                        }';

if (strpos($indexContent, '.upro-follow-btn.following') === false) {
    $indexContent = str_replace('</style>', $followStyles . "\n                                    </style>", $indexContent);
}

file_put_contents($indexFile, $indexContent);

// 2. Update app-users.js logic
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

// Update upro function to handle follow status display
$oldFollowLogic = '/if \(id == myid\) \{.*?ht\.find\("\.upro-follow-btn"\)\.show\(\);.*?\}/s';
$newFollowLogic = 'if (id == myid) {
        ht.find(".upro-follow-btn").hide();
    } else {
        ht.find(".upro-follow-btn").show();
        // Check if user is in our following list
        var isFollowing = (typeof my_following !== "undefined" && my_following.indexOf(id) !== -1);
        updateFollowButtonState(ht.find(".upro-follow-btn"), isFollowing);
    }';

$appUsersContent = preg_replace($oldFollowLogic, $newFollowLogic, $appUsersContent);

// Add helper function updateFollowButtonState if not exists
$helperFunc = 'function updateFollowButtonState(btn, isFollowing) {
    if (isFollowing) {
        btn.addClass("following").removeClass("not-following");
        btn.html("👥 إلغاء");
        btn.attr("data-following", "true");
    } else {
        btn.addClass("not-following").removeClass("following");
        btn.html("👥 متابعة");
        btn.attr("data-following", "false");
    }
}';

if (strpos($appUsersContent, 'function updateFollowButtonState') === false) {
    $appUsersContent .= "\n\n" . $helperFunc;
}

file_put_contents($appUsersFile, $appUsersContent);

echo "Follow button moved to footer and dynamic status logic implemented.\n";
?>
