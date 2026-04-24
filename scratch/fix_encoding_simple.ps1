$p = "c:\xampp\htdocs\chetos216-08-2024\public\index.ejs"
$c = Get-Content $p
$c[3123] = "                        <button type=`"button`" class=`"brb-bot-action`" data-action=`"reset`" onclick=`"setBrbBotDialogAction('reset')`">تصفير</button>"
$c[3124] = "                        <button type=`"button`" class=`"brb-bot-action`" data-action=`"stop`" onclick=`"setBrbBotDialogAction('stop')`">إيقاف</button>"
$c[3126] = "                    <label class=`"brb-bot-field-label`" for=`"brbBotPicInput`">صورة البوت</label>"
$c[3130] = "                            <input id=`"brbBotPicInput`" class=`"brb-bot-pic-input`" type=`"text`" placeholder=`"رابط أو مسار الصورة`">"
$c[3132] = "                                <button type=`"button`" class=`"brb-bot-cancel`" style=`"flex:1;`" onclick=`"pickBrbBotImage()`">رفع صورة</button>"
$c[3133] = "                                <button type=`"button`" class=`"brb-bot-cancel`" style=`"flex:1;`" onclick=`"resetBrbBotImage()`">الافتراضية</button>"
$c | Set-Content $p -Encoding UTF8
