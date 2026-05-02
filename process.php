<?php
$html = file_get_contents('profile-body.html');

$replacements = [
    'class="top-btn close"' => 'class="top-btn close" onclick="layer.closeAll()"',
    '<section class="cover">' => '<section class="cover">' . "\n" . '      <img class="upro-public-cover-image" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:-1" src="pic.png">',
    'متصل الآن <span class="online-dot"></span>' => '<span class="user-st">متصل الآن</span> <i class="stat-s online-dot fa fa-circle" style="font-size:11px;filter:drop-shadow(0 0 4px currentColor);"></i>',
    'class="avatar"' => 'class="avatar u-pic lazy"',
    'class="avatar-status"' => 'class="avatar-status stat-s fa fa-circle" style="display:flex;align-items:center;justify-content:center;font-size:14px;"',
    '<h2>علي</h2>' => '<h2 class="user-name">علي</h2>',
    'class="rank-badge"' => 'class="rank-badge user-pow upro-membership-badge"',
    'class="stars"' => 'class="stars rating-box star"',
    '<strong>0</strong><span>متابعون</span>' => '<strong class="upro-followers-count">0</strong><span>متابعون</span>',
    '<strong>5</strong><span>نقاط</span>' => '<strong class="upro-points-value">5</strong><span>نقاط</span>',
    '<strong>0</strong><span>إعجابات</span>' => '<strong class="ulike">0</strong><span>إعجابات</span><div class="upro-likes-value hidden">0</div>',
    'الهدايا <b>0</b>' => 'الهدايا <b class="upro-gifts-received-count">0</b>',
    'إعجاب الحائط <b class="red">0</b>' => 'إعجاب الحائط <b class="red upro-wall-likes-count">0</b>',
    'يتابع <b>0</b>' => 'يتابع <b class="upro-following-count">0</b>',
    'الذهب <b class="gold">0</b>' => 'الذهب <b class="gold upro-coins-value">0</b>',
    'class="action-btn friend"' => 'class="action-btn friend upro-follow-btn" data-following="false"',
    'class="profile-views"' => 'class="profile-views upro-visitors-container" onclick="openProfileVisitors();"',
    'class="notify-dot"' => 'class="notify-dot upro-visitors-badge hidden"',
    'class="view-count"' => 'class="view-count upro-visitors-total"',
    'class="rank-box"' => 'class="rank-box upro-auto-progress hidden"',
    '<h3>الترقية التالية</h3>' => '<h3 class="upro-auto-progress-heading">الترقية التالية</h3>',
    '<span>نحو ترقية رتبة برونزي</span>' => '<span class="upro-auto-progress-title">نحو ترقية رتبة برونزي</span>',
    'class="percent"' => 'class="percent upro-auto-progress-percent"',
    'class="progress"><span></span>' => 'class="progress"><span class="upro-auto-progress-fill"></span>',
    '<span>الحالي: عضو / 5 نقطة</span>' => '<span class="upro-auto-progress-current">الحالي: عضو / 5 نقطة</span>',
    '<b>المتبقي: 5 نقطة</b>' => '<b class="upro-auto-progress-remaining">المتبقي: 5 نقطة</b>',
    '<button class="action-btn gift">♥ إعجاب</button>' => '<button class="action-btn gift prf ffff">♥ إعجاب</button>',
    '<button class="action-btn">🔔 تنبيه</button>' => '<button class="action-btn prf unot">🔔 تنبيه</button>',
    '<button class="action-btn primary">💬 رسالة</button>' => '<button class="action-btn primary prf upm">💬 رسالة</button>'
];

foreach ($replacements as $search => $replace) {
    $html = str_replace($search, $replace, $html);
}

file_put_contents('profile-body-processed.html', $html);
echo "Processed HTML.";
