<?php
// Surgical Swap and Merge for Profile Modal
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Repair EJS tags
$indexContent = str_replace('<% -', '<%-', $indexContent);

// 2. Identify the sections
$moreViewStart = '<div id="upro-more-view" class="upro-view hidden" style="padding: 20px;">';
$moreViewEnd = '</div>' . "\n" . '                                        ' . "\n" . '                                        <div id="upro-profile-view" class="upro-view">';

$tabsStart = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
$mainEnd = '</main>';

// Extract the REAL tabs content (from 6901 area)
$parts = explode($tabsStart, $indexContent);
if (count($parts) > 1) {
    $afterTabs = $parts[count($parts)-1];
    $tabsEndPos = strpos($afterTabs, $mainEnd);
    if ($tabsEndPos !== false) {
        $realTabsContent = $tabsStart . substr($afterTabs, 0, $tabsEndPos);
        
        // Remove the old tabs from the end
        $indexContent = str_replace($realTabsContent, '', $indexContent);
        
        // Replace the placeholder with real tabs
        $placeholderPattern = '/<div id="upro-more-view".*?<\/div>\s*<div id="upro-profile-view" class="upro-view">/s';
        $newViewStructure = '<div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">' . $realTabsContent . '</div>' . "\n" . '                                        <div id="upro-profile-view" class="upro-view">';
        
        $indexContent = preg_replace($placeholderPattern, $newViewStructure, $indexContent);
        
        // Final Cleanup of duplicated headers
        $indexContent = str_replace('<!-- Start Profile Header Placeholder -->', '', $indexContent);
        $indexContent = str_replace('<!-- End Header -->', '', $indexContent);
        
        // Remove any extra buttons/titles that might have stayed
        $indexContent = preg_replace('/<button class="top-btn more"><i class="fa fa-ellipsis-v"><\/i><\/button>\s*<h1>ملف المستخدم<\/h1>/', '', $indexContent);
        
        file_put_contents($indexFile, $indexContent);
        echo "Final surgical relocation of tabs completed successfully.\n";
    }
}
?>
