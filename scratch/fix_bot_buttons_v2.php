<?php
$path = "c:\\xampp\\htdocs\\chetos216-08-2024\\public\\index.ejs";
$content = file($path);

// Find the bot grid start
$grid_start = -1;
foreach ($content as $idx => $line) {
    if (strpos($line, 'class="brb-bot-grid"') !== false) {
        $grid_start = $idx;
        break;
    }
}

if ($grid_start !== -1) {
    // We want the grid to look like this:
    // <div class="brb-bot-grid">
    //     <button ... start ...>بدء</button>
    //     <button ... reset ...>تصفير</button>
    //     <button ... stop ...>إيقاف</button>
    // </div>
    $content[$grid_start + 1] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"start\" onclick=\"setBrbBotDialogAction('start')\">بدء</button>\n";
    $content[$grid_start + 2] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"reset\" onclick=\"setBrbBotDialogAction('reset')\">تصفير</button>\n";
    $content[$grid_start + 3] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"stop\" onclick=\"setBrbBotDialogAction('stop')\">إيقاف</button>\n";
    $content[$grid_start + 4] = "                    </div>\n";
}

file_put_contents($path, implode("", $content));
echo "Properly restructured Bot buttons in index.ejs using PHP\n";
?>
