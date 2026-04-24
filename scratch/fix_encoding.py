import os

file_path = r"c:\xampp\htdocs\chetos216-08-2024\public\index.ejs"

with open(file_path, "r", encoding="utf-8", errors="replace") as f:
    lines = f.readlines()

# Line numbers in view_file were 1-indexed.
# 3124 is index 3123.
lines[3123] = '                        <button type="button" class="brb-bot-action" data-action="reset" onclick="setBrbBotDialogAction(\'reset\')">تصفير</button>\n'
lines[3124] = '                        <button type="button" class="brb-bot-action" data-action="stop" onclick="setBrbBotDialogAction(\'stop\')">إيقاف</button>\n'
lines[3126] = '                    <label class="brb-bot-field-label" for="brbBotPicInput">صورة البوت</label>\n'
lines[3130] = '                            <input id="brbBotPicInput" class="brb-bot-pic-input" type="text" placeholder="رابط أو مسار الصورة">\n'
lines[3132] = '                                <button type="button" class="brb-bot-cancel" style="flex:1;" onclick="pickBrbBotImage()">رفع صورة</button>\n'
lines[3133] = '                                <button type="button" class="brb-bot-cancel" style="flex:1;" onclick="resetBrbBotImage()">الافتراضية</button>\n'

with open(file_path, "w", encoding="utf-8") as f:
    f.writelines(lines)

print("Fixed Arabic encoding in index.ejs")
