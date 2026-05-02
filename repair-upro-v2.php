<?php
// More Robust Structural Repair for Profile Modal
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Repair EJS tags
$indexContent = str_replace('<% -', '<%-', $indexContent);

// 2. Clean up duplicate headers (surgical removal)
$headerPattern = '/<header class="profile-topbar".*?<\/header>/s';
$indexContent = preg_replace($headerPattern, '', $indexContent);

// 3. Define the One True Header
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

// 4. Inject the header and setup the views
// We will target the main start and split content there
$mainStart = '<main class="notadmin profile-modal" dir="rtl">';
$parts = explode($mainStart, $indexContent);

if (count($parts) > 1) {
    $beforeMain = $parts[0];
    $mainContent = $parts[1];
    
    // Split the rest of the file into main body and what follows
    $mainEndParts = explode('</main>', $mainContent, 2);
    if (count($mainEndParts) < 2) {
        // Try with space just in case
        $mainEndParts = explode('</main >', $mainContent, 2);
    }
    
    if (count($mainEndParts) >= 2) {
        $body = $mainEndParts[0];
        $afterMain = $mainEndParts[1];
        
        // Find where the tabs section starts
        $tabsStartMarker = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
        $bodyParts = explode($tabsStartMarker, $body, 2);
        
        if (count($bodyParts) >= 2) {
            $profileContent = $bodyParts[0];
            $tabsContent = $tabsStartMarker . $bodyParts[1];
            
            // Rebuild
            $newContent = $beforeMain . $mainStart . "\n" . $oneTrueHeader . "\n";
            $newContent .= '                                        <div id="upro-profile-view" class="upro-view">' . $profileContent . '</div>' . "\n";
            $newContent .= '                                        <div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">' . $tabsContent . '</div>' . "\n";
            $newContent .= '</main>' . $afterMain;
            
            file_put_contents($indexFile, $newContent);
            echo "Successfully repaired structure using explode method.\n";
        } else {
            echo "Error: Tabs marker not found.\n";
        }
    } else {
        echo "Error: Closing main tag not found.\n";
    }
} else {
    echo "Error: Opening main tag not found.\n";
}
?>
