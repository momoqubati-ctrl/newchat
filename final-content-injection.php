<?php
// Final Content Injection for Profile Modal
$indexFile = 'public/index.ejs';
$indexContent = file_get_contents($indexFile);

// 1. Recover Profile Content
$profileContent = '
        <section class="cover">
            <img class="upro-public-cover-image" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;" src="pic.png">
            <div style="position:absolute;top:0;left:0;width:100%;height:100%;background:linear-gradient(to bottom, rgba(0, 0, 0, .05), rgba(0, 0, 0, .52));pointer-events:none;"></div>
            <div class="online-pill"><span class="user-st">متصل الآن</span> <i class="stat-s online-dot fa fa-circle" style="font-size:11px;filter:drop-shadow(0 0 4px currentColor);"></i></div>
        </section>
        <section class="identity-panel">
            <div class="avatar-wrap">
                <div class="avatar u-pic lazy" style="background-image: url(\'pic.png\'); background-size: cover; background-position: center; border: 5px solid #fff; border-radius: 50%;"></div>
                <span class="avatar-status stat-s fa fa-circle" style="display:flex;align-items:center;justify-content:center;font-size:14px;"></span>
            </div>
            <div class="user-info">
                <div class="name-row">
                    <h2 class="user-name">علي</h2>
                    <span class="verified upro-verified-badge hidden">✓</span>
                    <div class="rank-badge user-pow upro-membership-badge">👑 برونزي</div>
                    <span class="stars rating-box star"><span class="active">★</span><span class="active">★</span>★★★</span>
                </div>
                <div class="u-msg">لست نصاً يمكن ازالة انا الفكرة </div>
            </div>
            <footer class="footer-actions">
                <button class="action-btn gift prf ffff">♥ إعجاب</button>
                <button class="action-btn prf unot">🔔 تنبيه</button>
                <button class="action-btn upro-follow-btn prf">👥 متابعة</button>
                <button class="action-btn primary prf upm">💬 رسالة</button>
            </footer>
        </section>
        <section class="main-stats">
            <div class="stat-card">
                <div class="stat-icon">👥</div>
                <div class="stat-data"><strong class="upro-followers-count">0</strong><span>متابعون</span></div>
            </div>
            <div class="stat-card points">
                <div class="stat-icon">⭐</div>
                <div class="stat-data"><strong class="upro-points-value">5</strong><span>نقاط</span></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon" style="background:#ffe8ef;color:#ff3f6c">♥</div>
                <div class="stat-data"><strong class="ulike">0</strong><span>إعجابات</span><div class="upro-likes-value hidden">0</div></div>
            </div>
        </section>
        <section class="mini-stats">
            <div class="mini-stat">الهدايا <b class="upro-gifts-received-count">0</b></div>
            <div class="mini-stat">إعجاب الحائط <b class="red upro-wall-likes-count">0</b></div>
            <div class="mini-stat">يتابع <b class="upro-following-count">0</b></div>
            <div class="mini-stat">الذهب <b class="gold upro-coins-value">0</b></div>
        </section>
        <div class="profile-views upro-visitors-container" onclick="openProfileVisitors();">
            <span class="notify-dot upro-visitors-badge hidden">2</span> مشاهدات البروفايل 👁 <span class="view-count upro-visitors-total">2</span>
        </div>
        <section class="rank-box upro-auto-progress hidden">
            <div class="rank-visual"><div class="big-medal upro-auto-progress-medal">🏅</div><span>برونزي</span></div>
            <div class="rank-content">
                <h3 class="upro-auto-progress-heading">الترقية التالية</h3>
                <div class="rank-meta"><span class="upro-auto-progress-title">نحو ترقية رتبة برونزي</span><span class="percent upro-auto-progress-percent">50%</span></div>
                <div class="progress"><span class="upro-auto-progress-fill"></span></div>
                <p class="rank-note"><span class="upro-auto-progress-current">الحالي: عضو / 5 نقطة</span> <b class="upro-auto-progress-remaining">المتبقي: 5 نقطة</b></p>
            </div>
        </section>
        <div class="section-title"><div class="title-side">الإنجازات 🏆</div><a href="#">عرض كل الإنجازات</a></div>
        <section class="achievements">
            <article class="achievement-card"><span class="ach-bubble">100</span><div class="ach-icon">💬</div><h4>محادث نشط</h4><p>أرسلت 100 رسالة</p></article>
            <article class="achievement-card"><span class="ach-bubble">500</span><div class="ach-icon">👍</div><h4>مثير للإعجاب</h4><p>حصلت على 500 إعجاب</p></article>
            <article class="achievement-card"><span class="ach-bubble">7</span><div class="ach-icon">🔥</div><h4>أسبوع نشط</h4><p>نشط لمدة 7 أيام</p></article>
        </section>
        <div class="section-title"><div class="title-side">الشارات <span class="purple-dot"></span></div></div>
        <section class="badges-row">
            <div class="badge-hex" style="background:linear-gradient(135deg,#7c3aed,#5b21b6)">✦</div>
            <div class="badge-hex" style="background:linear-gradient(135deg,#2563eb,#1d4ed8)">◆</div>
            <div class="badge-hex" style="background:linear-gradient(135deg,#92400e,#b45309)">✦</div>
            <div class="badge-hex add">+</div>
        </section>';

// 2. Inject into the empty placeholder
$placeholder = '<div id="upro-profile-view" class="upro-view">' . "\n" . '        ' . "\n" . '    </div>';
$indexContent = str_replace($placeholder, '<div id="upro-profile-view" class="upro-view">' . $profileContent . '</div>', $indexContent);

file_put_contents($indexFile, $indexContent);
echo "Profile content successfully re-injected.\n";
?>
