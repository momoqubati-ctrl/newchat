<?php
// Emergency Recovery and Tab Relocation
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Identify the misplaced content inside upro-more-view
$startMarker = '<div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">';
$endMarker = '</div></main>';

$startPos = strpos($indexContent, $startMarker);
if ($startPos !== false) {
    $contentInside = substr($indexContent, $startPos + strlen($startMarker));
    
    // The content inside now contains the tabs AND the rest of the file
    // We need to find where the tabs end. The tabs end with a </div> (the one for overflow-hidden)
    // But there might be many </div>. Let's look for the script tags which usually follow.
    $scriptStart = '<script';
    $scriptPos = strpos($contentInside, $scriptStart);
    
    if ($scriptPos !== false) {
        $realTabsContent = substr($contentInside, 0, $scriptPos);
        $restOfFile = substr($contentInside, $scriptPos);
        
        // Clean up the realTabsContent from any stray </div> that belong to the container we're building
        // It should end with its own closing divs.
        
        // Reconstruct
        $beforeView = substr($indexContent, 0, $startPos);
        
        $newView = $startMarker . $realTabsContent . '</div>';
        $newMainEnd = '</main>';
        
        $finalContent = $beforeView . $newView . "\n" . $newMainEnd . "\n" . $restOfFile;
        
        file_put_contents($indexFile, $finalContent);
        echo "Successfully recovered file structure and isolated tabs content.\n";
    } else {
        echo "Error: Could not find script start in misplaced content.\n";
    }
} else {
    echo "Error: upro-more-view marker not found.\n";
}
?>
