<?php
// Enhanced Follow Button implementation
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Precise replacement for the footer buttons
$oldFooterPattern = '/<footer class="footer-actions">.*?<\/footer>/s';
$newFooterHtml = '<footer class="footer-actions">
                                                <button class="action-btn gift prf ffff">♥ إعجاب</button>
                                                <button class="action-btn prf unot">🔔 تنبيه</button>
                                                <button class="action-btn upro-follow-btn prf">👥 متابعة</button>
                                                <button class="action-btn primary prf upm">💬 رسالة</button>
                                            </footer>';

$indexContent = preg_replace($oldFooterPattern, $newFooterHtml, $indexContent);

// 2. Ensure CSS for 4 columns and colors is present
$cssUpdate = '
                                        .footer-actions {
                                            grid-template-columns: repeat(4, 1fr) !important;
                                        }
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
    $indexContent = str_replace('</style>', $cssUpdate . "\n                                    </style>", $indexContent);
}

file_put_contents($indexFile, $indexContent);

// 3. Update app-users.js logic
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

// Add helper function if not exists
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

// Update the follow check in upro function
$appUsersContent = preg_replace('/if \(id == myid\) \{.*?ht\.find\("\.upro-follow-btn"\)\.show\(\);.*?\}/s', 'if (id == myid) {
        ht.find(".upro-follow-btn").hide();
    } else {
        ht.find(".upro-follow-btn").show();
        var isFollowing = (typeof my_following !== "undefined" && my_following.indexOf(id) !== -1);
        updateFollowButtonState(ht.find(".upro-follow-btn"), isFollowing);
    }', $appUsersContent);

file_put_contents($appUsersFile, $appUsersContent);

echo "Follow button moved and logic updated successfully.\n";
?>
