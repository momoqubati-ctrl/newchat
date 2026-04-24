const fs = require('fs');
const path = "c:\\xampp\\htdocs\\chetos216-08-2024\\public\\index.ejs";

try {
    let content = fs.readFileSync(path, 'utf8');
    let lines = content.split('\n');

    // Remove the stray button at the end of the file (lines 3409+)
    // Line 3409 is index 3408
    if (lines[3408] && lines[3408].includes('data-action="start"')) {
        lines.splice(3408, 1);
    }

    // Fix the bot grid to include the start button
    // 1-indexed line 3123 is index 3122
    lines[3123] = '                        <button type="button" class="brb-bot-action" data-action="start" onclick="setBrbBotDialogAction(\'start\')">بدء</button>';
    lines[3124] = '                        <button type="button" class="brb-bot-action" data-action="reset" onclick="setBrbBotDialogAction(\'reset\')">تصفير</button>';
    lines[3125] = '                        <button type="button" class="brb-bot-action" data-action="stop" onclick="setBrbBotDialogAction(\'stop\')">إيقاف</button>';

    fs.writeFileSync(path, lines.join('\n'), 'utf8');
    console.log("Fixed Bot buttons and moved 'Start' button into the grid in index.ejs");
} catch (err) {
    console.error("Error fixing index.ejs:", err);
    process.exit(1);
}
