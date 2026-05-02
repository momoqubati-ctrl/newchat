<?php
// Precision Structural Fix for Profile Modal
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Final cleanup of any lingering duplicate headers or views
$indexContent = preg_replace('/<!-- Start Profile Header Placeholder -->.*?<!-- End Header -->/s', '', $indexContent);

// 2. Locate the real Tabs content (from Screenshot 3)
$tabsContent = "";
$tabsPattern = '/<div class="overflow-hidden rounded-2xl bg-white shadow-sm">.*?<\/main>/s';
if (preg_match($tabsPattern, $indexContent, $matches)) {
    $tabsContent = $matches[0];
    // Strip the closing main tag from tabs content
    $tabsContent = str_replace('</main>', '', $tabsContent);
}

// 3. Define the Clean Dual-View Structure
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

// 4. Rebuild the Main body with the REAL tabs content
$mainStart = '<main class="notadmin profile-modal" dir="rtl">';
$parts = explode($mainStart, $indexContent);

if (count($parts) > 1) {
    $beforeMain = $parts[0];
    // Find the current profile content (from cover to badges-row)
    $profilePattern = '/<section class="cover">.*?<\/section>\s*<\/div>/s';
    preg_match($profilePattern, $indexContent, $pMatches);
    $realProfileContent = !empty($pMatches[0]) ? $pMatches[0] : "";

    $rebuiltMain = $mainStart . "\n" . $newHeader . "\n";
    $rebuiltMain .= '                                        <div id="upro-profile-view" class="upro-view">' . $realProfileContent . '</div>' . "\n";
    $rebuiltMain .= '                                        <div id="upro-more-view" class="upro-view hidden" style="padding: 10px;">' . $tabsContent . '</div>' . "\n";
    $rebuiltMain .= '</main>';
    
    // Replace the entire old main section with our rebuilt one
    $fullMainPattern = '/<main class="notadmin profile-modal" dir="rtl">.*?<\/main>/s';
    $indexContent = preg_replace($fullMainPattern, $rebuiltMain, $indexContent);
    
    file_put_contents($indexFile, $indexContent);
    echo "Finalized precision rebuild of Profile Modal structure.\n";
}
?>
