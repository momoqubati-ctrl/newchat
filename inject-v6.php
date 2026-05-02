<?php
// Fixes for close button and progress bar
$indexFile = 'public/index.ejs';
$appUsersFile = 'public/js/app-users.js';

$indexContent = file_get_contents($indexFile);

// 1. Fix broken EJS tags again just in case
$indexContent = str_replace('<% -', '<%-', $indexContent);

// 2. Improve close button - make it more robust
// Search for the specific button structure the user has
$searchClose = '<button class="top-btn close" onclick="$(\'#upro\').modal(\'hide\')">';
$replaceClose = '<button class="top-btn close" onclick="$(\'#upro\').modal(\'hide\');" style="cursor: pointer !important; z-index: 9999 !important;">';
$indexContent = str_replace($searchClose, $replaceClose, $indexContent);

file_put_contents($indexFile, $indexContent);

// 3. Fix app-users.js progress bar logic and add debug logs
$appUsersContent = file_get_contents($appUsersFile);

// Add logging to renderAutoPromotionProgress
$oldFuncStart = 'function renderAutoPromotionProgress(ht, user) {';
$newFuncStart = 'function renderAutoPromotionProgress(ht, user) {
    console.log("Rendering progress for user:", user ? user.id : "null", "evaluation:", user ? user.evaluation : "n/a");';

if (strpos($appUsersContent, 'console.log("Rendering progress') === false) {
    $appUsersContent = str_replace($oldFuncStart, $newFuncStart, $appUsersContent);
}

// Ensure the check is correct
$oldCheck = 'if (!user || !user.uid || !rules.length) {';
$newCheck = 'if (!user || !rules.length) {';
$appUsersContent = str_replace($oldCheck, $newCheck, $appUsersContent);

file_put_contents($appUsersFile, $appUsersContent);

echo "Injected v6.8 fixes and debug logs.\n";
?>
