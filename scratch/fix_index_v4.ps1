$path = 'c:\xampp\htdocs\chetos216-08-2024\public\index.ejs'
$content = [System.IO.File]::ReadAllText($path)
$startStr = '<div class="modal brb-bot-modal" id="brbBotModal"'
$endStr = '<!-- OLD CARROM MODAL REMOVED -->'
$startIdx = $content.IndexOf($startStr)
$endIdx = $content.IndexOf($endStr)

if ($startIdx -ge 0 -and $endIdx -gt $startIdx) {
    $before = $content.Substring(0, $startIdx)
    $after = $content.Substring($endIdx)
    $newModal = '    <div class="modal brb-bot-modal" id="brbBotModal" role="dialog" style="z-index: 100060 !important;">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="brb-bot-header">
                    <img class="brb-bot-head-pic" src="/imgs/brb-bot.svg" alt="">
                    <div class="brb-bot-info">
                        <div class="brb-bot-title">إدارة البوتات</div>
                        <div class="brb-bot-subtitle">ابدأ لعبة برب أو أعدها أو أوقفها</div>
                    </div>
                </div>
                <div class="brb-bot-body">
                    <div class="brb-bot-actions">
                        <button type="button" class="brb-bot-action active" data-action="start" onclick="setBrbBotDialogAction(''start'')">بدء</button>
                        <button type="button" class="brb-bot-action" data-action="reset" onclick="setBrbBotDialogAction(''reset'')">تصفير</button>
                        <button type="button" class="brb-bot-action" data-action="stop" onclick="setBrbBotDialogAction(''stop'')">إيقاف</button>
                    </div>
                    <label class="brb-bot-field-label" for="brbBotPicInput">صورة البوت</label>
                    <div class="brb-bot-pic-row">
                        <img id="brbBotPicPreview" src="/imgs/brb-bot.svg" alt="صورة البوت">
                        <div class="brb-bot-pic-controls">
                            <input id="brbBotPicInput" class="brb-bot-pic-input" type="text" placeholder="رابط صورة البوت" oninput="updateBrbBotPicPreview()">
                            <div class="brb-bot-pic-btns">
                                <button type="button" class="brb-bot-pic-btn" onclick="pickBrbBotImage()">اختيار</button>
                                <button type="button" class="brb-bot-pic-btn reset" onclick="resetBrbBotImage()">حذف</button>
                            </div>
                        </div>
                    </div>
                    <label class="brb-bot-field-label" for="brbBotRoom">الهدف (غرفة/حائط)</label>
                    <select id="brbBotRoom" class="brb-bot-room"></select>
                    <label class="brb-bot-field-label" for="brbBotPoints">النقاط</label>
                    <input id="brbBotPoints" class="brb-bot-points" type="number" min="1" max="20" value="5">
                    <div class="brb-bot-status">سيتم بدء لعبة جديدة</div>
                    <div class="brb-bot-footer">
                        <button type="button" class="brb-bot-cancel" onclick="$(''#brbBotModal'').modal(''hide'')">إلغاء</button>
                        <button type="button" class="brb-bot-submit" onclick="submitBrbBotDialog()">تأكيد</button>
                    </div>
                </div>
            </div>
        </div>
    </div>'
    $newContent = $before + $newModal + "`n    " + $after
    [System.IO.File]::WriteAllText($path, $newContent, [System.Text.Encoding]::UTF8)
    Write-Host "Fixed index.ejs"
} else {
    Write-Host "Markers not found. Start: $startIdx, End: $endIdx"
}
