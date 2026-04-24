$path = 'c:\xampp\htdocs\chetos216-08-2024\public\index.ejs'
$lines = Get-Content $path
$startIdx = -1
$endIdx = -1

for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -like '*id="brbBotModal"*') {
        $startIdx = $i
    }
    if ($startIdx -ne -1 -and $lines[$i] -like '*<!-- OLD CARROM MODAL REMOVED -->*') {
        $endIdx = $i
        break
    }
}

if ($startIdx -ne -1 -and $endIdx -ne -1) {
    $newBlock = @(
        '    <div class="modal brb-bot-modal" id="brbBotModal" role="dialog" style="z-index: 100060 !important;">',
        '        <div class="modal-dialog">',
        '            <div class="modal-content">',
        '                <div class="brb-bot-header">',
        '                    <img class="brb-bot-head-pic" src="/imgs/brb-bot.svg" alt="">',
        '                    <div class="brb-bot-info">',
        '                        <div class="brb-bot-title">إدارة البوتات</div>',
        '                        <div class="brb-bot-subtitle">ابدأ لعبة برب أو أعدها أو أوقفها</div>',
        '                    </div>',
        '                </div>',
        '                <div class="brb-bot-body">',
        '                    <div class="brb-bot-actions">',
        '                        <button type="button" class="brb-bot-action active" data-action="start" onclick="setBrbBotDialogAction(''start'')">بدء</button>',
        '                        <button type="button" class="brb-bot-action" data-action="reset" onclick="setBrbBotDialogAction(''reset'')">تصفير</button>',
        '                        <button type="button" class="brb-bot-action" data-action="stop" onclick="setBrbBotDialogAction(''stop'')">إيقاف</button>',
        '                    </div>',
        '                    <label class="brb-bot-field-label" for="brbBotPicInput">صورة البوت</label>',
        '                    <div class="brb-bot-pic-row">',
        '                        <img id="brbBotPicPreview" src="/imgs/brb-bot.svg" alt="صورة البوت">',
        '                        <div class="brb-bot-pic-controls">',
        '                            <input id="brbBotPicInput" class="brb-bot-pic-input" type="text" placeholder="رابط صورة البوت" oninput="updateBrbBotPicPreview()">',
        '                            <div class="brb-bot-pic-btns">',
        '                                <button type="button" class="brb-bot-pic-btn" onclick="pickBrbBotImage()">اختيار</button>',
        '                                <button type="button" class="brb-bot-pic-btn reset" onclick="resetBrbBotImage()">حذف</button>',
        '                            </div>',
        '                        </div>',
        '                    </div>',
        '                    <label class="brb-bot-field-label" for="brbBotRoom">الهدف (غرفة/حائط)</label>',
        '                    <select id="brbBotRoom" class="brb-bot-room"></select>',
        '                    <label class="brb-bot-field-label" for="brbBotPoints">النقاط</label>',
        '                    <input id="brbBotPoints" class="brb-bot-points" type="number" min="1" max="20" value="5">',
        '                    <div class="brb-bot-status">سيتم بدء لعبة جديدة</div>',
        '                    <div class="brb-bot-footer">',
        '                        <button type="button" class="brb-bot-cancel" onclick="$(''#brbBotModal'').modal(''hide'')">إلغاء</button>',
        '                        <button type="button" class="brb-bot-submit" onclick="submitBrbBotDialog()">تأكيد</button>',
        '                    </div>',
        '                </div>',
        '            </div>',
        '        </div>',
        '    </div>'
    )
    
    $head = $lines[0..($startIdx-1)]
    $tail = $lines[$endIdx..($lines.Length-1)]
    
    $result = $head + $newBlock + $tail
    # Use UTF8 without BOM
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllLines($path, $result, $utf8NoBom)
    Write-Host "Repaired index.ejs successfully."
} else {
    Write-Host "Failed to find boundaries."
}
