<?php
$path = "c:\\xampp\\htdocs\\chetos216-08-2024\\public\\index.ejs";
$content = file($path);
$content[3123] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"reset\" onclick=\"setBrbBotDialogAction('reset')\">تصفير</button>\n";
$content[3124] = "                        <button type=\"button\" class=\"brb-bot-action\" data-action=\"stop\" onclick=\"setBrbBotDialogAction('stop')\">إيقاف</button>\n";
$content[3126] = "                    <label class=\"brb-bot-field-label\" for=\"brbBotPicInput\">صورة البوت</label>\n";
$content[3130] = "                            <input id=\"brbBotPicInput\" class=\"brb-bot-pic-input\" type=\"text\" placeholder=\"رابط أو مسار الصورة\">\n";
$content[3132] = "                                <button type=\"button\" class=\"brb-bot-cancel\" style=\"flex:1;\" onclick=\"pickBrbBotImage()\">رفع صورة</button>\n";
$content[3133] = "                                <button type=\"button\" class=\"brb-bot-cancel\" style=\"flex:1;\" onclick=\"resetBrbBotImage()\">الافتراضية</button>\n";
file_put_contents($path, implode("", $content));
echo "Fixed Arabic encoding in index.ejs using PHP\n";
?>
