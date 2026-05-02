<?php
// Comprehensive Structural Rebuild for Profile Modal
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Repair EJS tags
$indexContent = str_replace('<% -', '<%-', $indexContent);

// 2. Extract Profile Content (from cover section)
$profileContent = "";
if (preg_match('/<section class="cover">.*?<\/section>\s*<\/div>/s', $indexContent, $matches)) {
    $profileContent = $matches[0];
} elseif (preg_match('/<section class="cover">.*?<\/section>.*?<\/section>/s', $indexContent, $matches)) {
    // Fallback search
    $profileContent = $matches[0];
}

// 3. Extract Tabs Content (Screenshot 3 content)
$tabsContent = "";
$tabsMarker = 'overflow-hidden rounded-2xl bg-white shadow-sm';
$pos = strpos($indexContent, $tabsMarker);
if ($pos !== false) {
    // Look back for the opening <div
    $startDiv = strrpos(substr($indexContent, 0, $pos), '<div');
    if ($startDiv !== false) {
        // Find the matching closing main tag to get everything until the end
        $endMain = strpos($indexContent, '</main>', $startDiv);
        if ($endMain !== false) {
            $tabsContent = substr($indexContent, $startDiv, $endMain - $startDiv);
        }
    }
}

// 4. Define One True Header
$oneTrueHeader = '<header class="profile-topbar" style="position: relative;">
                                            <button class="top-btn more" onclick="$(\'#upro-dropdown\').toggle(); event.stopPropagation();"><i class="fa fa-ellipsis-v"></i></button>
                                            
                                            <!-- Dropdown Menu -->
                                            <div id="upro-dropdown" class="upro-dropdown-menu" style="display:none; position:absolute; top:45px; right:16px; background:#fff; border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,0.15); z-index:10000; min-width:160px; overflow:hidden; border:1px solid #f1f5f9; text-align:right;">
                                                <div class="dropdown-item" onclick="switchUproView(\'profile\')" style="padding:12px 16px; cursor:pointer; font-size:14px; border-bottom:1px solid #f1f5f9; color:#1e293b; display:flex; align-items:center; gap:10px; justify-content: flex-end;">ملف المستخدم <i class="fa fa-user" style="color:#6366f1;"></i></div>
                                                <div class="dropdown-item" onclick="switchUproView(\'more\')" style="padding:12px 16px; cursor:pointer; font-size:14px; color:#6366f1; display:flex; align-items:center; gap:10px; justify-content: flex-end;">بيانات أكثر <i class="fa fa-info-circle"></i></div>
                                                <div class="dropdown-item" onclick="switchUproView(\'more\')" style="padding:12px 16px; cursor:pointer; font-size:14px; color:#ef4444; display:flex; align-items:center; gap:10px; justify-content: flex-end;">الإبلاغ عن مستخدم <i class="fa fa-flag"></i></div>
                                            </div>

                                            <h1 class="upro-header-title">ملف المستخدم</h1>
                                            <button class="top-btn close" onclick="$(\'#upro\').modal(\'hide\');"
                                                style="cursor: pointer !important; z-index: 9999 !important;"><i
                                                    class="fa fa-times"></i></button>
                                        </header>';

// 5. Rebuild the entire Main section
$mainStart = '<main class="notadmin profile-modal" dir="rtl">';
$mainEnd = '</main>';

$mainStartPos = strpos($indexContent, $mainStart);
$mainEndPos = strpos($indexContent, $mainEnd, $mainStartPos);

if ($mainStartPos !== false && $mainEndPos !== false) {
    $before = substr($indexContent, 0, $mainStartPos);
    $after = substr($indexContent, $mainEndPos + strlen($mainEnd));
    
    $newMainBody = $mainStart . "\n" . $oneTrueHeader . "\n";
    $newMainBody .= '                                        <div id="upro-profile-view" class="upro-view">' . $profileContent . '</div>' . "\n";
    $newMainBody .= '                                        <div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">' . $tabsContent . '</div>' . "\n";
    $newMainBody .= $mainEnd;
    
    file_put_contents($indexFile, $before . $newMainBody . $after);
    echo "Successfully performed a total rebuild of the profile modal structure.\n";
} else {
    echo "Error: Main tags not found for rebuild.\n";
}
?>
