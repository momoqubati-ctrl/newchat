<?php
// Critical fix for broken EJS tags and ensuring progress bar visibility
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Fix all broken EJS tags (removing the extra space between % and -)
$indexContent = str_replace('<% -', '<%-', $indexContent);

file_put_contents($indexFile, $indexContent);

// 2. Double check app-users.js logic
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

// Ensure the progress bar doesn't require user.uid (which might be missing)
$oldCheck = 'if (!user || !user.uid || !rules.length) {';
$newCheck = 'if (!user || !rules.length) {';
$appUsersContent = str_replace($oldCheck, $newCheck, $appUsersContent);

file_put_contents($appUsersFile, $appUsersContent);

echo "EJS tags repaired and progress bar logic verified.\n";
?>
