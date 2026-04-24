$path = 'c:\xampp\htdocs\chetos216-08-2024\public\js\app.js'
$bytes = [System.IO.File]::ReadAllBytes($path)
$text = [System.Text.Encoding]::UTF8.GetString($bytes)
$index = $text.IndexOf("إدارة البوتات")
if ($index -ge 0) {
    Write-Host "Found at index: $index"
    # Convert index in chars to index in bytes
    # This is tricky for UTF-8, but let's just get a range
    $byteIndex = [System.Text.Encoding]::UTF8.GetByteCount($text.Substring(0, $index))
    Write-Host "Byte index: $byteIndex"
    $range = $bytes[$byteIndex..($byteIndex+30)]
    $range | ForEach-Object { "{0:X2}" -f $_ } | Write-Host
} else {
    Write-Host "Not found in UTF-8"
    $text1256 = [System.Text.Encoding]::GetEncoding(1256).GetString($bytes)
    $index1256 = $text1256.IndexOf("إدارة البوتات")
    if ($index1256 -ge 0) {
        Write-Host "Found in Windows-1256 at index: $index1256"
        $range = $bytes[$index1256..($index1256+20)]
        $range | ForEach-Object { "{0:X2}" -f $_ } | Write-Host
    } else {
        Write-Host "Not found in Windows-1256 either"
    }
}
