const fs = require('fs');
const path = "c:\\xampp\\htdocs\\chetos216-08-2024\\public\\index.ejs";

try {
    let content = fs.readFileSync(path, 'utf8');
    let lines = content.split('\n');

    // 1-indexed line 3124 is index 3123
    lines[3123] = '                        <button type="button" class="brb-bot-action" data-action="reset" onclick="setBrbBotDialogAction(\'reset\')">تصفير</button>';
    lines[3124] = '                        <button type="button" class="brb-bot-action" data-action="stop" onclick="setBrbBotDialogAction(\'stop\')">إيقاف</button>';
    lines[3126] = '                    <label class="brb-bot-field-label" for="brbBotPicInput">صورة البوت</label>';
    lines[3130] = '                            <input id="brbBotPicInput" class="brb-bot-pic-input" type="text" placeholder="رابط أو مسار الصورة">';
    lines[3132] = '                                <button type="button" class="brb-bot-cancel" style="flex:1;" onclick="pickBrbBotImage()">رفع صورة</button>';
    lines[3133] = '                                <button type="button" class="brb-bot-cancel" style="flex:1;" onclick="resetBrbBotImage()">الافتراضية</button>';

    fs.writeFileSync(path, lines.join('\n'), 'utf8');
    console.log("Fixed Arabic encoding in index.ejs using Node.js");
} catch (err) {
    console.error("Error fixing encoding:", err);
    process.exit(1);
}
