$path = 'c:\xampp\htdocs\chetos216-08-2024\public\index.ejs'
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::GetEncoding(1256))

# Identify the block and replace the corrupted parts with correct Arabic
# We'll use the ASCII markers around the corruption

$replacements = @{
    'onclick="setBrbBotDialogAction(''start'')">\?\?\?</button>' = 'onclick="setBrbBotDialogAction(''start'')">بدء</button>';
    'onclick="setBrbBotDialogAction(''reset'')">\?\?\?\?\?</button>' = 'onclick="setBrbBotDialogAction(''reset'')">تصفير</button>';
    'onclick="setBrbBotDialogAction(''stop'')">\?\?\?\?\?</button>' = 'onclick="setBrbBotDialogAction(''stop'')">إيقاف</button>';
    'for="brbBotPicInput">\?\?\?\? \?\?\?\?\?</label>' = 'for="brbBotPicInput">صورة البوت</label>';
    'alt="\?\?\?\?\?\? \?\?\?\? \?\?\?\?\?">' = 'alt="صورة بوت">';
    'onclick="pickBrbBotImage()">\?\?\?\?\?\?</button>' = 'onclick="pickBrbBotImage()">اختيار</button>';
    'onclick="resetBrbBotImage()">\?\?\?</button>' = 'onclick="resetBrbBotImage()">حذف</button>';
    'for="brbBotRoom">\?\?\?\?\? (\?\?\?\?/\?\?\?\?)</label>' = 'for="brbBotRoom">الهدف (غرفة/حائط)</label>';
    'for="brbBotPoints">\?\?\?\?\?</label>' = 'for="brbBotPoints">النقاط</label>';
    '<div class="brb-bot-status">\?\? \?\?靤\?\? \?\? \?\? \?\?</div>' = '<div class="brb-bot-status">سيتم بدء لعبة جديدة</div>';
    'onclick="\$\(''#brbBotModal''\).modal\(''hide''\)">\?䟘</button>' = 'onclick="$(''#brbBotModal'').modal(''hide'')">إلغاء</button>';
    'onclick="submitBrbBotDialog()"></button>' = 'onclick="submitBrbBotDialog()">تأكيد</button>'
}

foreach ($target in $replacements.Keys) {
    $replacement = $replacements[$target]
    # We use regex replace but escape the target as it might contain special chars
    # However, since we have corrupted chars, we'll try a simpler string replace first
    $content = $content.Replace($target, $replacement)
}

# Also handle the title and subtitle just in case they are corrupted too
$content = $content.Replace('<div class="brb-bot-title">  韥  </div>', '<div class="brb-bot-title">إدارة البوتات</div>')
$content = $content.Replace('<div class="brb-bot-subtitle">                  </div>', '<div class="brb-bot-subtitle">ابدأ لعبة برب أو أعدها أو أوقفها</div>')

# Save as UTF-8
[System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
Write-Host "Fixed index.ejs and saved as UTF-8"
