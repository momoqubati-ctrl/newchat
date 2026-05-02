<?php
// Aggressive fix and logging for Progress Bar
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

// Re-write the renderAutoPromotionProgress function with heavy logging and visibility forcing
$newFunction = 'function renderAutoPromotionProgress(ht, user) {
    var box = ht.find(".upro-auto-progress");
    if (!box.length) {
        console.error("Progress Bar: Box element .upro-auto-progress not found in DOM!");
        return;
    }
    
    var points = Math.max(0, parseInt(user && user.evaluation, 10) || 0);
    var rules = typeof getAutoPromotionClientRules === "function" ? getAutoPromotionClientRules() : [];
    
    console.log("Progress Bar Debug:", {
        userId: user ? user.id : "null",
        userPoints: points,
        userPower: user ? user.power : "null",
        rulesCount: rules.length
    });

    if (!user || !rules.length) {
        console.warn("Progress Bar: No user or no rules found. Hiding box.");
        box.addClass("hidden");
        return;
    }

    // Force show if we have rules, even if user is admin
    box.removeClass("hidden");
    
    var currentRule = null;
    var nextRule = null;
    for (var i = 0; i < rules.length; i++) {
        if (points >= rules[i].points) {
            currentRule = rules[i];
        } else {
            nextRule = rules[i];
            break;
        }
    }

    var startPoints = currentRule ? currentRule.points : 0;
    var endPoints = nextRule ? nextRule.points : Math.max(startPoints, points);
    var percent = 100;
    
    if (nextRule) {
        var span = Math.max(1, endPoints - startPoints);
        percent = Math.max(0, Math.min(100, Math.round(((points - startPoints) / span) * 100)));
    }

    var currentName = currentRule && currentRule.power ? String(currentRule.power.name || "عضو") : "عضو";
    var nextName = nextRule && nextRule.power ? String(nextRule.power.name || "") : "";
    var remaining = nextRule ? Math.max(0, nextRule.points - points) : 0;

    box.find(".upro-auto-progress-heading").text("الترقية الآلية");
    box.find(".upro-auto-progress-title").text(nextRule ? ("نحو رتبة " + nextName) : "وصل إلى أعلى ترقية آلية");
    box.find(".upro-auto-progress-percent").text(percent + "%");
    box.find(".upro-auto-progress-fill").css("width", percent + "%");
    box.find(".upro-auto-progress-current").text("الحالي: " + currentName + " / " + points + " نقطة");
    box.find(".upro-auto-progress-remaining").text(nextRule ? ("المتبقي: " + remaining + " نقطة") : "اكتملت الترقيات");
    
    console.log("Progress Bar: Rendered successfully with " + percent + "%");
}';

// Find the old function and replace it
$pattern = '/function renderAutoPromotionProgress\(ht, user\) \{.*?\}\n\n/s';
if (preg_match($pattern, $appUsersContent)) {
    $appUsersContent = preg_replace($pattern, $newFunction . "\n\n", $appUsersContent);
} else {
    // Fallback if regex fails - simpler search
    $appUsersContent = str_replace('function renderAutoPromotionProgress(ht, user) {', $newFunction . ' // ', $appUsersContent);
}

file_put_contents($appUsersFile, $appUsersContent);

// Fix index.ejs again just to be absolutely sure
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);
$indexContent = str_replace('<% -', '<%-', $indexContent);
file_put_contents($indexFile, $indexContent);

echo "Injected Debug v2 and repaired EJS tags.\n";
?>
