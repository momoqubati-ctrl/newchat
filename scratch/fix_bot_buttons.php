<?php
$path = "c:\\xampp\\htdocs\\chetos216-08-2024\\public\\index.ejs";
$content = file($path);

// Line indices (1-indexed - 1)
// 3409 is index 3408
if (isset($content[3408]) && strpos($content[3408], 'data-action="start"') !== false) {
    unset($content[3408]);
}

// 3123 is index 3122 (the line inside brb-bot-grid)
$content[3123] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"start\" onclick=\"setBrbBotDialogAction('start')\">بدء</button>\n";
$content[3124] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"reset\" onclick=\"setBrbBotDialogAction('reset')\">تصفير</button>\n";
$content[3125] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"stop\" onclick=\"setBrbBotDialogAction('stop')\">إيقاف</button>\n";

file_put_contents($path, implode("", $content));
echo "Fixed Bot buttons and moved 'Start' button into the grid in index.ejs using PHP\n";
?>
