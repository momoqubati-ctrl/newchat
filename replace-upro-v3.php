<?php
$c = file_get_contents('public/index.ejs');
$s = strpos($c, '<style id="upro-modern-styles">');
if ($s === false) {
    $s = strpos($c, '<div class="notadmin">');
}
$endStr = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
$e = strpos($c, $endStr, $s);

if ($s !== false && $e !== false) {
    $newContent = file_get_contents('new-upro-v3.html') . "\n";
    $c = substr($c, 0, $s) . $newContent . substr($c, $e);
    file_put_contents('public/index.ejs', $c);
    echo "Replaced successfully!\n";
} else {
    echo "Could not find bounds!\n";
}
