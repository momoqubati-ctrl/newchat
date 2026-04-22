try {
    $path = "c:\xampp\htdocs\chetos216-08-2024\server.js"
    # Read as UTF-8 (gets the corrupted characters)
    $text = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
    
    # Convert corrupted characters back to their raw byte values (using Windows-1256 which matched the corruption pattern)
    $enc1256 = [System.Text.Encoding]::GetEncoding(1256)
    $bytes = $enc1256.GetBytes($text)
    
    # These bytes should now represent the original UTF-8 encoded text
    $originalText = [System.Text.Encoding]::UTF8.GetString($bytes)
    
    # Save back as UTF-8 without BOM
    $utf8NoBOM = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($path, $originalText, $utf8NoBOM)
    Write-Output "Recovery successful"
} catch {
    Write-Error "Recovery failed: $_"
}
