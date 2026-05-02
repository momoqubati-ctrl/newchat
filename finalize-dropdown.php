<?php
// Surgical fix for Header Dropdown and View Switching
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Fix the header and views structure properly
$mainStart = '<main class="notadmin profile-modal" dir="rtl">';
$newHeaderAndViews = '<main class="notadmin profile-modal" dir="rtl">
                                        <header class="profile-topbar" style="position: relative;">
                                            <button class="top-btn more" onclick="$(\'#upro-dropdown\').toggle(); event.stopPropagation();"><i class="fa fa-ellipsis-v"></i></button>
                                            
                                            <!-- Dropdown Menu -->
                                            <div id="upro-dropdown" class="upro-dropdown-menu" style="display:none; position:absolute; top:45px; right:16px; background:#fff; border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,0.15); z-index:10000; min-width:160px; overflow:hidden; border:1px solid #f1f5f9; text-align:right;">
                                                <div class="dropdown-item" onclick="switchUproView(\'profile\')" style="padding:12px 16px; cursor:pointer; font-size:14px; border-bottom:1px solid #f1f5f9; color:#1e293b; display:flex; align-items:center; gap:10px; justify-content: flex-end;">ملف المستخدم <i class="fa fa-user" style="color:#6366f1;"></i></div>
                                                <div class="dropdown-item" onclick="switchUproView(\'more\')" style="padding:12px 16px; cursor:pointer; font-size:14px; color:#ef4444; display:flex; align-items:center; gap:10px; justify-content: flex-end;">الإبلاغ عن مستخدم <i class="fa fa-flag"></i></div>
                                            </div>

                                            <h1 class="upro-header-title">ملف المستخدم</h1>
                                            <button class="top-btn close" onclick="$(\'#upro\').modal(\'hide\');"
                                                style="cursor: pointer !important; z-index: 9999 !important;"><i
                                                    class="fa fa-times"></i></button>
                                        </header>

                                        <!-- More Info / Report View -->
                                        <div id="upro-more-view" class="upro-view hidden" style="padding: 20px;">
                                            <div class="overflow-hidden rounded-2xl bg-white shadow-sm" style="border:1px solid #f1f5f9; padding:20px;">
                                                <h3 style="margin-top:0; color:#1e293b; font-size:18px; text-align:center;">نظام الإبلاغ والبيانات</h3>
                                                <p style="color:#64748b; font-size:14px; text-align:center;">يمكنك هنا الإبلاغ عن محتوى غير لائق أو طلب بيانات إضافية حول هذا المستخدم.</p>
                                                
                                                <div class="report-options" style="margin-top:20px; display:flex; flex-direction:column; gap:10px;">
                                                    <button class="prf unot" style="width:100%; justify-content:center; padding:12px; border-radius:10px;">تحرش أو مضايقة</button>
                                                    <button class="prf unot" style="width:100%; justify-content:center; padding:12px; border-radius:10px;">انتحال شخصية</button>
                                                    <button class="prf unot" style="width:100%; justify-content:center; padding:12px; border-radius:10px;">محتوى غير لائق</button>
                                                    
                                                    <button class="action-btn" onclick="switchUproView(\'profile\')" style="margin-top:10px; background:#f1f5f9 !important; color:#64748b !important; border:none !important; width:100%;">العودة لملف المستخدم</button>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div id="upro-profile-view" class="upro-view">';

// Find the whole header block and replace it
$pattern = '/<header class="profile-topbar">.*?<\/header>/s';
if (preg_match($pattern, $indexContent)) {
    $indexContent = preg_replace($pattern, $newHeaderAndViews, $indexContent);
    // Remove the Placeholder comments I added in previous attempt
    $indexContent = str_replace('<!-- Start Profile Header Placeholder -->', '', $indexContent);
    $indexContent = str_replace('<!-- End Header -->', '', $indexContent);
} else {
    // If pattern fails, use surgical string replace
    $indexContent = str_replace($mainStart, $newHeaderAndViews, $indexContent);
}

// Ensure </div></main> at the end
if (strpos($indexContent, '</div></main>') === false) {
    $indexContent = str_replace('</main>', '</div></main>', $indexContent);
}

file_put_contents($indexFile, $indexContent);

echo "Final header and view switching polish applied.\n";
?>
