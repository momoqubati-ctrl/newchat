$indexPath = 'c:\xampp\htdocs\chetos216-08-2024\public\index.ejs'
$newModalPath = 'c:\xampp\htdocs\chetos216-08-2024\scratch\new_modal.html'

# Force UTF8 without BOM for output to ensure maximum compatibility
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

# We read everything as strings. The system default or UTF8 will be used for index.ejs, but we match ASCII boundaries anyway.
$content = [System.IO.File]::ReadAllText($indexPath)
$newModal = [System.IO.File]::ReadAllText($newModalPath)

$startStr = '<div class="modal brb-bot-modal" id="brbBotModal"'
$endStr = '<!-- OLD CARROM MODAL REMOVED -->'

$startIdx = $content.IndexOf($startStr)
$endIdx = $content.IndexOf($endStr)

if ($startIdx -ge 0 -and $endIdx -gt $startIdx) {
    # Include the end string in the part that gets removed, so we substring up to $startIdx, 
    # and then from $endIdx + length of end string.
    # Actually, our new_modal.html includes '<!-- OLD CARROM MODAL REMOVED -->'.
    # So we can just take up to $startIdx, and then after $endIdx + $endStr.Length.
    
    $before = $content.Substring(0, $startIdx)
    $after = $content.Substring($endIdx + $endStr.Length)
    
    $finalContent = $before + $newModal + $after
    
    [System.IO.File]::WriteAllText($indexPath, $finalContent, $utf8NoBom)
    Write-Host "Successfully merged new modal into index.ejs"
} else {
    Write-Host "Could not find boundaries! startIdx: $startIdx, endIdx: $endIdx"
}
