<?php
$filesToFix = [
    'public/index.ejs',
    'public/js/app-layout.js',
    'public/js/app-pm-ui.js',
    'public/js/app-runtime.js',
    'public/js/app-send-pm.js',
    'public/js/app-send-wall.js'
];

$projectRoot = 'c:\\xampp\\htdocs\\chetos216-08-2024';

foreach ($filesToFix as $file) {
    $filePath = $projectRoot . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $file);
    
    if (!file_exists($filePath)) {
        echo "File not found: $filePath\n";
        continue;
    }

    echo "Processing $filePath...\n";
    $content = file_get_contents($filePath);

    // Check if file actually needs fixing (look for common mojibake pattern)
    if (strpos($content, 'ط§') === false && strpos($content, 'ط§ظ„') === false) {
        echo "  File seems clean or already fixed. Skipping.\n";
        continue;
    }

    // Backup original
    copy($filePath, $filePath . '.bak');
    echo "  Backup created at {$filePath}.bak\n";

    // RECOVERY LOGIC:
    // The corruption occurred when UTF-8 bytes were read as Windows-1256 and then saved as UTF-8.
    // To reverse: Convert the UTF-8 string back to Windows-1256 bytes.
    // Those bytes will actually be the original UTF-8 sequence.
    
    // Using iconv to convert from UTF-8 to Windows-1256
    // //IGNORE ensures it doesn't crash on non-convertible chars
    $recovered = iconv('UTF-8', 'Windows-1256//IGNORE', $content);

    if ($recovered === false) {
        echo "  FAILED to recover using iconv.\n";
        continue;
    }

    // Save fixed content
    file_put_contents($filePath, $recovered);
    echo "  Fixed and saved.\n";
}

echo "\nRecovery complete.\n";
?>
