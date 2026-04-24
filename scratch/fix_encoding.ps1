$path = "c:\xampp\htdocs\chetos216-08-2024\public\index.ejs"
$content = Get-Content $path -Encoding UTF8
$content[3123] = '                        <button type="button" class="brb-bot-action" data-action="reset" onclick="setBrbBotDialogAction(''reset'')">تصفير</button>'
$content[3124] = '                        <button type="button" class="brb-bot-action" data-action="stop" onclick="setBrbBotDialogAction(''stop'')">إيقاف</button>'
$content[3126] = '                    <label class="brb-bot-field-label" for="brbBotPicInput">صورة البوت</label>'
$content[3130] = '                            <input id="brbBotPicInput" class="brb-bot-pic-input" type="text" placeholder="رابط أو مسار الصورة">'
$content[3132] = '                                <button type="button" class="brb-bot-cancel" style="flex:1;" onclick="pickBrbBotImage()">رفع صورة</button>'
$content[3133] = '                                <button type="button" class="brb-bot-cancel" style="flex:1;" onclick="resetBrbBotImage()">الافتراضية</button>'
$content | Set-Content $path -Encoding UTF8
Write-Host "Fixed Arabic encoding in index.ejs"
