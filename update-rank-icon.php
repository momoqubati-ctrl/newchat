<?php
// Update Progress Bar to use real rank icons
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Add class to medal container for easy targeting
$oldMedalHtml = '<div class="big-medal">🏅</div>';
$newMedalHtml = '<div class="big-medal upro-auto-progress-medal">🏅</div>';
$indexContent = str_replace($oldMedalHtml, $newMedalHtml, $indexContent);

file_put_contents($indexFile, $indexContent);

// 2. Update app-users.js logic to render the icon
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

// We need to update the renderAutoPromotionProgress function
// I will add the icon rendering logic
$iconLogic = '
    // Render Rank Icon
    var targetPower = nextRule ? nextRule.power : (currentRule ? currentRule.power : null);
    var medalBox = box.find(".upro-auto-progress-medal");
    var rankLabel = box.find(".rank-visual span");
    
    if (targetPower) {
        rankLabel.text(targetPower.name || "عضو");
        if (targetPower.ico) {
            if (targetPower.ico.indexOf("/") !== -1 || targetPower.ico.indexOf(".") !== -1) {
                medalBox.html(\'<img src="\' + targetPower.ico + \'" style="width:64px;height:64px;object-fit:contain;">\');
            } else {
                medalBox.html(\'<i class="\' + targetPower.ico + \'" style="font-size:50px;"></i>\');
            }
        } else {
            medalBox.html("🏅");
        }
    }';

// Inject before the end of the function
$appUsersContent = str_replace('box.find(".upro-auto-progress-heading").text', $iconLogic . "\n    box.find(\".upro-auto-progress-heading\").text", $appUsersContent);

file_put_contents($appUsersFile, $appUsersContent);

echo "Rank icon integration completed.\n";
?>
