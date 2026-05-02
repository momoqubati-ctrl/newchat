<?php
$css = file_get_contents('profile-style.css');
$html = file_get_contents('profile-body-processed.html');
$out = '<style id="upro-modern-styles">' . "\n" . $css . "\n" . '</style>' . "\n" . $html;
file_put_contents('new-upro-v3.html', $out);
echo "Combined.";
