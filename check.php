<?php
$c = file_get_contents('public/index.ejs');
$s = strpos($c, '<style id="upro-modern-styles">');
if ($s === false) {
    $s = strpos($c, '<div class="notadmin">');
}
echo "Start pos: " . $s . "\n";
$endStr = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
$e = strpos($c, $endStr, $s);
echo "End pos: " . $e . "\n";
