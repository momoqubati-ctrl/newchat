<?php
$html = file_get_contents('c:/Users/PC/Desktop/profile.html');
preg_match('/<style>(.*?)<\/style>/s', $html, $matches);
file_put_contents('profile-style.css', $matches[1]);
preg_match('/<main class="profile-modal">(.*?)<\/main>/s', $html, $m2);
file_put_contents('profile-body.html', '<main class="notadmin profile-modal">' . "\n" . $m2[1] . "\n" . '</main>');
echo "Extracted.";
