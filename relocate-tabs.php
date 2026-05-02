<?php
// Surgical Fix for Tab Placement
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Identify and remove the misplaced tabs container
$tabsMarker = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
$tabsEndMarker = '</div></main>'; // We know where it was closing earlier

// Find the tabs block starting from the end of the current main
$mainEndMarker = '</main>';
$mainEndPos = strpos($indexContent, $mainEndMarker);

if ($mainEndPos !== false) {
    $afterMain = substr($indexContent, $mainEndPos + strlen($mainEndMarker));
    $tabsPos = strpos($afterMain, $tabsMarker);
    
    if ($tabsPos !== false) {
        // Extract the tabs content from after main
        $tabsContent = substr($afterMain, $tabsPos);
        // Clean up the main closing tag if it was captured
        $tabsContent = str_replace('</main>', '', $tabsContent);
        
        // Remove the misplaced tabs from the end of file
        $newAfterMain = substr($afterMain, 0, $tabsPos);
        
        // Inject the tabs content into the correct placeholder
        $placeholder = '<div id="upro-more-view" class="upro-view hidden" style="padding: 10px;"></div>';
        $correctContainer = '<div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">' . $tabsContent . '</div>';
        
        $indexContent = str_replace($placeholder, $correctContainer, $indexContent);
        
        // Final assembly
        $finalContent = substr($indexContent, 0, $mainEndPos + strlen($mainEndMarker)) . $newAfterMain;
        
        file_put_contents($indexFile, $finalContent);
        echo "Successfully relocated tabs into the correct container.\n";
    } else {
        echo "Error: Tabs content not found after main.\n";
    }
}
?>
