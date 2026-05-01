<?php
$content = file_get_contents('public/index.ejs');
$newHTML = file_get_contents('new-upro-v2.html');

$startStr = '<div class="notadmin">';
$endStr = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">'; // the next tab container

$startIdx = strpos($content, $startStr);
$endIdx = strpos($content, $endStr, $startIdx);

if ($startIdx !== false && $endIdx !== false) {
    // We want to replace everything from $startIdx up to $endIdx with the new HTML for the stats.
    $replacement = '<div class="notadmin">' . "\n" . $newHTML . "\n";
    $content = substr_replace($content, $replacement, $startIdx, $endIdx - $startIdx);
    file_put_contents('public/index.ejs', $content);
    echo "SUCCESS";
} else {
    echo "FAIL: Could not find start or end.";
}
