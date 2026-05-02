<?php
// Implementation of Header Dropdown and View Switching
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Fix EJS tags first
$indexContent = str_replace('<% -', '<%-', $indexContent);

// 2. Add Dropdown Menu and More Info View Container
$dropdownAndMoreView = '
                                        <header class="profile-topbar" style="position: relative;">
                                            <button class="top-btn more" onclick="$(\'#upro-dropdown\').toggle(); event.stopPropagation();"><i class="fa fa-ellipsis-v"></i></button>
                                            
                                            <!-- Dropdown Menu -->
                                            <div id="upro-dropdown" class="upro-dropdown-menu" style="display:none; position:absolute; top:45px; right:16px; background:#fff; border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,0.15); z-index:10000; min-width:160px; overflow:hidden; border:1px solid #f1f5f9;">
                                                <div class="dropdown-item" onclick="switchUproView(\'profile\')" style="padding:12px 16px; cursor:pointer; font-size:14px; border-bottom:1px solid #f1f5f9; color:#1e293b; display:flex; align-items:center; gap:10px;"><i class="fa fa-user" style="color:#6366f1;"></i> ملف المستخدم</div>
                                                <div class="dropdown-item" onclick="switchUproView(\'more\')" style="padding:12px 16px; cursor:pointer; font-size:14px; color:#ef4444; display:flex; align-items:center; gap:10px;"><i class="fa fa-flag"></i> الإبلاغ عن مستخدم</div>
                                            </div>

                                            <h1 class="upro-header-title">ملف المستخدم</h1>
                                            <button class="top-btn close" onclick="$(\'#upro\').modal(\'hide\');"
                                                style="cursor: pointer !important; z-index: 9999 !important;"><i
                                                    class="fa fa-times"></i></button>
                                        </header>

                                        <!-- More Info / Report View -->
                                        <div id="upro-more-view" class="upro-view hidden" style="padding: 20px;">
                                            <div class="overflow-hidden rounded-2xl bg-white shadow-sm" style="border:1px solid #f1f5f9; padding:20px;">
                                                <h3 style="margin-top:0; color:#1e293b; font-size:18px;">نظام الإبلاغ والبيانات</h3>
                                                <p style="color:#64748b; font-size:14px;">يمكنك هنا الإبلاغ عن محتوى غير لائق أو طلب بيانات إضافية حول هذا المستخدم.</p>
                                                
                                                <div class="report-options" style="margin-top:20px; display:flex; flex-direction:column; gap:10px;">
                                                    <button class="prf unot" style="width:100%; justify-content:center; padding:12px; border-radius:10px;">تحرش أو مضايقة</button>
                                                    <button class="prf unot" style="width:100%; justify-content:center; padding:12px; border-radius:10px;">انتحال شخصية</button>
                                                    <button class="prf unot" style="width:100%; justify-content:center; padding:12px; border-radius:10px;">محتوى غير لائق</button>
                                                    
                                                    <button class="action-btn" onclick="switchUproView(\'profile\')" style="margin-top:10px; background:#f1f5f9 !important; color:#64748b !important; border:none !important;">العودة لملف المستخدم</button>
                                                </div>
                                            </div>
                                        </div>
';

// Wrap existing sections (cover to end of main) in a profile view div
$indexContent = str_replace('<header class="profile-topbar">', '<!-- Start Profile Header Placeholder -->', $indexContent);
$indexContent = str_replace('</header>', '<!-- End Header -->', $indexContent);

// This is tricky due to multiple headers. I will use a more specific target.
// I will target the header inside <main class="notadmin profile-modal" dir="rtl">
$targetHeader = '/<main class="notadmin profile-modal" dir="rtl">\s*<header class="profile-topbar">.*?<\/header>/s';
$indexContent = preg_replace($targetHeader, '<main class="notadmin profile-modal" dir="rtl">' . $dropdownAndMoreView, $indexContent);

// Add the wrapper start after the header
$indexContent = str_replace('</header>' . "\n" . '                                        <!-- More Info / Report View -->', '</header>' . "\n" . '                                        <div id="upro-profile-view" class="upro-view">', $indexContent);

// Add the wrapper end before </main>
$indexContent = str_replace('</main>', '</div></main>', $indexContent);

// Add CSS for dropdown items hover
$extraCss = '
                                        .dropdown-item:hover {
                                            background: #f8fafc;
                                        }
                                        .upro-view.hidden {
                                            display: none !important;
                                        }';

if (strpos($indexContent, '.dropdown-item:hover') === false) {
    $indexContent = str_replace('</style>', $extraCss . "\n                                    </style>", $indexContent);
}

file_put_contents($indexFile, $indexContent);

// 3. Update app-users.js with switchUproView function
$appUsersFile = 'public/js/app-users.js';
$appUsersContent = file_get_contents($appUsersFile);

$jsFunctions = '
function switchUproView(viewName) {
    $("#upro-dropdown").hide();
    if (viewName === "more") {
        $("#upro-profile-view").addClass("hidden");
        $("#upro-more-view").removeClass("hidden");
        $(".upro-header-title").text("الإبلاغ عن مستخدم");
    } else {
        $("#upro-profile-view").removeClass("hidden");
        $("#upro-more-view").addClass("hidden");
        $(".upro-header-title").text("ملف المستخدم");
    }
}

$(document).on("click", function(e) {
    if (!$(e.target).closest(".top-btn.more").length) {
        $("#upro-dropdown").hide();
    }
});
';

if (strpos($appUsersContent, 'function switchUproView') === false) {
    $appUsersContent .= "\n\n" . $jsFunctions;
}

// Reset view to profile whenever upro is called
$appUsersContent = str_replace('function upro(id) {', 'function upro(id) { switchUproView("profile"); ', $appUsersContent);

file_put_contents($appUsersFile, $appUsersContent);

echo "Dropdown menu and view switching implemented.\n";
?>
