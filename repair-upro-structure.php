<?php
// Final Structural Repair for Profile Modal Views
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Repair EJS tags
$indexContent = str_replace('<% -', '<%-', $indexContent);

// 2. Clear previous messy attempts at wrapping
// Remove the forced close of main I added
$indexContent = str_replace('</div></main>', '</main>', $indexContent);
$indexContent = str_replace('<!-- Start Profile Header Placeholder -->', '', $indexContent);
$indexContent = str_replace('<!-- End Header -->', '', $indexContent);

// 3. Define the New Header (Single Version)
$newHeader = '<header class="profile-topbar" style="position: relative;">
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

// 4. Find and replace the entire main block structure
// This will reset everything to a clean state with two views
$mainStart = '<main class="notadmin profile-modal" dir="rtl">';
$pos = strpos($indexContent, $mainStart);
if ($pos !== false) {
    // Keep everything before <main>
    $beforeMain = substr($indexContent, 0, $pos);
    $afterMainStart = substr($indexContent, $pos + strlen($mainStart));
    
    // Find the end of profile view (where tabs start)
    $tabsStart = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
    $tabsPos = strpos($afterMainStart, $tabsStart);
    
    if ($tabsPos !== false) {
        $profileContent = substr($afterMainStart, 0, $tabsPos);
        // Find where the tabs section ends (it goes until the end of the modal content basically)
        $remaining = substr($afterMainStart, $tabsPos);
        
        // Find where </main> is in the remaining part
        $mainEndPos = strpos($remaining, '</main>');
        if ($mainEndPos !== false) {
            $tabsContent = substr($remaining, 0, $mainEndPos);
            $afterMain = substr($remaining, $mainEndPos);
            
            // Reconstruct the file with the two views properly wrapped inside ONE main
            $newContent = $beforeMain . $mainStart . "\n" . $newHeader . "\n";
            $newContent .= '                                        <div id="upro-profile-view" class="upro-view">' . $profileContent . '</div>' . "\n";
            $newContent .= '                                        <div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">' . $tabsContent . '</div>' . "\n";
            $newContent .= $afterMain;
            
            file_put_contents($indexFile, $newContent);
            echo "Successfully restructured Profile Modal into dual-view system.\n";
        } else {
            echo "Error: Could not find </main> end tag.\n";
        }
    } else {
        echo "Error: Could not find tabs container start.\n";
    }
} else {
    echo "Error: Could not find <main> start tag.\n";
}
?>
