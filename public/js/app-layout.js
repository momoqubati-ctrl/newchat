(function () {
    var refreshOnlineRequestSeq = 0;
    var refreshOnlineTimer = null;
    var initialOnlineHydrated = false;
    var loginOnlineRenderToken = 0;
    var LOGIN_ONLINE_RENDER_BATCH = 12;
    var loginOnlineRootCache = null;
    var loginOnlineTemplateSource = "";
    var loginOnlineTemplateNode = null;
    var lastLoginOnlinePayloadSignature = "";
    var loginOnlineCardCache = Object.create(null);
    var loginOnlineCardPartsCache = Object.create(null);
    var loginOnlineUserSignatureCache = Object.create(null);
    function getLoginOnlineRoot() {
        if (loginOnlineRootCache && loginOnlineRootCache.length) {
            return loginOnlineRootCache;
        }
        loginOnlineRootCache = $(".lonline");
        return loginOnlineRootCache;
    }
    function getLoginOnlineTemplateNode() {
        var templateHtml = String($("#uhtml").html() || "");
        if (!templateHtml) {
            return null;
        }
        if (loginOnlineTemplateNode && loginOnlineTemplateSource === templateHtml) {
            return loginOnlineTemplateNode;
        }
        var shell = document.createElement("div");
        shell.innerHTML = templateHtml.trim();
        loginOnlineTemplateSource = templateHtml;
        loginOnlineTemplateNode = shell.firstElementChild || null;
        return loginOnlineTemplateNode;
    }
    function createLoginOnlineCardElement() {
        var templateNode = getLoginOnlineTemplateNode();
        var card = null;
        if (templateNode) {
            card = $(templateNode.cloneNode(true));
        } else {
            card = $($("#uhtml").html());
        }
        if (typeof window.__appApplyVirtualListCardHint === "function") {
            window.__appApplyVirtualListCardHint(card, "presence-login");
        }
        return card;
    }
    function getLoginOnlineCardParts(card) {
        var topicEl = card.find(".u-topic");
        return {
            card: card,
            theme: card.find(".u-them"),
            cover: card.find(".u-cover"),
            pic: card.find(".u-pic"),
            status: card.find(".ustat"),
            icon: card.find(".u-ico"),
            msg: card.find(".u-msg"),
            flag: card.find(".co"),
            muted: card.find(".muted"),
            muteds: card.find(".muteds"),
            hash: card.find(".uhash"),
            topic: topicEl,
            body: card.find(".nek"),
            topicWrap: card.find(".nek > .fl:first-child").first(),
            handle: card.find(".u-handle"),
            youtube: card.find(".u-yt"),
            bottomTools: card.find(".u-bottom-tools"),
            subline: card.find(".u-subline").first()
        };
    }
    function getLoginOnlineCard(userId) {
        var safeId = String(userId || "").trim();
        if (!safeId) {
            return null;
        }
        var cachedCard = loginOnlineCardCache[safeId];
        if (cachedCard && cachedCard.length && cachedCard[0]) {
            return cachedCard;
        }
        delete loginOnlineCardCache[safeId];
        delete loginOnlineCardPartsCache[safeId];
        delete loginOnlineUserSignatureCache[safeId];
        return null;
    }
    function setLoginOnlineCard(userId, card, parts, signature) {
        var safeId = String(userId || "").trim();
        if (!safeId || !card || !card.length) {
            return;
        }
        loginOnlineCardCache[safeId] = card;
        loginOnlineCardPartsCache[safeId] = parts || null;
        loginOnlineUserSignatureCache[safeId] = String(signature || "");
    }
    function clearLoginOnlineCardCache(userId, removeNode) {
        var safeId = String(userId || "").trim();
        if (!safeId) {
            return;
        }
        if (removeNode !== false) {
            var cachedCard = loginOnlineCardCache[safeId];
            if (cachedCard && cachedCard.length) {
                cachedCard.remove();
            }
        }
        delete loginOnlineCardCache[safeId];
        delete loginOnlineCardPartsCache[safeId];
        delete loginOnlineUserSignatureCache[safeId];
    }
    function getBlockedRevisionToken() {
        return parseInt(window.__blockedRevision, 10) || 0;
    }
    function buildLoginOnlineUserSignature(user) {
        if (!user || !user.id) {
            return "";
        }
        return [
            String(user.id || ""),
            String(user.lid || ""),
            String(user.topic || ""),
            String(user.msg || ""),
            String(user.pic || ""),
            String(user.bg || ""),
            String(user.gcol || ""),
            String(user.ucol || ""),
            String(user.co || ""),
            String(user.power || ""),
            String(user.stat || ""),
            user.offline === true ? "1" : "0",
            user.s ? "1" : "0",
            user.meiut ? "1" : "0",
            String(user.ico || ""),
            String(user.gift_ico || ""),
            String(user.documentationc || ""),
            String(user.documents || ""),
            String(user.verified || ""),
            String(user.yp || ""),
            String(user.them || ""),
            String(user.cover || ""),
            String(user.site_badge_id || ""),
            String(typeof user.site_badge === "string" ? user.site_badge : JSON.stringify(user.site_badge || {})),
            ismuted(user) ? "1" : "0"
        ].join("\u001f");
    }
    function buildLoginOnlinePayloadSignature(list, onlineCount) {
        var parts = [
            String(parseInt(onlineCount, 10) || 0),
            String(getBlockedRevisionToken())
        ];
        for (var i = 0; i < list.length; i++) {
            parts.push(buildLoginOnlineUserSignature(list[i]));
        }
        return parts.join("|");
    }
    function normalizeLoginOnlineText(value) {
        return String(value || "").replace(/\s+/g, " ").trim();
    }
    function normalizeLoginOnlineHandle(value) {
        var safe = normalizeLoginOnlineText(value).replace(/\s+/g, "");
        return safe ? "@" + safe : "";
    }
    function looksLikeCssColor(value) {
        var safe = String(value || "").trim();
        if (!safe) {
            return false;
        }
        return /^(#|rgb|rgba|hsl|hsla)/i.test(safe) || /^[a-z]+$/i.test(safe);
    }
    function getLoginOnlinePlainCardBackground(user) {
        var bg = String(user && (user.gcol || user.bg) || "").trim();
        if (looksLikeCssColor(bg) && bg.toLowerCase() !== "transparent") {
            return bg;
        }
        return "#ffffff";
    }
    function getLoginOnlinePlainCardTextColor(bgColor, fallback) {
        var bg = String(bgColor || "").trim().toLowerCase();
        if (!bg) {
            return String(fallback || "#1f2d3d");
        }
        if (bg === "#ffffff" || bg === "#fff" || bg === "white" || bg.indexOf("255") !== -1) {
            return "#1f2d3d";
        }
        return "#ffffff";
    }
    function applyLoginOnlineProfileSong(parts, user) {
        var youtubeEl = parts && parts.youtube;
        var bottomToolsEl = parts && parts.bottomTools;
        if (!youtubeEl || !youtubeEl.length || !bottomToolsEl || !bottomToolsEl.length || !user) {
            return;
        }
        var hasSong = false;
        if (typeof getUserProfileSongEmbedUrl === "function") {
            hasSong = !!getUserProfileSongEmbedUrl(user.yp || "");
        }
        if (hasSong && typeof openProfileSongPlayerForUser === "function") {
            youtubeEl.attr("title", "طھط´ط؛ظٹظ„ ط£ط؛ظ†ظٹط© ط§ظ„ط¨ط±ظˆظپط§ظٹظ„");
            if (youtubeEl[0] && youtubeEl[0].style) {
                youtubeEl[0].style.setProperty("display", "inline-flex", "important");
            }
            if (bottomToolsEl[0] && bottomToolsEl[0].style) {
                bottomToolsEl[0].style.setProperty("display", "flex", "important");
            }
            youtubeEl.off("click.loginOnlineSong").on("click.loginOnlineSong", function (ev) {
                return openProfileSongPlayerForUser(user.id, ev);
            });
        } else {
            youtubeEl.removeAttr("title").off("click.loginOnlineSong");
            if (youtubeEl[0] && youtubeEl[0].style) {
                youtubeEl[0].style.setProperty("display", "none", "important");
            }
            if (bottomToolsEl[0] && bottomToolsEl[0].style) {
                bottomToolsEl[0].style.setProperty("display", "none", "important");
            }
        }
    }
    function forceLoginOnlineAvatarCircle(picEl) {
        if (!picEl || !picEl.length) {
            return;
        }
        picEl.each(function () {
            if (!this || !this.style) {
                return;
            }
            this.style.setProperty("border-radius", "999px", "important");
            this.style.setProperty("overflow", "hidden", "important");
            this.style.setProperty("display", "block", "important");
            this.style.setProperty("aspect-ratio", "1 / 1", "important");
            this.style.removeProperty("clip-path");
            this.style.removeProperty("-webkit-clip-path");
            this.style.removeProperty("-webkit-mask-image");
            this.style.removeProperty("mask-image");
            this.style.setProperty("background-clip", "padding-box", "important");
            this.style.setProperty("transform", "translateZ(0)", "important");
            this.style.setProperty("object-fit", "cover", "important");
        });
    }
    function forceLoginOnlineFlagCircle(flagEl) {
        if (!flagEl || !flagEl.length) {
            return;
        }
        flagEl.each(function () {
            if (!this || !this.style) {
                return;
            }
            this.style.setProperty("border-radius", "999px", "important");
            this.style.setProperty("overflow", "hidden", "important");
            this.style.setProperty("display", "block", "important");
            this.style.setProperty("aspect-ratio", "1 / 1", "important");
            this.style.setProperty("object-fit", "cover", "important");
            this.style.setProperty("background-clip", "padding-box", "important");
            this.style.setProperty("transform", "translateZ(0)", "important");
        });
    }
    function setLoginOnlineImportantStyles(target, styles) {
        if (typeof window.setImportantStyles === "function") {
            window.setImportantStyles(target, styles);
            return;
        }
        if (!target || !target.length || !styles) {
            return;
        }
        target.each(function () {
            var el = this;
            if (!el || !el.style) {
                return;
            }
            $.each(styles, function (key, value) {
                var cssName = String(key).replace(/[A-Z]/g, function (m) {
                    return "-" + m.toLowerCase();
                });
                if (value === null || value === undefined || value === "") {
                    el.style.removeProperty(cssName);
                    return;
                }
                el.style.setProperty(cssName, String(value), "important");
            });
        });
    }
    function normalizeLoginOnlineFlag(value) {
        if (value === true || value === 1) {
            return true;
        }
        if (value === false || value === 0 || value == null) {
            return false;
        }
        if (typeof value === "object") {
            if (Object.prototype.hasOwnProperty.call(value, "verified")) {
                return normalizeLoginOnlineFlag(value.verified);
            }
            if (Object.prototype.hasOwnProperty.call(value, "value")) {
                return normalizeLoginOnlineFlag(value.value);
            }
            return false;
        }
        var safe = String(value || "").trim().toLowerCase();
        return safe === "1" || safe === "true" || safe === "yes" || safe === "on" || safe === "verified";
    }
    function isLoginOnlineUserVerified(user) {
        if (!user) {
            return false;
        }
        return normalizeLoginOnlineFlag(user.documentationc) ||
            normalizeLoginOnlineFlag(user.documents) ||
            normalizeLoginOnlineFlag(user.documentation) ||
            normalizeLoginOnlineFlag(user.verified) ||
            normalizeLoginOnlineFlag(user.is_verified) ||
            normalizeLoginOnlineFlag(user.isVerified) ||
            normalizeLoginOnlineFlag(user.verify);
    }
    function ensureLoginOnlineAvatarShell(parts) {
        if (!parts || !parts.theme || !parts.theme.length || !parts.pic || !parts.pic.length) {
            return $();
        }
        var themeEl = parts.theme.first();
        var bodyEl = parts.body && parts.body.length ? parts.body.first() : $();
        var shellEl = themeEl.children(".u-avatar-shell").first();
        if (!shellEl.length) {
            shellEl = $('<span class="u-avatar-shell" aria-hidden="true"></span>');
            if (bodyEl.length) {
                shellEl.insertBefore(bodyEl);
            } else {
                themeEl.prepend(shellEl);
            }
        }
        var statusEl = parts.status && parts.status.length ? parts.status.first() : $();
        var picEl = parts.pic.first();
        var frameEl = themeEl.children(".u-avatar-frame").first();
        var badgeEl = themeEl.children(".u-verified-badge").first();
        if (statusEl.length) {
            shellEl.append(statusEl);
        }
        shellEl.append(picEl);
        if (frameEl.length) {
            shellEl.append(frameEl);
        }
        if (badgeEl.length) {
            shellEl.append(badgeEl);
        }
        setLoginOnlineImportantStyles(shellEl, {
            display: "block",
            position: "relative",
            width: "64px",
            height: "64px",
            "min-width": "64px",
            "min-height": "64px",
            "max-width": "64px",
            "max-height": "64px",
            flex: "0 0 64px",
            margin: "0",
            overflow: "visible",
            "align-self": "center"
        });
        return shellEl;
    }
    function syncLoginOnlineStatusIndicator(parts) {
        if (!parts || !parts.status || !parts.status.length) {
            return;
        }
        ensureLoginOnlineAvatarShell(parts);
        setLoginOnlineImportantStyles(parts.status, {
            display: "block",
            position: "absolute",
            left: "-1px",
            top: "-1px",
            width: "14px",
            height: "14px",
            "min-width": "14px",
            "min-height": "14px",
            margin: "0",
            padding: "1px",
            "border-radius": "999px",
            "background-color": "#fff",
            "box-shadow": "0 2px 8px rgba(15,23,42,0.18)",
            "z-index": "5",
            "object-fit": "contain"
        });
    }
    function syncLoginOnlineVerifiedBadge(parts, user) {
        if (!parts || !parts.theme || !parts.theme.length) {
            return;
        }
        var shellEl = ensureLoginOnlineAvatarShell(parts);
        var hostEl = shellEl && shellEl.length ? shellEl : parts.theme.first();
        var badgeEl = hostEl.children(".u-verified-badge").first();
        if (!isLoginOnlineUserVerified(user)) {
            if (badgeEl.length) {
                badgeEl.remove();
            }
            return;
        }
        if (!badgeEl.length) {
            badgeEl = $('<span class="u-verified-badge" aria-hidden="true"></span>');
            hostEl.append(badgeEl);
        }
        setLoginOnlineImportantStyles(badgeEl, {
            display: "inline-flex",
            position: "absolute",
            left: "47px",
            top: "47px",
            width: "18px",
            height: "18px",
            "min-width": "18px",
            "min-height": "18px",
            "align-items": "center",
            "justify-content": "center",
            "border-radius": "999px",
            background: "linear-gradient(135deg, #3aa3ff 0%, #126bff 100%)",
            border: "2px solid #ffffff",
            "box-shadow": "0 4px 10px rgba(18,107,255,0.28)",
            "pointer-events": "none",
            "z-index": "6",
            transform: "none"
        });
    }
    function syncLoginOnlineAvatarFrame(parts, user) {
        if (!parts || !parts.theme || !parts.theme.length) {
            return;
        }
        var shellEl = ensureLoginOnlineAvatarShell(parts);
        var hostEl = shellEl && shellEl.length ? shellEl : parts.theme.first();
        var frameEl = hostEl.children(".u-avatar-frame").first();
        var frameSrc = String(getcover(user) || "").trim();
        var hasCustomFrame = !!frameSrc && frameSrc !== "cover/undefined";
        var shouldShow = hasCustomFrame;
        if (!shouldShow) {
            if (frameEl.length) {
                frameEl.remove();
            }
            return;
        }
        if (!frameEl.length) {
            frameEl = $('<span class="u-avatar-frame" aria-hidden="true"></span>');
            hostEl.append(frameEl);
        }
        setLoginOnlineImportantStyles(frameEl, {
            display: "block",
            position: "absolute",
            left: "-8px",
            top: "-8px",
            width: "80px",
            height: "80px",
            "min-width": "80px",
            "min-height": "80px",
            "background-image": hasCustomFrame ? 'url("' + frameSrc + '")' : "none",
            "background-repeat": hasCustomFrame ? "no-repeat" : "",
            "background-position": hasCustomFrame ? "center center" : "",
            "background-size": hasCustomFrame ? "contain" : "",
            "pointer-events": "none",
            "z-index": "3"
        });
    }
    var loginOnlineThemeMetricsCache = Object.create(null);
    var loginOnlineThemeMetricsPending = Object.create(null);
    function loadLoginOnlineThemeMetrics(themePath) {
        var safePath = String(themePath || "").trim();
        if (!safePath) {
            return Promise.resolve(null);
        }
        if (loginOnlineThemeMetricsCache[safePath]) {
            return Promise.resolve(loginOnlineThemeMetricsCache[safePath]);
        }
        if (loginOnlineThemeMetricsPending[safePath]) {
            return loginOnlineThemeMetricsPending[safePath];
        }
        loginOnlineThemeMetricsPending[safePath] = new Promise(function (resolve) {
            var img = new Image();
            img.onload = function () {
                var metrics = {
                    width: Math.max(1, parseInt(img.naturalWidth, 10) || 1),
                    height: Math.max(1, parseInt(img.naturalHeight, 10) || 1)
                };
                loginOnlineThemeMetricsCache[safePath] = metrics;
                delete loginOnlineThemeMetricsPending[safePath];
                resolve(metrics);
            };
            img.onerror = function () {
                delete loginOnlineThemeMetricsPending[safePath];
                resolve(null);
            };
            img.src = safePath;
        });
        return loginOnlineThemeMetricsPending[safePath];
    }
    function getLoginOnlineThemeCardHeight(card, themePath) {
        var safePath = String(themePath || "").trim();
        if (!safePath) {
            return 92;
        }
        var metrics = loginOnlineThemeMetricsCache[safePath];
        if (!metrics || !metrics.width || !metrics.height) {
            return 100;
        }
        var parts = getLoginOnlineCardParts(card);
        var themeEl = parts.theme && parts.theme.length ? parts.theme.first() : $();
        var basisWidth = Math.max(
            parseInt(themeEl.outerWidth(), 10) || 0,
            parseInt(card && card.outerWidth ? card.outerWidth() : 0, 10) || 0,
            280
        );
        var scaledHeight = Math.round((basisWidth * metrics.height) / metrics.width);
        return Math.max(100, Math.min(240, scaledHeight));
    }
    function applyLoginOnlineThemeHeight(card, themePath, hasBanner) {
        if (!card || !card.length) {
            return;
        }
        var parts = getLoginOnlineCardParts(card);
        var themeEl = parts.theme;
        if (!themeEl || !themeEl.length) {
            return;
        }
        if (!hasBanner) {
            setLoginOnlineImportantStyles(themeEl, {
                height: ""
            });
            return;
        }
        var safePath = String(themePath || "").trim();
        setLoginOnlineImportantStyles(themeEl, {
            height: "100px"
        });
        loadLoginOnlineThemeMetrics(safePath).then(function () {
            if (!card.length || !document.body.contains(card[0])) {
                return;
            }
            var nextHeight = getLoginOnlineThemeCardHeight(card, safePath);
            setLoginOnlineImportantStyles(themeEl, {
                height: nextHeight + "px"
            });
        }).catch(function () { });
    }
    function syncLoginOnlineBottomTools(parts, user) {
        if (!parts || !parts.bottomTools || !parts.bottomTools.length) {
            return;
        }
        var bottomToolsEl = parts.bottomTools.first();
        var handleEl = parts.handle && parts.handle.length ? parts.handle.first() : $();
        var youtubeEl = parts.youtube && parts.youtube.length ? parts.youtube.first() : $();
        var sublineEl = parts.subline && parts.subline.length ? parts.subline.first() : $();
        var handleText = normalizeLoginOnlineHandle(user && user.topic);
        if (handleEl.length) {
            handleEl.text(handleText);
            if (handleEl.parent()[0] !== bottomToolsEl[0]) {
                bottomToolsEl.append(handleEl);
            }
            setLoginOnlineImportantStyles(handleEl, {
                display: handleText ? "block" : "none",
                flex: "0 1 auto",
                "min-width": "0"
            });
        }
        var hasYoutube = youtubeEl.length && youtubeEl.css("display") !== "none";
        var hasDecor = !!bottomToolsEl.children(".site-badge-inline, .room-owner-badge-inline").length;
        setLoginOnlineImportantStyles(bottomToolsEl, {
            display: (handleText || hasYoutube || hasDecor) ? "flex" : "none",
            "align-items": "center",
            "justify-content": "flex-end",
            gap: "6px",
            width: "100%",
            clear: "none",
            float: "none",
            margin: "0",
            "min-width": "0",
            flex: "1 1 auto",
            "flex-direction": "row",
            overflow: "hidden"
        });
        if (sublineEl.length) {
            setLoginOnlineImportantStyles(sublineEl, {
                display: "flex",
                "align-items": "center",
                "justify-content": "flex-end",
                gap: "6px",
                "margin-top": "-5px",
                "margin-left": "0",
                "min-width": "0",
                "flex-wrap": "nowrap"
            });
        }
    }
    function applyLoginOnlineDecorToTopicWrap(cardEl, user) {
        if (!cardEl || !cardEl.length) {
            return;
        }
        var parts = getLoginOnlineCardParts(cardEl);
        var bottomToolsEl = parts.bottomTools && parts.bottomTools.length ? parts.bottomTools.first() : $();
        if (!bottomToolsEl.length) {
            return;
        }
        if (typeof applyGiftIconToTopicWrap === "function") {
            applyGiftIconToTopicWrap(cardEl, user);
        }
        cardEl.find(".site-badge-inline, .room-owner-badge-inline").remove();
        var ownerBadge = typeof getRoomOwnerBadgeForUser === "function" ? getRoomOwnerBadgeForUser(user) : null;
        var siteBadge = typeof getSiteBadgeForUser === "function" ? getSiteBadgeForUser(user) : null;
        var ownerBadgeEl = ownerBadge && typeof createInlineBadgeElement === "function"
            ? createInlineBadgeElement("room-owner-badge-inline", ownerBadge)
            : $();
        var siteBadgeEl = siteBadge && typeof createInlineBadgeElement === "function"
            ? createInlineBadgeElement("site-badge-inline", siteBadge)
            : $();
        var youtubeEl = parts.youtube && parts.youtube.length ? parts.youtube.first() : $();
        var handleEl = parts.handle && parts.handle.length ? parts.handle.first() : $();
        if (ownerBadgeEl.length) {
            bottomToolsEl.append(ownerBadgeEl);
        }
        if (siteBadgeEl.length) {
            bottomToolsEl.append(siteBadgeEl);
        }
        if (youtubeEl.length) {
            bottomToolsEl.append(youtubeEl);
        }
        if (handleEl.length) {
            bottomToolsEl.append(handleEl);
        }
    }
    function fxi() {
        if (isIphone) {
            $("textarea").on("focus", function () {
                fixI(this);
            });
            $("textarea").on("blur", function () {
                blurI(this);
            });
            document.addEventListener("focusout", function () {
                window.scrollTo(0, 0);
            });
        }
    }
    function fixI(el) {
        if (isIphone == false) {
            return;
        }
        var sv = $(el).position().top - (document.body.scrollHeight - window.innerHeight) - 10;
        if (sv < document.body.scrollHeight + window.innerHeight) { }
        $(document.body).scrollTop(sv);
    }
    function blurI() {
        if (isIphone == false) {
            return;
        }
        $(document.body).scrollTop(0);
    }
    function renderOnlinePayload(d, requestId) {
        if (typeof requestId !== "undefined" && requestId !== null && requestId !== refreshOnlineRequestSeq) {
            return;
        }
        if (typeof d == "string") {
            d = JSON.parse(d);
        }
        var data = d || {};
        var onlineList = $.isArray(data.online) ? data.online : [];
        powers = data.powers || powers;
        onlineList = onlineList.slice().sort(function (a, b) {
            var ar = parseInt((getpower((a && a.power) || {}).rank), 10) || 0;
            var br = parseInt((getpower((b && b.power) || {}).rank), 10) || 0;
            if (ar !== br) {
                return br - ar;
            }
            return String((a && a.topic) || "").localeCompare(String((b && b.topic) || ""));
        });
        var lonline = getLoginOnlineRoot();
        var nextCount = parseInt(data.onlineCount, 10);
        if (isNaN(nextCount)) {
            nextCount = onlineList.length;
        }
        $(".s1").text(nextCount);
        var nextPayloadSignature = buildLoginOnlinePayloadSignature(onlineList, nextCount);
        if (lastLoginOnlinePayloadSignature === nextPayloadSignature && lonline.length && lonline.children().length) {
            return;
        }
        lastLoginOnlinePayloadSignature = nextPayloadSignature;
        loginOnlineRenderToken += 1;
        var renderToken = loginOnlineRenderToken;
        var visibleOnlineList = [];
        var nextCardIds = Object.create(null);
        if (lonline.length && lonline[0]) {
            lonline.empty();
        }
        for (var listIndex = 0; listIndex < onlineList.length; listIndex++) {
            var onlineUser = onlineList[listIndex];
            if (!onlineUser || onlineUser.s == true || !onlineUser.id) {
                continue;
            }
            visibleOnlineList.push(onlineUser);
            nextCardIds[String(onlineUser.id)] = true;
        }
        Object.keys(loginOnlineCardCache).forEach(function (cachedId) {
            if (!Object.prototype.hasOwnProperty.call(nextCardIds, cachedId)) {
                clearLoginOnlineCardCache(cachedId, true);
            }
        });
        function renderLoginOnlineUser(e) {
            if (!e || e.s == true || !e.id) {
                return null;
            }
            var safeId = String(e.id);
            var nextUserSignature = buildLoginOnlineUserSignature(e);
            var cachedCard = getLoginOnlineCard(safeId);
            if (cachedCard && loginOnlineUserSignatureCache[safeId] === nextUserSignature) {
                return cachedCard;
            }
            var uh = createLoginOnlineCardElement();
            var parts = getLoginOnlineCardParts(uh);
            var ico = getico(e);
            var them = getthem(e);
            var cover = getcover(e);
            var stat = "imgs/s" + e.stat + ".png?2";
            if (e.offline === true || parseInt(e.stat, 10) === 3) {
                stat = "imgs/s3.png?2";
            }
            if (e.s) {
                stat = "imgs/s4.png?2";
            }
            if (e.msg == "") {
                e.msg = "..";
            }
            var hasThemeArt = them != "" && them != "them/undefined";
            var hasCoverArt = cover != "" && cover != "cover/undefined";
            var plainCardBackground = getLoginOnlinePlainCardBackground(e);
            var plainCardTextColor = getLoginOnlinePlainCardTextColor(plainCardBackground, e.ucol);
            uh.toggleClass("login-online-card", true);
            uh.toggleClass("login-online-card-has-art", hasThemeArt);
            uh.toggleClass("login-online-card-plain", true);
            uh.toggleClass("login-online-compact", false);
            uh.toggleClass("presence-plain-card", true);
            if (hasThemeArt) {
                setLoginOnlineImportantStyles(parts.theme, {
                    "background-image": 'url("' + them + '")',
                    width: "100%",
                    "background-size": "cover",
                    "background-position": "center center"
                });
            } else {
                setLoginOnlineImportantStyles(parts.theme, {
                    "background-image": "none"
                });
            }
            applyLoginOnlineThemeHeight(uh, them, hasThemeArt);
            parts.cover.removeAttr("src");
            setLoginOnlineImportantStyles(parts.cover, {
                display: "none",
                position: "absolute",
                left: "0px",
                top: "0px",
                width: "0px",
                height: "0px",
                margin: "0"
            });
            parts.status.attr("src", stat);
            syncLoginOnlineStatusIndicator(parts);
            if (e.co == "--" || e.co == null || e.co == "A1" || e.co == "A2" || e.co == "EU") {
                parts.flag.removeAttr("src").hide();
            } else {
                parts.flag.attr("src", "flag/" + (e.co.toLowerCase().replace("il", "ps") || "tn") + ".png").show();
                forceLoginOnlineFlagCircle(parts.flag);
            }
            parts.muted.toggleClass("fa-ban", !!ismuted(e));
            parts.muteds.toggleClass("fa-ban", !!e.meiut);
            if (ico != "") {
                parts.icon.attr("src", ico).show();
            } else {
                parts.icon.removeAttr("src").hide();
            }
            uh.attr("v", getpower(e.power).rank);
            parts.hash.text(e.idreg ? "#" + e.idreg : "").toggle(!!e.idreg);
            uh[0].style.setProperty("--login-card-bg", plainCardBackground);
            uh[0].style.setProperty("--login-card-name-color", plainCardTextColor);
            uh[0].style.setProperty("--login-card-handle-color", plainCardTextColor === "#ffffff" ? "rgba(255,255,255,0.88)" : "#9aa4b2");
            parts.topic.html(e.topic).css({
                "background-color": "transparent",
                color: plainCardTextColor
            });
            parts.msg.html(emo(e.msg));
            var safePicPath = removegifpic(e.pic || "pic.png");
            parts.pic.attr("src", safePicPath);
            parts.pic.css("background-image", 'url("' + safePicPath + '")');
            forceLoginOnlineAvatarCircle(parts.pic);
            syncLoginOnlineAvatarFrame(parts, e);
            syncLoginOnlineVerifiedBadge(parts, e);
            parts.theme.css("background-color", plainCardBackground);
            parts.body.css("padding-right", "");
            applyLoginOnlineProfileSong(parts, e);
            applyLoginOnlineDecorToTopicWrap(uh, e);
            syncLoginOnlineBottomTools(parts, e);
            uh.attr("onclick", "upro('" + e.id + "');");
            if (cachedCard && cachedCard.length) {
                cachedCard.replaceWith(uh);
            }
            setLoginOnlineCard(safeId, uh, parts, nextUserSignature);
            return uh;
        }
        function appendBatch(startIndex) {
            if (renderToken !== loginOnlineRenderToken) {
                return;
            }
            var frag = document.createDocumentFragment();
            var endIndex = Math.min(startIndex + LOGIN_ONLINE_RENDER_BATCH, visibleOnlineList.length);
            for (var i = startIndex; i < endIndex; i++) {
                var card = renderLoginOnlineUser(visibleOnlineList[i]);
                if (card && card.length && card[0]) {
                    frag.appendChild(card[0]);
                }
            }
            if (lonline.length && lonline[0]) {
                lonline[0].appendChild(frag);
            }
            if (endIndex < visibleOnlineList.length) {
                setTimeout(function () {
                    appendBatch(endIndex);
                }, 16);
            }
        }
        appendBatch(0);
    }
    function hydrateInitialOnlinePayload() {
        if (initialOnlineHydrated) {
            return;
        }
        if (!window.INITIAL_ONLINE_PAYLOAD) {
            return;
        }
        initialOnlineHydrated = true;
        renderOnlinePayload(window.INITIAL_ONLINE_PAYLOAD, null);
    }
    function refreshonline() {
        hydrateInitialOnlinePayload();
        refreshOnlineRequestSeq += 1;
        var requestId = refreshOnlineRequestSeq;
        $.ajax({
            url: "getonline",
            method: "GET",
            cache: false,
            timeout: 8000,
            data: { _: Date.now() }
        }).done(function (d) {
            renderOnlinePayload(d, requestId);
        }).always(function () {
            clearTimeout(refreshOnlineTimer);
            refreshOnlineTimer = setTimeout(function () {
                refreshonline();
            }, 10000);
        });
    }
    refreshonline();
    var pendingRoomFeedScrollStateAfterFixSize = null;
    function fixSize(again) {
        var viewportHeight = (window.visualViewport && window.visualViewport.height) ? window.visualViewport.height : $(window).height();
        var roomFeed = $("#d2");
        $(document.documentElement).css("height", viewportHeight - 2 + "px");
        docss();
        startcss();
        var lonline = $(".lonline");
        if (lonline.length > 0) {
            lonline.css("height", viewportHeight - lonline.position().top - 5 + "px");
        }
        $("#dpnl").css("left", $(".dad").width() - ($("#dpnl").width() + 2) + "px").css("height", $("#room").height() - ($("#d0").height() + 2) + "px").css("top", "0px");
        if (again != 1) {
            if (roomFeed.length && typeof window.__appCaptureRoomFeedScrollState === "function") {
                pendingRoomFeedScrollStateAfterFixSize = window.__appCaptureRoomFeedScrollState(roomFeed);
            } else {
                pendingRoomFeedScrollStateAfterFixSize = null;
            }
            setTimeout(function () {
                fixSize(1);
            }, 10);
        } else {
            var scrollState = pendingRoomFeedScrollStateAfterFixSize;
            pendingRoomFeedScrollStateAfterFixSize = null;
            if (!scrollState && roomFeed.length && typeof window.__appCaptureRoomFeedScrollState === "function") {
                scrollState = window.__appCaptureRoomFeedScrollState(roomFeed);
            }
            if (roomFeed.length && roomFeed[0] && scrollState && scrollState.shouldAutoScroll) {
                if (typeof window.__appScrollRoomFeedToLatest === "function") {
                    window.__appScrollRoomFeedToLatest(roomFeed, {
                        immediate: true,
                        force: true
                    });
                } else {
                    roomFeed[0].scrollTop = roomFeed[0].scrollHeight;
                }
            }
        }
    }
    function startcss() {
        $.each($(".tab-pane"), function (i, e) {
            if ($(e).hasClass("active")) {
                $(e).removeClass("hid");
            } else {
                $(e).addClass("hid");
            }
        });
        $('a[data-toggle="tab"]').on("shown.bs.tab", function (e) {
            $($(e.relatedTarget).attr("href")).addClass("hid");
            $($(e.target).attr("href")).removeClass("hid");
        });
    }
    function docss() {
        $.each($(".filw"), function (i, e) {
            var par = $(e).parent();
            var wd = 0;
            $.each(par.children(), function (ii, child) {
                if ($(child).hasClass("filw") || $(child).hasClass("popover") || $(child).css("position") == "absolute") {
                    return;
                }
                wd += $(child).outerWidth(true);
            });
            $(e).css("width", par.width() - wd - 12 + "px");
        });
        $.each($(".filh"), function (i, e) {
            var par = $(e).parent();
            var wd = 0;
            $.each(par.children(), function (ii, child) {
                if ($(child).hasClass("filh") || $(child).css("position") == "absolute") {
                    return;
                }
                wd += $(child).outerHeight(true);
            });
            $(e).css("height", par.height() - wd - 1 + "px");
        });
    }
    function pickedemo(e) {
        e = $(e);
        var ei = e.attr("title");
        var par = $(e.attr("eid"));
        par.parent().find(".tbox").val($(par).parent().find(".tbox").val() + " ظپ" + ei);
        par.popover("hide").blur();
    }
    function pickedgift(e) {
        e = $(e);
        if (!e.attr("data-file")) {
            e = e.closest("[data-file]");
        }
        var file = e.attr("data-file") || "";
        var coin = Math.max(1, parseInt(e.attr("data-coin"), 10) || 1);
        var quantity = Math.max(1, parseInt(e.attr("data-quantity"), 10) || 1);
        var source = String(e.attr("data-gift-source") || e.attr("data-source") || "room").trim().toLowerCase();
        if (!file) return false;
        $(".giftbox,.giftbc,.popover").popover("hide");
        $(".giftbox,.giftbc").blur();
        pickGiftTarget(file, coin, quantity, source);
        return false;
    }
    function isRegisteredGiftTarget(user) {
        if (!user) {
            return false;
        }
        var loginRaw = String(user.islogin || "").trim();
        var loginType = loginRaw.toLowerCase();
        if (loginType.indexOf("bot") !== -1 || loginType.indexOf("guest") !== -1) {
            return false;
        }
        if (loginRaw === "ط¨ظˆطھ" || loginRaw === "ط²ط§ط¦ط±") {
            return false;
        }
        var userType = parseInt(user.type, 10);
        if (isFinite(userType) && userType === 0) {
            return false;
        }
        if (isFinite(userType) && userType > 0) {
            return true;
        }
        if (user.uid || user.idreg || user.loginG) {
            return true;
        }
        return false;
    }
    function getOnlineGiftTargets() {
        var sourceUsers = $.isArray(users) && users.length
            ? users
            : $.map(ucach || {}, function (u) { return u; });
        var seenIds = {};
        return $.grep(sourceUsers, function (u) {
            if (!u) return false;
            if (!u.id || u.id == myid) return false;
            if (seenIds[String(u.id)]) return false;
            seenIds[String(u.id)] = 1;
            if (u.s != null) return false;
            if (u.offline === true) return false;
            if (parseInt(u.stat, 10) === 3) return false;
            if (!isRegisteredGiftTarget(u)) return false;
            return true;
        });
    }
    function buildGiftTargetDisplayName(user) {
        if (!user) {
            return "عضو";
        }
        return user.topic || user.username || (user.idreg ? ("#" + user.idreg) : "") || "عضو";
    }
    function showGiftPopup(title, body) {
        if (typeof window.__appRealNewPop === "function") {
            return window.__appRealNewPop(title, body);
        }
        if (typeof window.newpop === "function") {
            return window.newpop(title, body);
        }
        if (typeof ensureAppUiLoaded === "function") {
            ensureAppUiLoaded().then(function () {
                if (typeof window.__appRealNewPop === "function") {
                    window.__appRealNewPop(title, body);
                    return;
                }
                if (typeof window.newpop === "function") {
                    window.newpop(title, body);
                    return;
                }
                ondata("not", { force: true, msg: "تعذر فتح نافذة الاختيار، حاول مرة أخرى" });
            }).catch(function () {
                ondata("not", { force: true, msg: "تعذر فتح نافذة الاختيار، حاول مرة أخرى" });
            });
            return null;
        }
        ondata("not", { force: true, msg: "تعذر فتح نافذة الاختيار، حاول مرة أخرى" });
        return null;
    }
    var giftFxState = {
        root: null,
        hideTimer: null,
        stepTimer: null,
        soundTs: 0,
        lastKey: "",
        lastTs: 0,
        comboCount: 0,
        comboCoin: 0,
        displayCount: 0,
        displayCoin: 0
    };
    function ensureGiftFxRoot() {
        if (giftFxState.root && giftFxState.root.length) {
            return giftFxState.root;
        }
        if (!$("#gift-fx-style").length) {
            var css = ''
                + '@keyframes giftRoyalIn{0%{opacity:0;transform:translateX(70px) scale(.96);}70%{opacity:1;transform:translateX(-4px) scale(1.01);}100%{opacity:1;transform:translateX(0) scale(1);}}'
                + '@keyframes giftRoyalShine{0%{transform:translateX(-120%);}100%{transform:translateX(160%);}}'
                + '#gift-fx-overlay{position:fixed;right:16px;top:12%;z-index:99999;min-width:250px;max-width:430px;pointer-events:none;opacity:0;}'
                + '#gift-fx-overlay.show{opacity:1;animation:giftRoyalIn .48s cubic-bezier(.2,.9,.22,1);}'
                + '#gift-fx-overlay .gift-fx-card{padding:10px 12px;border-radius:16px;background:linear-gradient(130deg,rgba(13,35,82,.96),rgba(71,25,132,.95));box-shadow:0 14px 32px rgba(15,23,42,.42),inset 0 0 0 1px rgba(255,255,255,.16);border:1px solid rgba(255,230,170,.35);color:#fff;}'
                + '#gift-fx-overlay .gift-fx-member{display:flex;align-items:center;gap:7px;margin-bottom:8px;padding-bottom:7px;border-bottom:1px solid rgba(255,255,255,.15);}'
                + '#gift-fx-overlay .gift-fx-member--to{margin-top:8px;margin-bottom:0;padding-top:7px;padding-bottom:0;border-bottom:0;border-top:1px solid rgba(255,255,255,.12);}'
                + '#gift-fx-overlay .gift-fx-avatar{width:30px;height:30px;border-radius:50%;object-fit:cover;border:1px solid rgba(255,255,255,.55);background:#fff;}'
                + '#gift-fx-overlay .gift-fx-name{font-size:12px;font-weight:700;max-width:165px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
                + '#gift-fx-overlay .gift-fx-role{font-size:10px;opacity:.8;margin-bottom:1px;}'
                + '#gift-fx-overlay .gift-fx-royal-dot{margin-right:auto;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff7cf,#f4c24f);box-shadow:0 0 12px rgba(255,218,120,.85),0 0 2px rgba(255,255,255,.8);}'
                + '#gift-fx-overlay .gift-fx-card::after{content:\"\";position:absolute;top:0;left:0;width:38%;height:100%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.24),rgba(255,255,255,0));animation:giftRoyalShine 1.3s ease-out 1;}'
                + '#gift-fx-overlay .gift-fx-card{position:relative;overflow:hidden;}'
                + '#gift-fx-overlay .gift-fx-body{display:flex;align-items:center;gap:9px;}'
                + '#gift-fx-overlay .gift-fx-img{width:42px;height:42px;border-radius:12px;object-fit:cover;background:#fff;}'
                + '#gift-fx-overlay .gift-fx-title{font-size:13px;font-weight:700;line-height:1.2;margin-bottom:2px;}'
                + '#gift-fx-overlay .gift-fx-sub{font-size:11px;opacity:.92;line-height:1.2;}'
                + '#gift-fx-overlay .gift-fx-badge{margin-right:auto;display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:999px;background:rgba(255,215,120,.2);font-size:11px;border:1px solid rgba(255,215,120,.4);}'
                + '@keyframes giftComboPulse{0%{transform:scale(1);}45%{transform:scale(1.16);}100%{transform:scale(1);}}'
                + '#gift-fx-overlay .gift-fx-badge.pulse{animation:giftComboPulse .22s ease-out 1;}';
            $("head").append('<style id="gift-fx-style">' + css + "</style>");
        }
        var root = $("#gift-fx-overlay");
        if (!root.length) {
            root = $('<div id="gift-fx-overlay"></div>');
            $("body").append(root);
        }
        giftFxState.root = root;
        return root;
    }
    function renderGiftOverlayCard(payload, comboCount, comboCoin, pulseBadge) {
        var safePayload = payload || {};
        var qty = Math.max(1, parseInt(safePayload.quantity, 10) || 1);
        var coin = Math.max(0, parseInt(safePayload.coin, 10) || 0);
        var showCoin = Math.max(coin, comboCoin || 0);
        var title = String(safePayload.title || "هدية");
        var sub = String(safePayload.subtitle || "");
        var memberName = String(safePayload.memberName || "عضو");
        var avatar = String(safePayload.avatar || safePayload.pic || "").trim();
        var toName = String(safePayload.toName || "").trim();
        var toAvatar = String(safePayload.toAvatar || "").trim();
        var file = String(safePayload.file || "").trim();
        var avatarHtml = avatar
            ? '<img class="gift-fx-avatar" src="' + removegifpic(avatar).replace(/"/g, "") + '">'
            : '<div class="gift-fx-avatar" style="display:flex;align-items:center;justify-content:center;">&#128100;</div>';
        var toAvatarHtml = toAvatar
            ? '<img class="gift-fx-avatar" src="' + removegifpic(toAvatar).replace(/"/g, "") + '">'
            : '<div class="gift-fx-avatar" style="display:flex;align-items:center;justify-content:center;">&#128100;</div>';
        var imgHtml = file
            ? '<img class="gift-fx-img" src="gifts_git/' + file.replace(/"/g, "") + '">'
            : '<div class="gift-fx-img" style="display:flex;align-items:center;justify-content:center;font-size:20px;">&#9733;</div>';
        return ''
            + '<div class="gift-fx-card">'
            + '<div class="gift-fx-member">'
            + avatarHtml
            + '<div><div class="gift-fx-role">من</div><div class="gift-fx-name">' + memberName + '</div></div>'
            + '<div class="gift-fx-royal-dot"></div>'
            + "</div>"
            + '<div class="gift-fx-body">'
            + imgHtml
            + '<div style="min-width:0;">'
            + '<div class="gift-fx-title">' + title + '</div>'
            + '<div class="gift-fx-sub">' + sub + "</div>"
            + "</div>"
            + '<div class="gift-fx-badge' + (pulseBadge ? " pulse" : "") + '">*' + Math.max(qty, comboCount || 1) + (showCoin > 0 ? (" - " + showCoin + " كوين") : "") + "</div>"
            + "</div>"
            + (toName
                ? ('<div class="gift-fx-member gift-fx-member--to">' + toAvatarHtml + '<div><div class="gift-fx-role">إلى</div><div class="gift-fx-name">' + toName + '</div></div><div class="gift-fx-royal-dot"></div></div>')
                : '')
            + "</div>";
    }
    function playGiftStepSound() {
        var now = Date.now();
        if ((now - giftFxState.soundTs) < 130) {
            return;
        }
        giftFxState.soundTs = now;
        var audio = document.getElementById("audio");
        if (!audio || typeof audio.play !== "function") {
            return;
        }
        try {
            audio.currentTime = 0;
            audio.volume = Math.min(0.42, Math.max(0.18, parseFloat(audio.volume) || 0.32));
            audio.play().catch(function () { });
        } catch (e) { }
    }
    function renderGiftOverlayProgress(payload) {
        var targetCount = Math.max(1, parseInt(giftFxState.comboCount, 10) || 1);
        var targetCoin = Math.max(0, parseInt(giftFxState.comboCoin, 10) || 0);
        var shownCount = Math.max(1, parseInt(giftFxState.displayCount, 10) || 1);
        var shownCoin = Math.max(0, parseInt(giftFxState.displayCoin, 10) || 0);
        showGiftOverlayCardNow(payload, shownCount, shownCoin, false);
        if (shownCount >= targetCount) {
            return;
        }
        if (giftFxState.stepTimer) {
            clearInterval(giftFxState.stepTimer);
        }
        giftFxState.stepTimer = setInterval(function () {
            if (giftFxState.displayCount >= targetCount) {
                clearInterval(giftFxState.stepTimer);
                giftFxState.stepTimer = null;
                return;
            }
            giftFxState.displayCount += 1;
            giftFxState.displayCoin = targetCount > 0 ? Math.round((targetCoin * giftFxState.displayCount) / targetCount) : targetCoin;
            showGiftOverlayCardNow(payload, giftFxState.displayCount, giftFxState.displayCoin, true);
            playGiftStepSound();
            if (giftFxState.displayCount >= targetCount) {
                clearInterval(giftFxState.stepTimer);
                giftFxState.stepTimer = null;
            }
        }, 170);
    }
    function showGiftOverlayCardNow(payload, count, coin, pulseBadge) {
        var root = ensureGiftFxRoot();
        root.html(renderGiftOverlayCard(payload, count, coin, pulseBadge === true));
        root.addClass("show");
    }
    function showGiftOverlay(payload) {
        var now = Date.now();
        var safePayload = payload || {};
        var qty = Math.max(1, parseInt(safePayload.quantity, 10) || 1);
        var coin = Math.max(0, parseInt(safePayload.coin, 10) || 0);
        var key = String(safePayload.key || (safePayload.file || "") + "|" + (safePayload.title || ""));
        var merged = false;
        if (key && giftFxState.lastKey === key && (now - giftFxState.lastTs) <= 2500) {
            giftFxState.comboCount += qty;
            giftFxState.comboCoin += coin;
            merged = true;
        } else {
            giftFxState.lastKey = key;
            giftFxState.comboCount = qty;
            giftFxState.comboCoin = coin;
            giftFxState.displayCount = 0;
            giftFxState.displayCoin = 0;
        }
        giftFxState.lastTs = now;
        if (!merged && giftFxState.displayCount < 1) {
            giftFxState.displayCount = 1;
            giftFxState.displayCoin = giftFxState.comboCount > 0 ? Math.round((giftFxState.comboCoin * giftFxState.displayCount) / giftFxState.comboCount) : giftFxState.comboCoin;
        }
        renderGiftOverlayProgress(safePayload);
        if (giftFxState.hideTimer) {
            clearTimeout(giftFxState.hideTimer);
        }
        var holdMs = 4200 + Math.min(3600, Math.max(0, giftFxState.comboCount - 1) * 220);
        giftFxState.hideTimer = setTimeout(function () {
            var root = ensureGiftFxRoot();
            root.removeClass("show");
            if (giftFxState.stepTimer) {
                clearInterval(giftFxState.stepTimer);
                giftFxState.stepTimer = null;
            }
            giftFxState.displayCount = 0;
            giftFxState.displayCoin = 0;
        }, holdMs);
    }
    function parseGiftNoticePayload(data) {
        var msg = String(data && data.msg || "");
        if (!msg) {
            return null;
        }
        var fileMatch = msg.match(/\/gifts_git\/([^"'>\s]+)/i);
        var looksLikeGift = !!fileMatch || msg.indexOf("هدية") !== -1 || (msg.indexOf("تم إرسال") !== -1 && msg.indexOf("كوين") !== -1);
        if (!looksLikeGift) {
            return null;
        }
        var qty = 1;
        var qtyMatch = msg.match(/(\d+)\s*x/i) || msg.match(/x\s*(\d+)/i);
        if (qtyMatch && qtyMatch[1]) {
            qty = Math.max(1, parseInt(qtyMatch[1], 10) || 1);
        }
        var coin = 0;
        var coinMatch = msg.match(/(\d+)\s*كوين/i);
        if (coinMatch && coinMatch[1]) {
            coin = Math.max(0, parseInt(coinMatch[1], 10) || 0);
        }
        var fromUser = getuser(data && data.user || "");
        var actorName = (fromUser && (fromUser.topic || fromUser.username)) || "";
        var title = actorName ? ("هدية من " + actorName) : "تم إرسال هدية";
        return {
            file: fileMatch && fileMatch[1] ? fileMatch[1] : "",
            quantity: qty,
            coin: coin,
            avatar: fromUser && fromUser.pic ? fromUser.pic : "",
            memberName: actorName || "عضو",
            title: title,
            subtitle: qty > 1 ? ("كومبو x" + qty) : "هدية جديدة",
            key: (fileMatch && fileMatch[1] ? fileMatch[1] : "gift-msg") + "|" + actorName
        };
    }
    function handleGiftOverlayFromNotice(data) {
        var payload = parseGiftNoticePayload(data);
        if (!payload) {
            return false;
        }
        showGiftOverlay(payload);
        return true;
    }
    function confirmGiftToUser(user, file, coin, quantity) {
        if (!user || !user.id || !file) {
            return false;
        }
        var safeQuantity = Math.max(1, parseInt(quantity, 10) || 1);
        var giftName = String(file || "").replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim() || "هدية";
        var senderDebitCoin = Math.max(1, parseInt(coin, 10) || 1) * safeQuantity;
        var receiverCoin = Math.max(1, Math.floor((senderDebitCoin * 60) / 100));
        var feeCoin = Math.max(0, senderDebitCoin - receiverCoin);
        var body = $('<div class="break light" style="min-width:300px;max-width:400px;"></div>');
        body.append('<div class="label label-warning" style="display:block;margin-bottom:10px;">تأكيد إرسال الهدية</div>');
        body.append('<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;"></div>');
        body.children().last()
            .append('<img src="' + removegifpic(user.pic || "pic.png") + '" style="width:44px;height:44px;border-radius:50%;">')
            .append('<div style="flex:1;"><div style="font-weight:bold;">' + buildGiftTargetDisplayName(user) + '</div><div style="color:#666;font-size:12px;">قيمة الهدية: ' + senderDebitCoin + ' كوين</div></div>');
        body.append('<div style="display:flex;align-items:center;gap:10px;padding:7px 8px;margin-bottom:10px;border:1px solid #eceff5;border-radius:10px;background:#f8fafc;">'
            + '<img src="gifts_git/' + String(file || "").replace(/"/g, "") + '" style="width:38px;height:38px;object-fit:cover;border-radius:10px;background:#fff;">'
            + '<div style="font-size:12px;color:#334155;">الهدية المختارة: <b>' + giftName + '</b>' + (safeQuantity > 1 ? (' x <b>' + safeQuantity + '</b>') : '') + '</div>'
            + '</div>');
        body.append('<div style="margin-bottom:10px;padding:8px;border:1px dashed #d7dde8;border-radius:8px;background:#fff;">'
            + '<div style="font-size:12px;color:#334155;">سيتم خصم: <b>' + senderDebitCoin + ' كوين</b></div>'
            + '<div style="font-size:12px;color:#334155;">رسوم المنصة (40%): <b>' + feeCoin + ' كوين</b></div>'
            + '<div style="font-size:12px;color:#0f766e;">سيصل للطرف الآخر: <b>' + receiverCoin + ' كوين</b></div>'
            + '</div>');
        body.append('<div style="margin-bottom:12px;color:#444;">هل تريد إرسال هدية <b>' + giftName + '</b> إلى هذا العضو؟</div>');
        var actions = $('<div style="display:flex;gap:8px;justify-content:flex-end;"></div>');
        var cancelBtn = $('<button type="button" class="btn btn-default">إلغاء</button>');
        var okBtn = $('<button type="button" class="btn btn-primary">موافق</button>');
        cancelBtn.on("click", function () {
            body.pop("hide");
        });
        okBtn.on("click", function () {
            body.pop("hide");
            gift(user.id, file, coin, safeQuantity);
        });
        actions.append(cancelBtn).append(okBtn);
        body.append(actions);
        showGiftPopup("تأكيد الهدية", body);
        return false;
    }
    function pickGiftTarget(file, coin, quantity, source) {
        var safeQuantity = Math.max(1, parseInt(quantity, 10) || 1);
        var giftSource = String(source || "room").trim().toLowerCase();
        var targets = getOnlineGiftTargets();
        if (!targets.length) {
            ondata("not", { force: true, msg: "لا يوجد أعضاء متواجدين لإرسال الهدية" });
            return;
        }
        var totalCoin = Math.max(1, parseInt(coin, 10) || 1) * safeQuantity;
        var body = $('<div class="gift-target-picker" dir="rtl"></div>');
        var header = $('<div class="gift-target-picker__header"></div>');
        var title = $('<div class="gift-target-picker__title">اختر العضو المراد إرسال الهدية له' + (safeQuantity > 1 ? (' <span class="gift-target-picker__qty">x' + safeQuantity + "</span>") : "") + '</div>');
        var meta = $('<div class="gift-target-picker__meta"><span class="gift-target-picker__price">' + totalCoin + ' كوين</span><span class="gift-target-picker__count"></span></div>');
        header.append(title).append(meta);

        var searchWrap = $('<div class="gift-target-picker__search"></div>');
        var searchInput = $('<input type="search" class="gift-target-picker__input" placeholder="ابحث عن عضو بالاسم">');
        searchWrap.append('<span class="gift-target-picker__search-icon glyphicon glyphicon-search"></span>').append(searchInput);

        var list = $('<div class="gift-target-picker__list"></div>');
        var empty = $('<div class="gift-target-picker__empty" style="display:none;">لا توجد نتائج مطابقة للبحث</div>');

        function normalizeGiftTargetText(value) {
            return String(value || "")
                .toLowerCase()
                .replace(/\s+/g, " ")
                .trim();
        }

        $.each(targets, function (i, u) {
            var displayName = buildGiftTargetDisplayName(u);
            var row = $('<button type="button" class="gift-target-picker__item"></button>');
            row.attr("data-name", normalizeGiftTargetText(displayName));
            row.append('<img class="gift-target-picker__avatar" src="' + removegifpic(u.pic || "pic.png") + '">');
            row.append('<span class="gift-target-picker__name">' + displayName + '</span>');
            row.append('<span class="gift-target-picker__coin">' + totalCoin + ' كوين</span>');
            row.on("click", function () {
                body.pop("hide");
                confirmGiftToUser(u, file, coin, safeQuantity, giftSource);
            });
            list.append(row);
        });

        function updateGiftTargetCount(visibleCount) {
            meta.find(".gift-target-picker__count").text(visibleCount + " عضو");
            empty.toggle(visibleCount === 0);
        }

        searchInput.on("input", function () {
            var query = normalizeGiftTargetText($(this).val());
            var visibleCount = 0;
            list.children(".gift-target-picker__item").each(function () {
                var item = $(this);
                var matches = !query || item.attr("data-name").indexOf(query) !== -1;
                item.toggle(matches);
                if (matches) {
                    visibleCount += 1;
                }
            });
            updateGiftTargetCount(visibleCount);
        });

        updateGiftTargetCount(list.children(".gift-target-picker__item").length);
        body.append(header).append(searchWrap).append(list).append(empty);
        showGiftPopup("إرسال هدية", body);
    }
    confirmGiftToUser = function (user, file, coin, quantity, source) {
        if (!user || !user.id || !file) {
            return false;
        }
        var safeQuantity = Math.max(1, parseInt(quantity, 10) || 1);
        var giftSource = String(source || "profile").trim().toLowerCase();
        var giftName = String(file || "").replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim() || "هدية";
        var senderDebitCoin = Math.max(1, parseInt(coin, 10) || 1) * safeQuantity;
        var receiverCoin = Math.max(1, Math.floor((senderDebitCoin * 60) / 100));
        var body = $('<div class="gift-confirm-dialog" dir="rtl"></div>');
        var actions = $('<div class="gift-confirm-dialog__actions"></div>');
        var cancelBtn = $('<button type="button" class="gift-confirm-dialog__btn gift-confirm-dialog__btn--secondary">إلغاء</button>');
        var okBtn = $('<button type="button" class="gift-confirm-dialog__btn gift-confirm-dialog__btn--primary">موافق</button>');

        body.append('<div class="gift-confirm-dialog__header"><div class="gift-confirm-dialog__eyebrow">تأكيد الإرسال</div><div class="gift-confirm-dialog__title">راجع تفاصيل الهدية قبل الإرسال</div></div>');
        body.append('<div class="gift-confirm-dialog__target"><img class="gift-confirm-dialog__avatar" src="' + removegifpic(user.pic || "pic.png") + '"><div class="gift-confirm-dialog__target-copy"><div class="gift-confirm-dialog__label">سيتم الإرسال إلى</div><div class="gift-confirm-dialog__name">' + buildGiftTargetDisplayName(user) + '</div></div></div>');
        body.append('<div class="gift-confirm-dialog__gift"><div class="gift-confirm-dialog__gift-media"><img class="gift-confirm-dialog__gift-img" src="gifts_git/' + String(file || "").replace(/"/g, "") + '"></div><div class="gift-confirm-dialog__gift-copy"><div class="gift-confirm-dialog__label">الهدية المختارة</div><div class="gift-confirm-dialog__gift-name">' + giftName + '</div><div class="gift-confirm-dialog__gift-meta"><span class="gift-confirm-dialog__qty">الكمية x' + safeQuantity + '</span><span class="gift-confirm-dialog__coin">' + senderDebitCoin + ' كوين</span></div></div></div>');

        cancelBtn.on("click", function () {
            body.pop("hide");
        });
        okBtn.on("click", function () {
            body.pop("hide");
            gift(user.id, file, coin, safeQuantity, giftSource);
        });

        actions.append(cancelBtn).append(okBtn);
        body.append(actions);
        showGiftPopup("تأكيد الهدية", body);
        return false;
    }
    function setRoomMicsVisibility(show) {
        var room = $("#room");
        var btn = $("#roomMicToggle");
        if (!room.length || !btn.length) {
            return;
        }
        if (room.hasClass("xqv-md-1")) {
            return;
        }
        room.toggleClass("xqv-mh-1", !show);
        btn.toggleClass("is-off", !show);
        btn.attr("title", show ? "ط¥ط®ظپط§ط، ط§ظ„ظ…ط§ظٹظƒط§طھ" : "ط¥ط¸ظ‡ط§ط± ط§ظ„ظ…ط§ظٹظƒط§طھ");
        btn.find("iconify-icon").attr("icon", show ? "mdi:microphone" : "mdi:microphone-off");
        btn.find(".xqv-mt-t1").text(show ? "ط¥ط®ظپط§ط، ط§ظ„ظ…ط§ظٹظƒط§طھ" : "ط¥ط¸ظ‡ط§ط± ط§ظ„ظ…ط§ظٹظƒط§طھ");
        try {
            localStorage.setItem("room_mics_hidden", show ? "0" : "1");
        } catch (e) { }
    }
    function ensureRoomMicsToggleReady() {
        var btn = $("#roomMicToggle");
        if (!btn.length || btn.attr("data-ready") == "1") {
            return;
        }
        btn.attr("data-ready", "1");
        var hidden = false;
        try {
            hidden = localStorage.getItem("room_mics_hidden") == "1";
        } catch (e) { }
        setRoomMicsVisibility(!hidden);
    }
    function toggleRoomMics() {
        var room = $("#room");
        if (!room.length) {
            return;
        }
        setRoomMicsVisibility(room.hasClass("xqv-mh-1"));
    }
    function updateTimes() {
        $.each($(".tago"), function (i, e) {
            var agoAttr = $(e).attr("ago");
            var agoTs = parseInt(agoAttr, 10);
            if (!agoAttr || !agoTs || !isFinite(agoTs)) {
                agoTs = Date.now();
                $(e).attr("ago", String(agoTs));
            }
            $(e).html(agoo(agoTs));
        });
        setTimeout(function () {
            updateTimes();
        }, 15000);
        prs();
    }
    window.__appLayoutFxi = fxi;
    window.__appLayoutFixI = fixI;
    window.__appLayoutBlurI = blurI;
    window.__appLayoutRefreshonline = refreshonline;
    window.__appLayoutFixSize = fixSize;
    window.__appLayoutStartcss = startcss;
    window.__appLayoutDocss = docss;
    window.__appLayoutPickedemo = pickedemo;
    window.__appLayoutPickedgift = pickedgift;
    window.pickedgift = pickedgift;
    window.pickGiftTarget = pickGiftTarget;
    window.__appLayoutGetOnlineGiftTargets = getOnlineGiftTargets;
    window.__appLayoutPickGiftTarget = pickGiftTarget;
    window.__appLayoutSetRoomMicsVisibility = setRoomMicsVisibility;
    window.__appLayoutEnsureRoomMicsToggleReady = ensureRoomMicsToggleReady;
    window.__appLayoutToggleRoomMics = toggleRoomMics;
    window.__appLayoutUpdateTimes = updateTimes;
    window.__appLayoutShowGiftOverlay = showGiftOverlay;
    window.__appLayoutHandleGiftOverlayFromNotice = handleGiftOverlayFromNotice;
    function pickedemoPatched(e) {
        e = $(e);
        var ei = e.attr("title");
        var par = $(e.attr("eid"));
        var targetBox = $();
        var targetCandidates = [
            par.closest(".room-footer").find(".room-footer-input:visible").first(),
            par.closest(".room-footer").find(".tbox:visible").first(),
            par.closest(".tablebox,.footer,#room,.pn2").find(".tboxbc:visible").first(),
            par.closest(".tablebox,.footer,#room,.pn2").find(".tbox:visible").first(),
            par.parent().siblings(".tbox:visible,.tboxbc:visible").first(),
            $("#tbox:visible").first(),
            $(".tboxbc:visible").first(),
            $(".tbox:visible").first()
        ];
        $.each(targetCandidates, function (_, candidate) {
            if (candidate && candidate.length) {
                targetBox = candidate;
                return false;
            }
        });
        if (targetBox.length) {
            var currentValue = String(targetBox.val() || "");
            var spacer = currentValue && !/\s$/.test(currentValue) ? " " : "";
            targetBox.val(currentValue + spacer + "ظپ" + ei).trigger("input").focus();
        }
        par.popover("hide").blur();
    }
    pickedemo = pickedemoPatched;
    window.__appLayoutPickedemo = pickedemoPatched;
    window.__appLayoutReady = true;
})();
updateTimes();
    }, 15000);
prs();
}
window.__appLayoutFxi = fxi;
window.__appLayoutFixI = fixI;
window.__appLayoutBlurI = blurI;
window.__appLayoutRefreshonline = refreshonline;
window.__appLayoutFixSize = fixSize;
window.__appLayoutStartcss = startcss;
window.__appLayoutDocss = docss;
window.__appLayoutPickedemo = pickedemo;
window.__appLayoutPickedgift = pickedgift;
window.pickedgift = pickedgift;
window.pickGiftTarget = pickGiftTarget;
window.__appLayoutGetOnlineGiftTargets = getOnlineGiftTargets;
window.__appLayoutPickGiftTarget = pickGiftTarget;
window.__appLayoutSetRoomMicsVisibility = setRoomMicsVisibility;
window.__appLayoutEnsureRoomMicsToggleReady = ensureRoomMicsToggleReady;
window.__appLayoutToggleRoomMics = toggleRoomMics;
window.__appLayoutUpdateTimes = updateTimes;
window.__appLayoutShowGiftOverlay = showGiftOverlay;
window.__appLayoutHandleGiftOverlayFromNotice = handleGiftOverlayFromNotice;
function pickedemoPatched(e) {
    e = $(e);
    var ei = e.attr("title");
    var par = $(e.attr("eid"));
    var targetBox = $();
    var targetCandidates = [
        par.closest(".room-footer").find(".room-footer-input:visible").first(),
        par.closest(".room-footer").find(".tbox:visible").first(),
        par.closest(".tablebox,.footer,#room,.pn2").find(".tboxbc:visible").first(),
        par.closest(".tablebox,.footer,#room,.pn2").find(".tbox:visible").first(),
        par.parent().siblings(".tbox:visible,.tboxbc:visible").first(),
        $("#tbox:visible").first(),
        $(".tboxbc:visible").first(),
        $(".tbox:visible").first()
    ];
    $.each(targetCandidates, function (_, candidate) {
        if (candidate && candidate.length) {
            targetBox = candidate;
            return false;
        }
    });
    if (targetBox.length) {
        var currentValue = String(targetBox.val() || "");
        var spacer = currentValue && !/\s$/.test(currentValue) ? " " : "";
        targetBox.val(currentValue + spacer + "ظپ" + ei).trigger("input").focus();
    }
    par.popover("hide").blur();
}
pickedemo = pickedemoPatched;
window.__appLayoutPickedemo = pickedemoPatched;
window.__appLayoutReady = true;
}) ();
