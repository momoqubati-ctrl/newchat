var socket = null,
    users = [],
    rooms = [],
    roomCountsCache = {},
    roomCountsInitialized = false,
    roomMoveEventTs = {},
    lastPresenceSyncTs = 0,
    lastPresenceSyncVer = 0,
    lastRoomCountsSyncTs = 0,
    lastRoomCountsSyncVer = 0,
    lastPresenceResyncPullAt = 0,
    lastPresenceFullResyncPullAt = 0,
    sd,
    myid = null,
    myroom = null,
    nopm = false,
    nopmcall = false,
    nopmvideocall = false,
    updateTypingT = true,
    isreplydone = null,
    nonot = false,
    islove = false,
    istalkmicro = 5000,
    isrecorder = false,
    istalkromm = false,
    islost = false,
    isstopmic, bcc = 0,
    isrepl = false,
    pickedfile = null,
    power = {},
    IsMyTV = "",
    cooment = false,
    dbcb = false,
    powers = [],
    spsh, emos = [],
    sico = [],
    dro3 = [],
    giftsGit = [],
    giftCategories = [],
    them = [],
    cover = [],
    roomBadgesCatalog = [],
    siteBadgesCatalog = [],
    roomBadgesByIdCache = Object.create(null),
    roomBadgesByNameCache = Object.create(null),
    siteBadgesByIdCache = Object.create(null),
    roomSavePending = false,
    roomSavePendingMode = "",
    roomSavePendingRoomId = "",
    token = "",
    authAccessToken = "",
    authResumeToken = "",
    rbans = [],
    blocked = [],
    gh = "",
    ux = {},
    picroom = null,
    lk = null,
    cpend = false,
    tbox, tboxid = null,
    tboxl = 0,
    ucach = {},
    rcach = {},
    typing = false,
    flagsound = 0,
    lastTypingTime, needSort = true;
var lastPresenceMarkedRoomId = null;
var lastPresenceMarkedUsers = {};
var lastUsersSortSignature = "";
var lastRoomInputActivityAt = 0;
var ROOM_TYPING_RENDER_COOLDOWN_MS = 700;
var ROOM_MOBILE_LIGHT_RENDER_MAX_WIDTH = 768;
var ROOM_FEED_AUTOSCROLL_THRESHOLD_PX = 120;
var ROOM_FEED_AUTOSCROLL_MOBILE_THRESHOLD_PX = 220;
var cachedRoomNewMessagesIndicator = null;
var roomNewMessagesPendingCount = 0;
var roomNewMessagesUiBound = false;
var cachedWallNewMessagesIndicator = null;
var wallNewMessagesPendingCount = 0;
var wallNewMessagesUiBound = false;
var usersRootCache = null;
var usersByLid = Object.create(null);
var blockedByLid = Object.create(null);
var blockedRevision = 0;
var roomBadgeCatalogIndexSource = null;
var siteBadgeCatalogIndexSource = null;
var roomOwnerMetaParseCache = Object.create(null);
var roomOwnerMetaResolvedCache = Object.create(null);
var roomOwnerBadgeRenderCache = Object.create(null);
var siteBadgeRenderCache = Object.create(null);
var inlineBadgeElementTemplateCache = Object.create(null);
var giftIconElementTemplateCache = Object.create(null);
var presenceUserCardTemplateSource = "";
var presenceUserCardTemplateNode = null;
var presenceUserCardPartsCache = Object.create(null);
var deferredPresenceUserCardUpdates = Object.create(null);
var presenceUsersRenderPending = false;
var PRESENCE_USERS_RENDER_INITIAL_LIMIT = 100;
var PRESENCE_USERS_RENDER_LOAD_STEP = 100;
var PRESENCE_USERS_RENDER_MAX_LIMIT = 5000;
var presenceUsersCurrentRenderLimit = PRESENCE_USERS_RENDER_INITIAL_LIMIT;
var presenceUsersMatchedCount = 0;
var presenceUsersScrollBound = false;
var supportsVirtualListContainment = !!(window.CSS && typeof window.CSS.supports === "function" && window.CSS.supports("content-visibility", "auto"));
function applyVirtualListCardHint(card, kind) {
    if (!card || !card.length || !supportsVirtualListContainment) {
        return card;
    }
    var el = card[0];
    if (!el || el.nodeType !== 1) {
        return card;
    }
    var hintKind = String(kind || "list");
    if (el.getAttribute("data-virtual-list-kind") === hintKind) {
        return card;
    }
    el.setAttribute("data-virtual-list-kind", hintKind);
    el.style.contentVisibility = "auto";
    el.style.contain = "layout style paint";
    if (hintKind === "presence-login") {
        el.style.containIntrinsicSize = "118px";
    } else if (hintKind === "presence-user") {
        el.style.containIntrinsicSize = "92px";
    } else if (hintKind === "room-card") {
        el.style.containIntrinsicSize = "64px";
    } else {
        el.style.containIntrinsicSize = "80px";
    }
    return card;
}
window.__appApplyVirtualListCardHint = applyVirtualListCardHint;

// ═══════════════════════════════════════════════════════════════════════
// Secure Dynamic Injection for Permission-Gated Settings Buttons
// ═══════════════════════════════════════════════════════════════════════
// بدلاً من إخفاء الأزرار بـ CSS (يمكن تجاوزه عبر DevTools)،
// الأزرار تُحقن ديناميكياً في DOM فقط عند تأكيد الصلاحية من السيرفر.
// عند فقدان الصلاحية، يُزال العنصر بالكامل من DOM.
// ═══════════════════════════════════════════════════════════════════════

/**
 * حقن زر لوحة التحكم (cp) — يظهر فقط إذا power.cp مفعّل
 */
function __injectSettingsCpButton(powerObj) {
    var container = document.getElementById("settings-inject-cp");
    if (!container) { return; }
    if (powerObj && powerObj.cp) {
        if (container.querySelector(".settings-injected-cp")) { return; }
        container.innerHTML = "";
        var label = document.createElement("label");
        label.className = "settings-action-card settings-action-card--danger settings-injected-cp";
        label.setAttribute("onclick", "window.open('cp/token='+token,'_blank');");
        label.innerHTML = '<span class="settings-action-card__icon fa fa-star"></span>' +
                          '<span class="settings-action-card__text">لوحه التحكم</span>';
        container.appendChild(label);
    } else {
        container.innerHTML = "";
    }
}

/**
 * حقن زر إرسال إعلان (publicmsg) — يظهر فقط إذا power.publicmsg > 0
 */
function __injectSettingsPmsgButton(powerObj) {
    var container = document.getElementById("settings-inject-pmsg");
    if (!container) { return; }
    if (powerObj && Number(powerObj.publicmsg || 0) > 0) {
        if (container.querySelector(".settings-injected-pmsg")) { return; }
        container.innerHTML = "";
        var label = document.createElement("label");
        label.className = "settings-action-card settings-action-card--info settings-injected-pmsg";
        label.setAttribute("onclick", "pmsg();");
        label.innerHTML = '<span class="settings-action-card__icon fa fa-send"></span>' +
                          '<span class="settings-action-card__text">إرسال إعلان</span>';
        container.appendChild(label);
    } else {
        container.innerHTML = "";
    }
}

/**
 * حقن زر إدارة الغرفة (redit) — يظهر فقط إذا المستخدم صاحب الغرفة أو لديه roomowner
 * يعتمد على: ملكية الغرفة (يتم التحقق منها في المكان الذي تُستدعى منه) + صلاحية roomowner
 */
function __injectSettingsReditButton(powerObj) {
    var container = document.getElementById("settings-inject-redit");
    if (!container) { return; }
    if (container.querySelector(".settings-injected-redit")) { return; }
    container.innerHTML = "";
    var label = document.createElement("label");
    label.className = "settings-action-card settings-action-card--info settings-injected-redit redit";
    label.setAttribute("onclick", "if(myroom!=null){redit(myroom);}");
    label.innerHTML = '<span class="settings-action-card__icon fa fa-home"></span>' +
                      '<span class="settings-action-card__text">إداره الغرفه</span>';
    container.appendChild(label);
}

/**
 * إزالة زر إدارة الغرفة بالكامل من DOM
 */
function __removeSettingsReditButton() {
    var container = document.getElementById("settings-inject-redit");
    if (container) {
        container.innerHTML = "";
    }
}

// ═══════════════════════════════════════════════════════════════════════
function noteRoomInputActivity() {
    lastRoomInputActivityAt = Date.now();
}
function getRoomRenderViewportWidth() {
    if (window.visualViewport && window.visualViewport.width) {
        return Math.round(window.visualViewport.width);
    }
    return Math.round(window.innerWidth || $(window).width() || 0);
}
function isRoomInputFocused() {
    var active = document.activeElement;
    return !!(active && active.id === "tbox");
}
function shouldDeferRoomEnhancementsForTyping() {
    if (!isRoomInputFocused()) {
        return false;
    }
    return (Date.now() - lastRoomInputActivityAt) < ROOM_TYPING_RENDER_COOLDOWN_MS;
}
function shouldUseMobileLightRoomRender() {
    var width = getRoomRenderViewportWidth();
    return !!(width && width <= ROOM_MOBILE_LIGHT_RENDER_MAX_WIDTH);
}
window.__appNoteRoomInputActivity = noteRoomInputActivity;
window.__appShouldDeferRoomEnhancementsForTyping = shouldDeferRoomEnhancementsForTyping;
window.__appShouldUseMobileLightRoomRender = shouldUseMobileLightRoomRender;
function getPresenceElementRenderCache(node) {
    var el = node && node.jquery ? node[0] : node;
    if (!el || el.nodeType !== 1) {
        return null;
    }
    if (!el.__presenceRenderCache) {
        el.__presenceRenderCache = Object.create(null);
    }
    return el.__presenceRenderCache;
}
function setCachedNodeText(node, cacheKey, sourceValue, textValue) {
    if (!node || !node.length) {
        return false;
    }
    var cache = getPresenceElementRenderCache(node);
    var safeSource = String(sourceValue == null ? "" : sourceValue);
    if (cache && cache[cacheKey] === safeSource) {
        return false;
    }
    if (cache) {
        cache[cacheKey] = safeSource;
    }
    node.text(textValue);
    return true;
}
function setCachedNodeHtml(node, cacheKey, sourceValue, htmlValue) {
    if (!node || !node.length) {
        return false;
    }
    var cache = getPresenceElementRenderCache(node);
    var safeSource = String(sourceValue == null ? "" : sourceValue);
    if (cache && cache[cacheKey] === safeSource) {
        return false;
    }
    if (cache) {
        cache[cacheKey] = safeSource;
    }
    node.html(htmlValue);
    return true;
}
function setCachedNodeHtmlLazy(node, cacheKey, sourceValue, htmlFactory) {
    if (!node || !node.length) {
        return false;
    }
    var cache = getPresenceElementRenderCache(node);
    var safeSource = String(sourceValue == null ? "" : sourceValue);
    if (cache && cache[cacheKey] === safeSource) {
        return false;
    }
    if (cache) {
        cache[cacheKey] = safeSource;
    }
    node.html(typeof htmlFactory === "function" ? htmlFactory(safeSource) : htmlFactory);
    return true;
}
function setCachedTopicDisplay(node, htmlValue, bgColor, textColor) {
    return setCachedNodeHtml(
        node,
        "topicDisplay",
        [String(htmlValue || ""), String(bgColor || ""), String(textColor || "")].join("\u001f"),
        htmlValue
    ) && node.css({
        "background-color": bgColor,
        color: textColor
    });
}
function setCachedBackgroundImage(node, cacheKey, imagePath) {
    if (!node || !node.length) {
        return false;
    }
    var cache = getPresenceElementRenderCache(node);
    var safePath = String(imagePath || "");
    if (cacheKey === "profileTheme" && typeof shouldSkipProfileThemeImage === "function" && shouldSkipProfileThemeImage(safePath)) {
        if (cache) {
            cache[cacheKey] = "";
        }
        node.css("background-image", "");
        return false;
    }
    if (cache && cache[cacheKey] === safePath) {
        return false;
    }
    if (cache) {
        cache[cacheKey] = safePath;
    }
    if (cacheKey === "profileTheme" && typeof setProfileThemeBackgroundImage === "function") {
        return setProfileThemeBackgroundImage(node, safePath, cacheKey);
    }
    node.css("background-image", safePath ? ('url("' + safePath + '")') : "");
    return true;
}
var failedProfileThemeImages = Object.create(null);
var loadingProfileThemeImages = Object.create(null);
function normalizeProfileThemePath(imagePath) {
    var safePath = String(imagePath || "").trim();
    if (!safePath || safePath === "them/undefined" || safePath === "/them/undefined") {
        return "";
    }
    return safePath;
}
function shouldSkipProfileThemeImage(imagePath) {
    var safePath = normalizeProfileThemePath(imagePath);
    return !!(safePath && failedProfileThemeImages[safePath]);
}
function clearProfileThemeBackground(node, imagePath, cacheKey) {
    if (!node || !node.length) {
        return false;
    }
    var cache = getPresenceElementRenderCache(node);
    if (cache && cacheKey) {
        cache[cacheKey] = "";
    }
    node.css("background-image", "");
    if (imagePath) {
        node.removeAttr("data-profile-theme-path");
    }
    return true;
}
function setProfileThemeBackgroundImage(node, imagePath, cacheKey) {
    var safePath = normalizeProfileThemePath(imagePath);
    if (!safePath) {
        return clearProfileThemeBackground(node, "", cacheKey);
    }
    if (failedProfileThemeImages[safePath]) {
        return clearProfileThemeBackground(node, safePath, cacheKey);
    }
    node.attr("data-profile-theme-path", safePath);
    if (loadingProfileThemeImages[safePath] === "loaded") {
        node.css("background-image", 'url("' + safePath + '")');
        return true;
    }
    if (!loadingProfileThemeImages[safePath]) {
        loadingProfileThemeImages[safePath] = "loading";
        var probe = new Image();
        probe.onload = function () {
            loadingProfileThemeImages[safePath] = "loaded";
            $(".u-them").each(function () {
                var themeNode = $(this);
                if (String(themeNode.attr("data-profile-theme-path") || "") === safePath) {
                    themeNode.css("background-image", 'url("' + safePath + '")');
                }
            });
        };
        probe.onerror = function () {
            failedProfileThemeImages[safePath] = true;
            delete loadingProfileThemeImages[safePath];
            $(".u-them").each(function () {
                var themeNode = $(this);
                if (String(themeNode.attr("data-profile-theme-path") || "") === safePath) {
                    clearProfileThemeBackground(themeNode, safePath, cacheKey);
                }
            });
        };
        probe.src = safePath;
    }
    node.css("background-image", "");
    return true;
}
var queuedUserUiUpdates = Object.create(null);
var queuedUserUiUpdateFlags = Object.create(null);
var queuedUserUiOrder = [];
var queuedUserUiFlushHandle = 0;
var presenceUserCardSignatureCache = Object.create(null);
var presenceThemeMetricsCache = Object.create(null);
var presenceThemeMetricsPending = Object.create(null);
var presenceUserChatSignatureCache = Object.create(null);
var presenceSelfSignatureCache = "";
window.__blockedRevision = 0;

var stor;
var xxp = [];
var stor;
var sviw, yp;
var sid1, item1;
var tot = 0, pc = 0, com = 0, like = 0;
var yytu = "https://youtu.be/";
var ybshort = yytu;
var ybshortimg;
var inmic = false;
prs();
window.PRESENCE_TRACE = window.PRESENCE_TRACE === true;
var __appTraceLogs = [];
function appTrace() {
    try {
        var args = Array.prototype.slice.call(arguments || []);
        __appTraceLogs.push({
            ts: Date.now(),
            args: args
        });
        if (__appTraceLogs.length > 400) {
            __appTraceLogs = __appTraceLogs.slice(__appTraceLogs.length - 400);
        }
        if (window.PRESENCE_TRACE === true) {
            console.log.apply(console, ["[APP_TRACE]"].concat(args));
        }
    } catch (e) { }
}
function getClientTraceViewportMeta() {
    var vv = window.visualViewport || null;
    return {
        iw: Math.round(window.innerWidth || 0),
        ih: Math.round(window.innerHeight || 0),
        vw: vv && vv.width ? Math.round(vv.width) : null,
        vh: vv && vv.height ? Math.round(vv.height) : null,
        scale: vv && vv.scale ? Number(vv.scale) : null
    };
}
function emitServerClientTrace(label, payload) {
    try {
        if (typeof send !== "function") {
            return;
        }
        send("client_trace", {
            label: String(label || "").slice(0, 80),
            payload: Object.assign({
                href: String(location && location.href || ""),
                ua: String(navigator && navigator.userAgent || "").slice(0, 180)
            }, getClientTraceViewportMeta(), payload || {})
        });
    } catch (traceErr) { }
}
function getWallYoutubeAdaptiveModeKey() {
    return "wall_youtube_low_bandwidth_mode_v1";
}
function hasWallYoutubeAdaptiveLiteMode() {
    try {
        return window.localStorage.getItem(getWallYoutubeAdaptiveModeKey()) === "1";
    } catch (storageErr) {
        return false;
    }
}
function setWallYoutubeAdaptiveLiteMode(enabled) {
    try {
        if (enabled) {
            window.localStorage.setItem(getWallYoutubeAdaptiveModeKey(), "1");
        } else {
            window.localStorage.removeItem(getWallYoutubeAdaptiveModeKey());
        }
    } catch (storageErr) { }
}
var __youtubeIframeApiReadyPromise = null;
var __youtubeIframeApiSeq = 0;
function ensureYouTubeIframeApiReady() {
    if (window.YT && typeof window.YT.Player === "function") {
        return Promise.resolve(window.YT);
    }
    if (__youtubeIframeApiReadyPromise) {
        return __youtubeIframeApiReadyPromise;
    }
    __youtubeIframeApiReadyPromise = new Promise(function (resolve, reject) {
        var previousReady = window.onYouTubeIframeAPIReady;
        var script = document.createElement("script");
        var settled = false;
        function settleOk() {
            if (settled) {
                return;
            }
            settled = true;
            resolve(window.YT);
        }
        function settleErr(err) {
            if (settled) {
                return;
            }
            settled = true;
            __youtubeIframeApiReadyPromise = null;
            reject(err);
        }
        window.onYouTubeIframeAPIReady = function () {
            try {
                if (typeof previousReady === "function") {
                    previousReady();
                }
            } catch (readyErr) { }
            settleOk();
        };
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = function () {
            settleErr(new Error("YouTube iframe api failed"));
        };
        document.head.appendChild(script);
        setTimeout(function () {
            if (window.YT && typeof window.YT.Player === "function") {
                settleOk();
            }
        }, 1200);
    });
    return __youtubeIframeApiReadyPromise;
}
function getYoutubeTraceStateLabel(value) {
    switch (Number(value)) {
        case -1: return "unstarted";
        case 0: return "ended";
        case 1: return "playing";
        case 2: return "paused";
        case 3: return "buffering";
        case 5: return "cued";
        default: return "unknown";
    }
}
function forceLiteYoutubePlaybackQuality(player) {
    return;
}
function scheduleLiteYoutubeQualityEnforcement(session) {
    if (!session) {
        return;
    }
    if (session.youtubeQualityTimer) {
        clearInterval(session.youtubeQualityTimer);
        session.youtubeQualityTimer = null;
    }
}
function applyWallYoutubeLowBandwidthMode(session, reason) {
    if (!session || session.kind !== "youtube") {
        return;
    }
    session.lowBandwidthMode = false;
    setWallYoutubeAdaptiveLiteMode(false);
}
function ensureYoutubeEmbedApiParams(url) {
    var raw = String(url || "").trim();
    var parsed;
    if (!raw) {
        return "";
    }
    try {
        parsed = new URL(raw, location.href);
        if (/youtube\.com$/i.test(parsed.hostname) || /youtube-nocookie\.com$/i.test(parsed.hostname)) {
            parsed.searchParams.set("enablejsapi", "1");
            parsed.searchParams.set("origin", location.origin);
        }
        return parsed.toString();
    } catch (urlErr) {
        if (raw.indexOf("enablejsapi=") === -1) {
            raw += (raw.indexOf("?") === -1 ? "?" : "&") + "enablejsapi=1";
        }
        if (raw.indexOf("origin=") === -1) {
            raw += "&origin=" + encodeURIComponent(location.origin);
        }
        return raw;
    }
}
function bindWallYoutubePlayerTrace(session) {
    if (!session || session.kind !== "youtube" || !session.triggerInsideWall || !session.mediaEl || session.youtubeTraceBound) {
        return;
    }
    session.youtubeTraceBound = true;
    if (!session.mediaEl.id) {
        __youtubeIframeApiSeq += 1;
        session.mediaEl.id = "wall-yt-player-" + __youtubeIframeApiSeq;
    }
    ensureYouTubeIframeApiReady().then(function () {
        if (__activeInlineMediaSession !== session || !session.mediaEl || !(window.YT && typeof window.YT.Player === "function")) {
            return;
        }
        try {
            session.youtubePlayer = new window.YT.Player(session.mediaEl.id, {
                events: {
                    onReady: function (event) {
                        scheduleLiteYoutubeQualityEnforcement(session);
                        emitServerClientTrace("wall_youtube_player_ready", {
                            wallFloating: !!session.wallFloating,
                            quality: event && event.target && typeof event.target.getPlaybackQuality === "function" ? event.target.getPlaybackQuality() : ""
                        });
                    },
                    onStateChange: function (event) {
                        var player = event && event.target;
                        var stateLabel = getYoutubeTraceStateLabel(event && event.data);
                        if (stateLabel === "buffering") {
                            session.bufferingMarks = (session.bufferingMarks || []).filter(function (ts) {
                                return (Date.now() - ts) < 45000;
                            });
                            session.bufferingMarks.push(Date.now());
                        }
                        if (session.lastYoutubeState === stateLabel) {
                            return;
                        }
                        session.lastYoutubeState = stateLabel;
                        emitServerClientTrace("wall_youtube_player_state", {
                            wallFloating: !!session.wallFloating,
                            state: stateLabel,
                            quality: player && typeof player.getPlaybackQuality === "function" ? player.getPlaybackQuality() : "",
                            currentTime: player && typeof player.getCurrentTime === "function" ? Math.round(player.getCurrentTime()) : null,
                            duration: player && typeof player.getDuration === "function" ? Math.round(player.getDuration()) : null,
                            loaded: player && typeof player.getVideoLoadedFraction === "function" ? Number(player.getVideoLoadedFraction()) : null
                        });
                    },
                    onError: function (event) {
                        emitServerClientTrace("wall_youtube_player_error", {
                            wallFloating: !!session.wallFloating,
                            code: event && typeof event.data !== "undefined" ? event.data : null
                        });
                    },
                    onPlaybackQualityChange: function (event) {
                        emitServerClientTrace("wall_youtube_player_quality", {
                            wallFloating: !!session.wallFloating,
                            quality: event && typeof event.data !== "undefined" ? String(event.data) : ""
                        });
                    }
                }
            });
        } catch (playerErr) {
            emitServerClientTrace("wall_youtube_player_bind_error", {
                message: String(playerErr && playerErr.message ? playerErr.message : playerErr || "")
            });
        }
    }).catch(function (apiErr) {
        emitServerClientTrace("wall_youtube_player_api_error", {
            message: String(apiErr && apiErr.message ? apiErr.message : apiErr || "")
        });
    });
}

function setSettingsToggleState(target, enabled) {
    var toggle = target && target.jquery ? target : $(target);
    if (!toggle || !toggle.length) {
        return;
    }
    var icon = toggle.find("span.fa").first();
    if (!icon.length) {
        return;
    }
    icon.toggleClass("fa-check", !!enabled);
}

function syncPrivatePreferenceToggles() {
    setSettingsToggleState("#settingsDisablePrivateMessages", nopm);
    setSettingsToggleState("#settingsDisablePrivateVoiceCalls", nopmcall);
    setSettingsToggleState("#settingsDisablePrivateVideoCalls", nopmvideocall);
}

function togglePrivateMessagesDisabled(target) {
    nopm = !nopm;
    setSettingsToggleState(target, nopm);
    send("busy", { busy: nopm });
}

function togglePrivateVoiceCallsDisabled(target) {
    nopmcall = !nopmcall;
    setSettingsToggleState(target, nopmcall);
    send("pm-call-toggle", { disabled: nopmcall });
}

function togglePrivateVideoCallsDisabled(target) {
    nopmvideocall = !nopmvideocall;
    setSettingsToggleState(target, nopmvideocall);
    send("pm-video-call-toggle", { disabled: nopmvideocall });
}

window.syncPrivatePreferenceToggles = syncPrivatePreferenceToggles;
window.togglePrivateMessagesDisabled = togglePrivateMessagesDisabled;
window.togglePrivateVoiceCallsDisabled = togglePrivateVoiceCallsDisabled;
window.togglePrivateVideoCallsDisabled = togglePrivateVideoCallsDisabled;

var coinTopupState = {
    packages: [],
    agents: [],
    orders: [],
    selectedPackageId: ""
};

var walletCenterState = {
    profile: null,
    summary: {},
    ledger: [],
    orders: [],
    activeTab: "overview",
    ledgerFilter: "all",
    period: "all"
};

function formatCoinTopupDateTime(value) {
    var ts = parseInt(value, 10) || 0;
    if (!ts) {
        return "-";
    }
    try {
        if (typeof moment === "function") {
            return moment(ts).format("YYYY-MM-DD HH:mm");
        }
    } catch (e) { }
    try {
        return new Date(ts).toLocaleString();
    } catch (e2) {
        return "-";
    }
}

function formatCoinTopupMoney(value, currency) {
    var amount = Number(value || 0);
    if (!isFinite(amount)) {
        amount = 0;
    }
    var text = (Math.round(amount * 100) / 100).toFixed(amount % 1 === 0 ? 0 : 2);
    return text + (currency ? (" " + currency) : "");
}

function normalizeTopupCommissionType(value) {
    value = $.trim(String(value || "")).toLowerCase();
    if (value === "percent" || value === "fixed") {
        return value;
    }
    return "spread";
}

function roundTopupClientMoney(value) {
    var amount = Number(value || 0);
    if (!isFinite(amount)) {
        amount = 0;
    }
    return Math.round(amount * 10000) / 10000;
}

function calculateTopupAgentPricingClient(basePrice, agent) {
    var normalizedBase = Math.max(0, roundTopupClientMoney(basePrice));
    var commissionType = normalizeTopupCommissionType(agent && agent.commission_type);
    var commissionValue = Math.max(0, roundTopupClientMoney(agent && agent.commission_value));
    var agentProfit = 0;
    if (commissionType === "fixed") {
        agentProfit = Math.max(0, commissionValue - normalizedBase);
    } else if (commissionType === "percent") {
        agentProfit = (normalizedBase * commissionValue) / 100;
    } else {
        agentProfit = commissionValue;
    }
    agentProfit = Math.max(0, roundTopupClientMoney(agentProfit));
    return {
        base_price_local: normalizedBase,
        customer_price_local: normalizedBase,
        agent_profit_local: agentProfit,
        agent_commission_type: commissionType,
        agent_commission_value: commissionValue
    };
}

function buildTopupCommissionLabel(agent, pricing, currency) {
    var commissionType = normalizeTopupCommissionType(agent && agent.commission_type);
    var commissionValue = roundTopupClientMoney(agent && agent.commission_value);
    if (commissionType === "percent") {
        return "عمولة الوكيل: " + (commissionValue % 1 === 0 ? commissionValue.toFixed(0) : commissionValue.toFixed(2)) + "%";
    }
    if (commissionType === "fixed") {
        return "عمولة ثابتة: " + formatCoinTopupMoney(pricing.agent_profit_local, currency);
    }
    return "عمولة إضافية: " + formatCoinTopupMoney(pricing.agent_profit_local, currency);
}

function buildTopupOrderPriceSummary(basePrice, customerPrice, currency, profit) {
    var baseAmount = roundTopupClientMoney(basePrice);
    var finalAmount = roundTopupClientMoney(customerPrice != null ? customerPrice : baseAmount);
    var profitAmount = roundTopupClientMoney(profit != null ? profit : (finalAmount - baseAmount));
    var parts = ["السعر: " + formatCoinTopupMoney(finalAmount, currency)];
    if (Math.abs(finalAmount - baseAmount) >= 0.0001) {
        parts.push("الأساسي: " + formatCoinTopupMoney(baseAmount, currency));
    }
    if (Math.abs(profitAmount) >= 0.0001) {
        parts.push("هامش الوكيل: " + formatCoinTopupMoney(profitAmount, currency));
    }
    return parts.join(" | ");
}

function getCoinTopupStatusLabel(status) {
    switch (String(status || "").toLowerCase()) {
        case "approved":
            return "تم الاعتماد";
        case "rejected":
            return "مرفوض";
        case "cancelled":
            return "ملغي";
        default:
            return "بانتظار الاعتماد";
    }
}

function getCoinTopupStatusColor(status) {
    switch (String(status || "").toLowerCase()) {
        case "approved":
            return "#15803d";
        case "rejected":
            return "#b91c1c";
        case "cancelled":
            return "#6b7280";
        default:
            return "#b36b00";
    }
}

function getCompatibleTopupAgents(packageRow) {
    var countryCode = String(packageRow && packageRow.country_code || "").trim().toUpperCase();
    return $.grep(coinTopupState.agents || [], function (agent) {
        if (!agent || !agent.id) {
            return false;
        }
        if (!$.isArray(agent.payment_methods) || !agent.payment_methods.length) {
            return false;
        }
        var agentCountry = String(agent.country_code || "").trim().toUpperCase();
        if (!countryCode) {
            return true;
        }
        return !agentCountry || agentCountry === countryCode;
    });
}

function buildTopupMethodDisplay(methodName, accountName, identifier) {
    var parts = [];
    if (methodName) {
        parts.push(String(methodName));
    }
    if (accountName) {
        parts.push(String(accountName));
    }
    if (identifier) {
        parts.push(String(identifier));
    }
    return parts.join(" | ");
}

function buildTopupReceiptUrl(receiptPath) {
    var value = $.trim(String(receiptPath || ""));
    if (!value) {
        return "";
    }
    return encodeURI(value);
}

function openCoinTopupModal() {
    if (!token) {
        alert("يجب تسجيل الدخول أولاً");
        return;
    }
    ensureCoinTopupModalShell();
    ensureCoinTopupCheckoutModalShell();
    $("#coinTopupCheckoutModal").modal("hide");
    if ($("#coinWalletCenterModal").hasClass("in")) {
        $("#coinWalletCenterModal").one("hidden.bs.modal", function () {
            $("#coinTopupModal").modal("show");
            loadCoinTopupDashboard();
        });
        $("#coinWalletCenterModal").modal("hide");
        return;
    }
    $("#coinTopupModal").modal("show");
    loadCoinTopupDashboard();
}

function getWalletLedgerEventLabel(eventType) {
    switch (String(eventType || "").toLowerCase()) {
        case "gift_send":
            return "إرسال هدية";
        case "gift_receive":
            return "استلام هدية";
        case "topup_order_receive":
            return "استلام شحن";
        case "topup_order_sale":
            return "خصم شحن";
        case "secret_admin_add":
            return "إضافة إدارية";
        case "transfer_to_agent":
            return "تحويل إلى وكيل";
        case "owner_transfer_in":
            return "إضافة من المالك";
        default:
            return "حركة على الرصيد";
    }
}

function getWalletLedgerFilterLabel(filterKey) {
    switch (String(filterKey || "").toLowerCase()) {
        case "gift":
            return "الهدايا";
        case "topup":
            return "الشحن";
        case "admin":
            return "الإداري";
        case "spend":
            return "المصروف";
        default:
            return "الكل";
    }
}

function getWalletLedgerCategory(eventType, amount) {
    var type = String(eventType || "").toLowerCase();
    if (type === "gift_send" || type === "gift_receive") {
        return "gift";
    }
    if (type === "topup_order_receive" || type === "topup_order_sale") {
        return "topup";
    }
    if (type === "secret_admin_add" || type === "owner_transfer_in" || type === "transfer_to_agent") {
        return "admin";
    }
    if ((parseInt(amount, 10) || 0) < 0) {
        return "spend";
    }
    return "all";
}

function getWalletCenterFilteredLedger() {
    var filterKey = String(walletCenterState.ledgerFilter || "all").toLowerCase();
    var rows = getWalletCenterPeriodLedger();
    if (filterKey === "all") {
        return rows;
    }
    return $.grep(rows, function (row) {
        return getWalletLedgerCategory(row && row.event_type, row && row.amount) === filterKey;
    });
}

function getWalletCenterGiftRows() {
    var rows = getWalletCenterPeriodLedger();
    return $.grep(rows, function (row) {
        var type = String(row && row.event_type || "").toLowerCase();
        return type === "gift_send" || type === "gift_receive";
    });
}

function getWalletCenterPeriodLabel(periodKey) {
    switch (String(periodKey || "").toLowerCase()) {
        case "today":
            return "اليوم";
        case "7d":
            return "آخر 7 أيام";
        case "30d":
            return "آخر 30 يوم";
        default:
            return "كل الفترة";
    }
}

function getWalletCenterPeriodStart(periodKey) {
    var now = Date.now();
    var current = new Date(now);
    if (periodKey === "today") {
        return new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
    }
    if (periodKey === "7d") {
        return now - (7 * 24 * 60 * 60 * 1000);
    }
    if (periodKey === "30d") {
        return now - (30 * 24 * 60 * 60 * 1000);
    }
    return 0;
}

function isWalletCenterRowInPeriod(timestamp, periodKey) {
    var start = getWalletCenterPeriodStart(periodKey);
    var ts = parseInt(timestamp, 10) || 0;
    if (!start) {
        return true;
    }
    return ts >= start;
}

function getWalletCenterPeriodLedger() {
    var rows = $.isArray(walletCenterState.ledger) ? walletCenterState.ledger : [];
    var periodKey = String(walletCenterState.period || "all").toLowerCase();
    if (periodKey === "all") {
        return rows;
    }
    return $.grep(rows, function (row) {
        return isWalletCenterRowInPeriod(row && row.created_at, periodKey);
    });
}

function getWalletCenterPeriodOrders() {
    var rows = $.isArray(walletCenterState.orders) ? walletCenterState.orders : [];
    var periodKey = String(walletCenterState.period || "all").toLowerCase();
    if (periodKey === "all") {
        return rows;
    }
    return $.grep(rows, function (row) {
        return isWalletCenterRowInPeriod(row && row.requested_at, periodKey);
    });
}

function getWalletCenterPeriodBalances() {
    var rows = getWalletCenterPeriodLedger().slice(0);
    var profile = walletCenterState.profile || {};
    if (!rows.length) {
        return {
            opening: Math.max(0, parseInt(profile.coins, 10) || 0),
            closing: Math.max(0, parseInt(profile.coins, 10) || 0)
        };
    }
    rows.sort(function (a, b) {
        var ta = parseInt(a && a.created_at, 10) || 0;
        var tb = parseInt(b && b.created_at, 10) || 0;
        if (ta === tb) {
            return (parseInt(a && a.id, 10) || 0) - (parseInt(b && b.id, 10) || 0);
        }
        return ta - tb;
    });
    return {
        opening: Math.max(0, parseInt(rows[0] && rows[0].before_balance, 10) || 0),
        closing: Math.max(0, parseInt(rows[rows.length - 1] && rows[rows.length - 1].after_balance, 10) || 0)
    };
}

function setWalletCenterTab(tabName) {
    walletCenterState.activeTab = String(tabName || "overview").toLowerCase() === "gifts" ? "gifts" : "overview";
    renderCoinWalletCenterTabs();
    renderCoinWalletCenterSections();
}

function setWalletLedgerFilter(filterKey) {
    walletCenterState.ledgerFilter = String(filterKey || "all").toLowerCase();
    renderCoinWalletCenterLedger();
}

function setWalletCenterPeriod(periodKey) {
    walletCenterState.period = String(periodKey || "all").toLowerCase();
    renderCoinWalletCenterDashboard();
}

function getWalletLedgerTone(amount) {
    return (parseInt(amount, 10) || 0) >= 0
        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
        : "border-rose-200 bg-rose-50 text-rose-700";
}

function openCoinWalletCenterModal() {
    if (!token) {
        alert("يجب تسجيل الدخول أولاً");
        return;
    }
    ensureCoinWalletCenterModalShell();
    $("#coinTopupCheckoutModal").modal("hide");
    if ($("#coinTopupModal").hasClass("in")) {
        $("#coinTopupModal").one("hidden.bs.modal", function () {
            $("#coinWalletCenterModal").modal("show");
            loadCoinWalletCenterDashboard();
        });
        $("#coinTopupModal").modal("hide");
        return;
    }
    $("#coinWalletCenterModal").modal("show");
    loadCoinWalletCenterDashboard();
}

function ensureCoinWalletCenterModalShell() {
    if ($("#coinWalletCenterModal").length) {
        return;
    }
    $("body").append(
        '<div class="modal" id="coinWalletCenterModal" role="dialog" dir="rtl" style="z-index: 2165;">' +
        '<div class="modal-dialog w-[95vw] max-w-6xl mx-auto my-4 sm:my-8">' +
        '<div class="modal-content overflow-hidden rounded-[30px] border border-slate-200 bg-slate-50 shadow-[0_35px_90px_rgba(15,23,42,0.28)]">' +
        '<div class="flex flex-col gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">' +
        '<div class="min-w-0">' +
        '<div class="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-700"><i class="fa fa-diamond"></i><span>مركز المحفظة</span></div>' +
        '<h3 class="mt-3 mb-0 truncate text-xl font-black text-slate-900 sm:text-2xl">محفظتك بشكل أوضح وأجمل</h3>' +
        '<p class="mt-2 mb-0 max-w-2xl text-sm leading-7 text-slate-500">عرض موحد للرصيد الحالي وسجل العمليات وطلبات الشحن داخل نافذة واحدة سريعة ومتجاوبة.</p>' +
        '</div>' +
        '<div class="flex items-center gap-2 self-start lg:self-auto">' +
        '<button type="button" onclick="openCoinTopupModal();" class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800"><i class="fa fa-credit-card"></i><span>شراء الكوينز</span></button>' +
        '<button type="button" onclick="loadCoinWalletCenterDashboard();" class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800"><i class="fa fa-refresh"></i><span>تحديث</span></button>' +
        '<button type="button" onclick="$(\'#coinWalletCenterModal\').modal(\'hide\');" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-700"><i class="fa fa-times"></i></button>' +
        '</div>' +
        '</div>' +
        '<div class="modal-body space-y-6 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.12),_transparent_28%),linear-gradient(to_bottom,_#f8fafc,_#ffffff,_#f1f5f9)] px-4 py-4 sm:px-6 sm:py-6">' +
        '<div id="coinWalletCenterHero"></div>' +
        '<div id="coinWalletCenterStatement"></div>' +
        '<div id="coinWalletCenterActions" class="flex flex-wrap items-center gap-3"></div>' +
        '<div id="coinWalletCenterPeriods" class="flex flex-wrap items-center gap-3"></div>' +
        '<div id="coinWalletCenterTabs" class="flex flex-wrap items-center gap-3"></div>' +
        '<div class="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">' +
        '<section id="coinWalletCenterLedgerSection" class="space-y-4">' +
        '<div class="flex items-center justify-between"><div><h4 class="m-0 text-base font-black text-slate-900 sm:text-lg">سجل العمليات</h4><p class="mt-1 mb-0 text-sm text-slate-500">كل حركة دخلت أو خرجت من الرصيد.</p></div></div>' +
        '<div id="coinWalletCenterLedgerFilters" class="flex flex-wrap gap-2"></div>' +
        '<div id="coinWalletCenterLedger" class="space-y-3"></div>' +
        '</section>' +
        '<section id="coinWalletCenterOrdersSection" class="space-y-4">' +
        '<div class="flex items-center justify-between"><div><h4 class="m-0 text-base font-black text-slate-900 sm:text-lg">طلبات الشحن</h4><p class="mt-1 mb-0 text-sm text-slate-500">متابعة مباشرة لحالات الطلبات وأسباب الرفض أو الإلغاء.</p></div></div>' +
        '<div id="coinWalletCenterOrders" class="space-y-3"></div>' +
        '</section>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>'
    );
}

function loadCoinWalletCenterDashboard() {
    ensureCoinWalletCenterModalShell();
    $("#coinWalletCenterHero").html('<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"><div class="h-40 animate-pulse rounded-[28px] border border-slate-200 bg-white"></div><div class="h-40 animate-pulse rounded-[28px] border border-slate-200 bg-white"></div><div class="h-40 animate-pulse rounded-[28px] border border-slate-200 bg-white"></div><div class="h-40 animate-pulse rounded-[28px] border border-slate-200 bg-white"></div></div>');
    $("#coinWalletCenterStatement").html("");
    $("#coinWalletCenterActions").html("");
    $("#coinWalletCenterPeriods").html("");
    $("#coinWalletCenterTabs").html("");
    $("#coinWalletCenterLedgerFilters").html("");
    $("#coinWalletCenterLedger").html('<div class="rounded-[24px] border border-slate-200 bg-white p-5 text-sm text-slate-500">جاري تحميل سجل العمليات...</div>');
    $("#coinWalletCenterOrders").html('<div class="rounded-[24px] border border-slate-200 bg-white p-5 text-sm text-slate-500">جاري تحميل طلبات الشحن...</div>');
    $.get("/wallet/center.nd?cmd=dashboard&token=" + encodeURIComponent(token) + "&rnd=" + Date.now(), function (d) {
        var jq = normalizeTopupAjaxResponse(d);
        if (jq.err) {
            $("#coinWalletCenterHero").html('<div class="rounded-[24px] border border-rose-200 bg-rose-50 p-5 text-sm font-bold text-rose-700">' + escapeHtml(jq.msg || "تعذر تحميل بيانات المحفظة") + "</div>");
            $("#coinWalletCenterLedger").html("");
            $("#coinWalletCenterOrders").html("");
            return;
        }
        walletCenterState.profile = jq.data && jq.data.profile ? jq.data.profile : null;
        walletCenterState.summary = jq.data && jq.data.summary ? jq.data.summary : {};
        walletCenterState.ledger = $.isArray(jq.data && jq.data.ledger) ? jq.data.ledger : [];
        walletCenterState.orders = $.isArray(jq.data && jq.data.orders) ? jq.data.orders : [];
        walletCenterState.activeTab = "overview";
        walletCenterState.ledgerFilter = "all";
        walletCenterState.period = "all";
        renderCoinWalletCenterDashboard();
    }).fail(function () {
        $("#coinWalletCenterHero").html('<div class="rounded-[24px] border border-rose-200 bg-rose-50 p-5 text-sm font-bold text-rose-700">تعذر الاتصال بالسيرفر</div>');
        $("#coinWalletCenterLedger").html("");
        $("#coinWalletCenterOrders").html("");
    });
}

function renderCoinWalletCenterDashboard() {
    renderCoinWalletCenterHero();
    renderCoinWalletCenterStatement();
    renderCoinWalletCenterActions();
    renderCoinWalletCenterPeriods();
    renderCoinWalletCenterTabs();
    renderCoinWalletCenterSections();
}

function buildWalletCenterSummaryText() {
    var profile = walletCenterState.profile || {};
    var periodLabel = getWalletCenterPeriodLabel(walletCenterState.period || "all");
    var balances = getWalletCenterPeriodBalances();
    var orders = getWalletCenterPeriodOrders();
    var ledger = getWalletCenterPeriodLedger();
    var gifts = getWalletCenterGiftRows();
    var approvedCoins = buildWalletOrderMetrics().approvedCoins || 0;
    return [
        "كشف حساب المحفظة",
        "المستخدم: " + (profile.topic || profile.username || "-"),
        "الفترة: " + periodLabel,
        "الرصيد الحالي: " + formatCoinNumber(profile.coins || 0) + " coin",
        "الرصيد الافتتاحي: " + formatCoinNumber(balances.opening || 0) + " coin",
        "الرصيد الختامي: " + formatCoinNumber(balances.closing || 0) + " coin",
        "إجمالي الحركات: " + ledger.length,
        "طلبات الشحن: " + orders.length,
        "إجمالي الكوين المعتمد: " + formatCoinNumber(approvedCoins),
        "الهدايا: " + gifts.length
    ].join("\n");
}

function renderCoinWalletCenterStatement() {
    var wrap = $("#coinWalletCenterStatement");
    var balances = getWalletCenterPeriodBalances();
    var delta = Math.max(0, balances.closing - balances.opening);
    wrap.html(
        '<div class="grid grid-cols-1 gap-4 lg:grid-cols-3">' +
        '<div class="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.05)]"><div class="text-xs font-bold text-slate-500">الرصيد الافتتاحي</div><div class="mt-3 text-3xl font-black text-slate-900">' + escapeHtml(formatCoinNumber(balances.opening || 0)) + '</div><div class="mt-2 text-sm text-slate-500">coin</div></div>' +
        '<div class="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.05)]"><div class="text-xs font-bold text-slate-500">الرصيد الختامي</div><div class="mt-3 text-3xl font-black text-slate-900">' + escapeHtml(formatCoinNumber(balances.closing || 0)) + '</div><div class="mt-2 text-sm text-slate-500">coin</div></div>' +
        '<div class="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.05)]"><div class="text-xs font-bold text-slate-500">صافي التغير</div><div class="mt-3 text-3xl font-black ' + (balances.closing >= balances.opening ? 'text-emerald-600' : 'text-rose-600') + '">' + escapeHtml((balances.closing >= balances.opening ? "+" : "-") + formatCoinNumber(Math.abs((balances.closing || 0) - (balances.opening || 0)))) + '</div><div class="mt-2 text-sm text-slate-500">خلال ' + escapeHtml(getWalletCenterPeriodLabel(walletCenterState.period || "all")) + "</div></div>" +
        '</div>'
    );
}

function renderCoinWalletCenterActions() {
    var wrap = $("#coinWalletCenterActions");
    wrap.empty();
    $.each([
        { label: "نسخ الملخص", icon: "fa-copy", action: copyWalletCenterSummary, tone: "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100" },
        { label: "تصدير CSV", icon: "fa-download", action: exportWalletCenterCsv, tone: "border-sky-200 bg-sky-50 text-sky-700 hover:border-sky-300 hover:bg-sky-100" },
        { label: "طباعة الكشف", icon: "fa-print", action: printWalletCenterStatement, tone: "border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-300 hover:bg-amber-100" }
    ], function (_, item) {
        var btn = $('<button type="button" class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition"></button>');
        btn.attr("class", "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition " + item.tone);
        btn.append('<i class="fa ' + item.icon + '"></i><span>' + escapeHtml(item.label) + "</span>");
        btn.on("click", item.action);
        wrap.append(btn);
    });
}

function copyWalletCenterSummary() {
    var text = buildWalletCenterSummaryText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
            alert("تم نسخ ملخص المحفظة");
        }).catch(function () {
            alert(text);
        });
        return;
    }
    alert(text);
}

function csvEscape(value) {
    var text = String(value == null ? "" : value);
    if (/[",\n]/.test(text)) {
        return '"' + text.replace(/"/g, '""') + '"';
    }
    return text;
}

function exportWalletCenterCsv() {
    var rows = [];
    var ledger = getWalletCenterFilteredLedger();
    var orders = getWalletCenterPeriodOrders();
    rows.push(["Statement", buildWalletCenterSummaryText()]);
    rows.push([]);
    rows.push(["Ledger"]);
    rows.push(["Type", "Amount", "Before", "After", "Date", "Note"]);
    $.each(ledger, function (_, row) {
        rows.push([
            getWalletLedgerEventLabel(row.event_type),
            parseInt(row.amount, 10) || 0,
            parseInt(row.before_balance, 10) || 0,
            parseInt(row.after_balance, 10) || 0,
            formatCoinTopupDateTime(row.created_at),
            row.note || ""
        ]);
    });
    rows.push([]);
    rows.push(["Orders"]);
    rows.push(["Order No", "Package", "Coins", "Status", "Agent", "Requested At"]);
    $.each(orders, function (_, row) {
        rows.push([
            row.order_no || "",
            row.package_title || "",
            parseInt(row.package_coins, 10) || 0,
            getCoinTopupStatusLabel(row.status),
            row.agent_name || "",
            formatCoinTopupDateTime(row.requested_at)
        ]);
    });
    var csv = $.map(rows, function (row) {
        return $.map(row || [], csvEscape).join(",");
    }).join("\r\n");
    var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "wallet-statement-" + String(walletCenterState.period || "all") + ".csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1500);
}

function printWalletCenterStatement() {
    var profile = walletCenterState.profile || {};
    var balances = getWalletCenterPeriodBalances();
    var ledger = getWalletCenterFilteredLedger();
    var orders = getWalletCenterPeriodOrders();
    var win = window.open("", "_blank", "width=1080,height=760");
    if (!win) {
        alert("تعذر فتح نافذة الطباعة");
        return;
    }
    var ledgerRows = $.map(ledger, function (row) {
        return "<tr><td>" + escapeHtml(getWalletLedgerEventLabel(row.event_type)) + "</td><td>" + escapeHtml((parseInt(row.amount, 10) || 0) + "") + "</td><td>" + escapeHtml(formatCoinTopupDateTime(row.created_at)) + "</td><td>" + escapeHtml(row.note || "") + "</td></tr>";
    }).join("");
    var orderRows = $.map(orders, function (row) {
        return "<tr><td>" + escapeHtml(row.order_no || "") + "</td><td>" + escapeHtml(row.package_title || "") + "</td><td>" + escapeHtml(formatCoinNumber(row.package_coins || 0)) + "</td><td>" + escapeHtml(getCoinTopupStatusLabel(row.status)) + "</td></tr>";
    }).join("");
    win.document.write(
        '<html dir="rtl"><head><title>كشف المحفظة</title><meta charset="utf-8"><style>body{font-family:Tahoma,Arial,sans-serif;padding:24px;color:#0f172a}h1{font-size:24px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #cbd5e1;padding:10px;text-align:right;font-size:13px}th{background:#f8fafc}.box{border:1px solid #cbd5e1;border-radius:14px;padding:14px;margin:12px 0;background:#fff}</style></head><body>' +
        '<h1>كشف حساب المحفظة</h1>' +
        '<div class="box">المستخدم: ' + escapeHtml(profile.topic || profile.username || "-") + '<br>الفترة: ' + escapeHtml(getWalletCenterPeriodLabel(walletCenterState.period || "all")) + '<br>الرصيد الافتتاحي: ' + escapeHtml(formatCoinNumber(balances.opening || 0)) + ' coin<br>الرصيد الختامي: ' + escapeHtml(formatCoinNumber(balances.closing || 0)) + ' coin</div>' +
        '<div class="box"><strong>سجل العمليات</strong><table><thead><tr><th>النوع</th><th>المبلغ</th><th>التاريخ</th><th>الوصف</th></tr></thead><tbody>' + ledgerRows + '</tbody></table></div>' +
        '<div class="box"><strong>طلبات الشحن</strong><table><thead><tr><th>رقم الطلب</th><th>الباقة</th><th>الكوينز</th><th>الحالة</th></tr></thead><tbody>' + orderRows + "</tbody></table></div>" +
        '</body></html>'
    );
    win.document.close();
    win.focus();
    setTimeout(function () {
        win.print();
    }, 250);
}

function renderCoinWalletCenterPeriods() {
    var wrap = $("#coinWalletCenterPeriods");
    wrap.empty();
    $.each(["all", "today", "7d", "30d"], function (_, periodKey) {
        var isActive = String(walletCenterState.period || "all") === periodKey;
        var btn = $('<button type="button" class="rounded-full border px-4 py-2 text-xs font-extrabold transition sm:text-sm"></button>');
        btn.attr("class", "rounded-full border px-4 py-2 text-xs font-extrabold transition sm:text-sm " + (isActive ? "border-amber-500 bg-amber-500 text-white shadow-[0_12px_24px_rgba(245,158,11,0.22)]" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100"));
        btn.text(getWalletCenterPeriodLabel(periodKey));
        btn.on("click", function () {
            setWalletCenterPeriod(periodKey);
        });
        wrap.append(btn);
    });
}

function renderCoinWalletCenterTabs() {
    var wrap = $("#coinWalletCenterTabs");
    var giftRows = getWalletCenterGiftRows();
    var ledgerRows = getWalletCenterPeriodLedger();
    wrap.empty();
    $.each([
        { key: "overview", label: "نظرة عامة", count: ledgerRows.length },
        { key: "gifts", label: "الهدايا", count: giftRows.length }
    ], function (_, tab) {
        var isActive = String(walletCenterState.activeTab || "overview") === tab.key;
        var btn = $('<button type="button" class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition"></button>');
        btn.attr("class", "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition " + (isActive ? "border-slate-900 bg-slate-900 text-white shadow-[0_10px_25px_rgba(15,23,42,0.16)]" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100"));
        btn.append('<span>' + escapeHtml(tab.label) + '</span><span class="inline-flex min-w-[28px] items-center justify-center rounded-full bg-white/15 px-2 py-1 text-xs ' + (isActive ? "text-white" : "bg-slate-100 text-slate-500") + '">' + escapeHtml(String(tab.count || 0)) + "</span>");
        btn.on("click", function () {
            setWalletCenterTab(tab.key);
        });
        wrap.append(btn);
    });
}

function renderCoinWalletCenterSections() {
    var activeTab = String(walletCenterState.activeTab || "overview");
    if (activeTab === "gifts") {
        $("#coinWalletCenterLedgerSection").addClass("xl:col-span-2");
        $("#coinWalletCenterOrdersSection").hide();
        renderCoinWalletCenterGiftSection();
        return;
    }
    $("#coinWalletCenterLedgerSection").removeClass("xl:col-span-2");
    $("#coinWalletCenterOrdersSection").show();
    renderCoinWalletCenterLedger();
    renderCoinWalletCenterOrders();
}

function renderCoinWalletCenterHero() {
    var profile = walletCenterState.profile || {};
    var summary = walletCenterState.summary || {};
    var hero = $("#coinWalletCenterHero");
    var periodLedger = getWalletCenterPeriodLedger();
    var periodOrders = getWalletCenterPeriodOrders();
    var giftRows = getWalletCenterGiftRows();
    var giftReceived = 0;
    var giftSent = 0;
    var periodAdded = 0;
    var periodSpent = 0;
    var periodPending = 0;
    var periodApproved = 0;
    $.each(giftRows, function (_, row) {
        var amount = parseInt(row && row.amount, 10) || 0;
        if (amount >= 0) {
            giftReceived += amount;
        } else {
            giftSent += Math.abs(amount);
        }
    });
    $.each(periodLedger, function (_, row) {
        var amount = parseInt(row && row.amount, 10) || 0;
        if (amount >= 0) {
            periodAdded += amount;
        } else {
            periodSpent += Math.abs(amount);
        }
    });
    $.each(periodOrders, function (_, row) {
        var status = String(row && row.status || "").toLowerCase();
        if (status === "approved") {
            periodApproved += 1;
        } else if (status !== "rejected" && status !== "cancelled") {
            periodPending += 1;
        }
    });
    hero.empty();
    var cards = $('<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"></div>');
    cards.append(
        $('<div class="relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_22px_45px_rgba(15,23,42,0.22)]"></div>')
            .append('<div class="absolute -top-8 left-[-18px] h-28 w-28 rounded-full bg-amber-400/20 blur-2xl"></div>')
            .append('<div class="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-sky-400/10 blur-2xl"></div>')
            .append('<div class="relative"><div class="text-xs font-bold text-slate-300">الرصيد الحالي</div><div class="mt-3 text-4xl font-black tracking-tight text-white">' + escapeHtml(formatCoinNumber(profile.coins || 0)) + '</div><div class="mt-2 text-sm text-slate-300">coin</div><div class="mt-4 text-xs leading-6 text-slate-400">' + escapeHtml(profile.topic || profile.username || "المستخدم الحالي") + '<br>' + escapeHtml(getWalletCenterPeriodLabel(walletCenterState.period || "all")) + "</div></div>")
    );
    cards.append('<div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"><div class="text-xs font-bold text-slate-500">طلبات الشحن</div><div class="mt-3 text-3xl font-black text-slate-900">' + escapeHtml(String(periodOrders.length || 0)) + '</div><div class="mt-3 text-sm leading-7 text-slate-500">قيد الانتظار: <span class="font-extrabold text-amber-600">' + escapeHtml(String(periodPending || 0)) + '</span> | المعتمدة: <span class="font-extrabold text-emerald-600">' + escapeHtml(String(periodApproved || 0)) + "</span></div></div>");
    cards.append('<div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"><div class="text-xs font-bold text-slate-500">الهدايا</div><div class="mt-3 text-3xl font-black text-amber-500">' + escapeHtml(String(giftRows.length || 0)) + '</div><div class="mt-3 text-sm leading-7 text-slate-500">استلمت <span class="font-extrabold text-emerald-600">' + escapeHtml(formatCoinNumber(giftReceived)) + '</span> وأرسلت <span class="font-extrabold text-rose-600">' + escapeHtml(formatCoinNumber(giftSent)) + "</span></div></div>");
    cards.append('<div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"><div class="text-xs font-bold text-slate-500">إجمالي الرصيد المتحرك</div><div class="mt-3 text-3xl font-black text-slate-900">' + escapeHtml(formatCoinNumber(periodAdded + periodSpent)) + '</div><div class="mt-3 text-sm leading-7 text-slate-500">داخل ' + escapeHtml(getWalletCenterPeriodLabel(walletCenterState.period || "all")) + ': دخل <span class="font-extrabold text-emerald-600">' + escapeHtml(formatCoinNumber(periodAdded)) + '</span> وخرج <span class="font-extrabold text-rose-600">' + escapeHtml(formatCoinNumber(periodSpent)) + "</span></div></div>");
    hero.append(cards);
}

function buildWalletMetaChip(label, value, toneClass) {
    if (!value && value !== 0) {
        return "";
    }
    return '<div class="rounded-full border px-3 py-1 text-xs font-bold ' + (toneClass || "border-slate-200 bg-slate-50 text-slate-600") + '">' + escapeHtml(label) + ': ' + escapeHtml(String(value)) + "</div>";
}

function parseWalletLedgerNoteDetails(row) {
    var note = String(row && row.note || "");
    var details = [];
    var match;
    if (String(row && row.event_type || "").toLowerCase() === "gift_send") {
        match = note.match(/gift to #(\d+)\s+qty=(\d+)/i);
        if (match) {
            details.push({ label: "إلى المستخدم", value: "#" + match[1], tone: "border-amber-200 bg-amber-50 text-amber-700" });
            details.push({ label: "الكمية", value: match[2], tone: "border-slate-200 bg-slate-50 text-slate-600" });
        }
    } else if (String(row && row.event_type || "").toLowerCase() === "gift_receive") {
        match = note.match(/gift from #(\d+)\s+qty=(\d+)\s+recv=(\d+)\s+fee=(\d+)/i);
        if (match) {
            details.push({ label: "من المستخدم", value: "#" + match[1], tone: "border-emerald-200 bg-emerald-50 text-emerald-700" });
            details.push({ label: "الكمية", value: match[2], tone: "border-slate-200 bg-slate-50 text-slate-600" });
            details.push({ label: "المستلم", value: match[3] + " coin", tone: "border-emerald-200 bg-emerald-50 text-emerald-700" });
            details.push({ label: "الرسوم", value: match[4] + " coin", tone: "border-rose-200 bg-rose-50 text-rose-700" });
        }
    } else if (String(row && row.event_type || "").toLowerCase() === "topup_order_receive") {
        match = note.match(/topup order\s+([A-Z0-9]+)\s+via agent #(\d+)/i);
        if (match) {
            details.push({ label: "رقم الطلب", value: match[1], tone: "border-sky-200 bg-sky-50 text-sky-700" });
            details.push({ label: "الوكيل", value: "#" + match[2], tone: "border-slate-200 bg-slate-50 text-slate-600" });
        }
    }
    if (row && row.counterparty_idreg) {
        details.push({ label: "الطرف الآخر", value: "#" + row.counterparty_idreg, tone: "border-slate-200 bg-slate-50 text-slate-600" });
    }
    if (row && row.txid) {
        details.push({ label: "TX", value: String(row.txid).slice(-10), tone: "border-slate-200 bg-slate-50 text-slate-500" });
    }
    return details;
}

function buildWalletOrderMetrics() {
    var periodOrders = getWalletCenterPeriodOrders();
    var metrics = {
        approved: 0,
        pending: 0,
        rejected: 0,
        cancelled: 0,
        approvedCoins: 0
    };
    $.each(periodOrders, function (_, order) {
        var status = String(order && order.status || "").toLowerCase();
        if (status === "approved") {
            metrics.approved += 1;
            metrics.approvedCoins += Math.max(0, parseInt(order.package_coins, 10) || 0);
        } else if (status === "rejected") {
            metrics.rejected += 1;
        } else if (status === "cancelled") {
            metrics.cancelled += 1;
        } else {
            metrics.pending += 1;
        }
    });
    return metrics;
}

function renderCoinWalletCenterLedger() {
    var wrap = $("#coinWalletCenterLedger");
    var filteredRows = getWalletCenterFilteredLedger();
    wrap.empty();
    renderCoinWalletCenterLedgerFilters();
    if (!filteredRows.length) {
        wrap.html('<div class="rounded-[24px] border border-dashed border-slate-300 bg-white/90 p-8 text-center text-sm font-bold text-slate-500">لا توجد حركات رصيد حتى الآن</div>');
        return;
    }
    $.each(filteredRows, function (_, row) {
        var amount = parseInt(row.amount, 10) || 0;
        var amountText = (amount >= 0 ? "+" : "-") + formatCoinNumber(Math.abs(amount));
        var metaDetails = parseWalletLedgerNoteDetails(row);
        var item = $('<div class="rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.05)] sm:p-5"></div>');
        item.append(
            '<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">' +
            '<div class="min-w-0">' +
            '<div class="text-base font-black text-slate-900">' + escapeHtml(getWalletLedgerEventLabel(row.event_type)) + '</div>' +
            '<div class="mt-1 text-sm leading-7 text-slate-500">' + escapeHtml(row.note || "تم تسجيل حركة جديدة على المحفظة") + '</div>' +
            '</div>' +
            '<div class="inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-black ' + getWalletLedgerTone(amount) + '">' + escapeHtml(amountText) + ' coin</div>' +
            '</div>'
        );
        if (metaDetails.length) {
            var chips = $('<div class="mt-4 flex flex-wrap gap-2"></div>');
            $.each(metaDetails, function (_, detail) {
                chips.append(buildWalletMetaChip(detail.label, detail.value, detail.tone));
            });
            item.append(chips);
        }
        item.append('<div class="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-500 sm:grid-cols-3"><div class="rounded-2xl bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-400">قبل العملية</div><div class="mt-1 font-extrabold text-slate-800">' + escapeHtml(formatCoinNumber(row.before_balance || 0)) + '</div></div><div class="rounded-2xl bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-400">بعد العملية</div><div class="mt-1 font-extrabold text-slate-800">' + escapeHtml(formatCoinNumber(row.after_balance || 0)) + '</div></div><div class="rounded-2xl bg-slate-50 px-4 py-3"><div class="text-xs font-bold text-slate-400">التاريخ</div><div class="mt-1 font-extrabold text-slate-800">' + escapeHtml(formatCoinTopupDateTime(row.created_at)) + "</div></div></div>");
        if (row.gift_file) {
            item.append('<div class="mt-4 text-sm font-bold text-sky-700"><a href="' + escapeHtml(row.gift_file) + '" target="_blank" rel="noopener">عرض ملف الهدية</a></div>');
        }
        wrap.append(item);
    });
}

function renderCoinWalletCenterLedgerFilters() {
    var wrap = $("#coinWalletCenterLedgerFilters");
    wrap.empty();
    $.each(["all", "gift", "topup", "admin", "spend"], function (_, filterKey) {
        var isActive = String(walletCenterState.ledgerFilter || "all") === filterKey;
        var btn = $('<button type="button" class="rounded-full border px-4 py-2 text-xs font-extrabold transition sm:text-sm"></button>');
        btn.attr("class", "rounded-full border px-4 py-2 text-xs font-extrabold transition sm:text-sm " + (isActive ? "border-sky-600 bg-sky-600 text-white shadow-[0_12px_24px_rgba(2,132,199,0.2)]" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-100"));
        btn.text(getWalletLedgerFilterLabel(filterKey));
        btn.on("click", function () {
            setWalletLedgerFilter(filterKey);
        });
        wrap.append(btn);
    });
}

function renderCoinWalletCenterGiftSection() {
    var wrap = $("#coinWalletCenterLedger");
    var filterWrap = $("#coinWalletCenterLedgerFilters");
    var rows = getWalletCenterGiftRows();
    var received = 0;
    var sent = 0;
    var titleWrap = $("#coinWalletCenterLedgerSection").find("h4").first();
    var descWrap = $("#coinWalletCenterLedgerSection").find("p").first();
    titleWrap.text("تبويب الهدايا");
    descWrap.text("كل الهدايا المرسلة والمستلمة من نفس مركز المحفظة.");
    filterWrap.html("");
    wrap.empty();
    $.each(rows, function (_, row) {
        var amount = parseInt(row && row.amount, 10) || 0;
        if (amount >= 0) {
            received += amount;
        } else {
            sent += Math.abs(amount);
        }
    });
    wrap.append('<div class="grid grid-cols-1 gap-4 md:grid-cols-2"><div class="rounded-[24px] border border-emerald-200 bg-emerald-50 p-5"><div class="text-xs font-bold text-emerald-700">إجمالي الهدايا المستلمة</div><div class="mt-3 text-3xl font-black text-emerald-700">' + escapeHtml(formatCoinNumber(received)) + '</div><div class="mt-2 text-sm text-emerald-700">coin</div></div><div class="rounded-[24px] border border-rose-200 bg-rose-50 p-5"><div class="text-xs font-bold text-rose-700">إجمالي الهدايا المرسلة</div><div class="mt-3 text-3xl font-black text-rose-700">' + escapeHtml(formatCoinNumber(sent)) + '</div><div class="mt-2 text-sm text-rose-700">coin</div></div></div>');
    if (!rows.length) {
        wrap.append('<div class="rounded-[24px] border border-dashed border-slate-300 bg-white/90 p-8 text-center text-sm font-bold text-slate-500">لا توجد هدايا مسجلة حتى الآن</div>');
        return;
    }
    $.each(rows, function (_, row) {
        var amount = parseInt(row.amount, 10) || 0;
        var tone = amount >= 0 ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700";
        var actionText = amount >= 0 ? "هدية مستلمة" : "هدية مرسلة";
        var item = $('<div class="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.05)]"></div>');
        item.append('<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><div class="text-base font-black text-slate-900">' + actionText + '</div><div class="mt-1 text-sm leading-7 text-slate-500">' + escapeHtml(row.note || "تفاصيل الهدية غير متاحة") + '</div></div><div class="inline-flex items-center rounded-full border px-4 py-2 text-sm font-black ' + tone + '">' + escapeHtml((amount >= 0 ? "+" : "-") + formatCoinNumber(Math.abs(amount))) + ' coin</div></div>');
        item.append('<div class="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600">قبل العملية: ' + escapeHtml(formatCoinNumber(row.before_balance || 0)) + ' | بعد العملية: ' + escapeHtml(formatCoinNumber(row.after_balance || 0)) + '<br>التاريخ: ' + escapeHtml(formatCoinTopupDateTime(row.created_at)) + "</div>");
        wrap.append(item);
    });
}

function renderCoinWalletCenterOrders() {
    $("#coinWalletCenterLedgerSection").find("h4").first().text("سجل العمليات");
    $("#coinWalletCenterLedgerSection").find("p").first().text("كل حركة دخلت أو خرجت من الرصيد.");
    var wrap = $("#coinWalletCenterOrders");
    var metrics = buildWalletOrderMetrics();
    wrap.empty();
    var periodOrders = getWalletCenterPeriodOrders();
    if (!periodOrders.length) {
        wrap.html('<div class="rounded-[24px] border border-dashed border-slate-300 bg-white/90 p-8 text-center text-sm font-bold text-slate-500">لا توجد طلبات شحن حتى الآن</div>');
        return;
    }
    wrap.append('<div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"><div class="rounded-[22px] border border-emerald-200 bg-emerald-50 px-4 py-4"><div class="text-xs font-bold text-emerald-700">طلبات معتمدة</div><div class="mt-2 text-2xl font-black text-emerald-700">' + escapeHtml(String(metrics.approved)) + '</div></div><div class="rounded-[22px] border border-amber-200 bg-amber-50 px-4 py-4"><div class="text-xs font-bold text-amber-700">طلبات معلقة</div><div class="mt-2 text-2xl font-black text-amber-700">' + escapeHtml(String(metrics.pending)) + '</div></div><div class="rounded-[22px] border border-rose-200 bg-rose-50 px-4 py-4"><div class="text-xs font-bold text-rose-700">مرفوضة / ملغية</div><div class="mt-2 text-2xl font-black text-rose-700">' + escapeHtml(String((metrics.rejected || 0) + (metrics.cancelled || 0))) + '</div></div><div class="rounded-[22px] border border-sky-200 bg-sky-50 px-4 py-4"><div class="text-xs font-bold text-sky-700">كوين معتمد</div><div class="mt-2 text-2xl font-black text-sky-700">' + escapeHtml(formatCoinNumber(metrics.approvedCoins || 0)) + "</div></div></div>");
    $.each(periodOrders, function (_, order) {
        var color = getCoinTopupStatusColor(order.status);
        var card = $('<div class="rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.05)] sm:p-5"></div>');
        var detailsWrap = $('<div class="mt-4 hidden rounded-[22px] border border-slate-200 bg-slate-50 p-4"></div>');
        var detailsBtn = $('<button type="button" class="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100"><i class="fa fa-list-alt"></i><span>عرض التفاصيل</span></button>');
        card.append('<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><div class="text-base font-black text-slate-900">' + escapeHtml(order.package_title || ("طلب #" + order.id)) + '</div><div class="mt-1 text-sm text-slate-500">' + escapeHtml(formatCoinNumber(order.package_coins || 0) + " كوين") + "</div></div><span class=\"inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold text-white\" style=\"background:" + color + ";\">" + escapeHtml(getCoinTopupStatusLabel(order.status)) + "</span></div>");
        card.append('<div class="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600">رقم الطلب: ' + escapeHtml(order.order_no || "-") + '<br>الوكيل: ' + escapeHtml(order.agent_name || "-") + (order.agent_phone ? (" | " + escapeHtml(order.agent_phone)) : "") + '<br>التاريخ: ' + escapeHtml(formatCoinTopupDateTime(order.requested_at)) + "</div>");
        if (order.currency) {
            card.append('<div class="mt-3 text-sm font-bold text-sky-700">' + escapeHtml(buildTopupOrderPriceSummary(order.package_price_local, order.customer_price_local, order.currency, order.agent_profit_local)) + "</div>");
        }
        detailsWrap.append('<div class="grid grid-cols-1 gap-3 text-sm text-slate-600 md:grid-cols-2"><div class="rounded-2xl bg-white px-4 py-3">الحالة: <span class="font-extrabold">' + escapeHtml(getCoinTopupStatusLabel(order.status)) + '</span><br>رقم الطلب: <span class="font-extrabold">' + escapeHtml(order.order_no || "-") + '</span><br>تمت المعالجة بواسطة: <span class="font-extrabold">' + escapeHtml(order.processed_by || "-") + '</span></div><div class="rounded-2xl bg-white px-4 py-3">وسيلة الدفع: <span class="font-extrabold">' + escapeHtml(buildTopupMethodDisplay(order.payment_method_name, order.payment_method_account_name, order.payment_method_identifier) || "-") + '</span><br>مرجع التحويل: <span class="font-extrabold">' + escapeHtml(order.payment_reference || "-") + '</span><br>وقت المعالجة: <span class="font-extrabold">' + escapeHtml(formatCoinTopupDateTime(order.processed_at)) + "</span></div></div>");
        if (order.payment_note || order.processed_note) {
            detailsWrap.append('<div class="mt-3 rounded-2xl bg-white px-4 py-3 text-sm leading-7 text-slate-600">ملاحظتك: ' + escapeHtml(order.payment_note || "-") + '<br>ملاحظة المعالجة: ' + escapeHtml(order.processed_note || "-") + "</div>");
        }
        if (order.receipt_path) {
            detailsWrap.append('<div class="mt-3 text-sm font-bold text-sky-700"><a href="' + buildTopupReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
        }
        if (order.reject_reason) {
            card.append('<div class="mt-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-7 text-rose-700">سبب الرفض أو الإلغاء: ' + escapeHtml(order.reject_reason) + "</div>");
        }
        detailsBtn.on("click", function () {
            var isHidden = detailsWrap.hasClass("hidden");
            detailsWrap.toggleClass("hidden", !isHidden);
            $(this).find("span").text(isHidden ? "إخفاء التفاصيل" : "عرض التفاصيل");
        });
        card.append(detailsBtn);
        card.append(detailsWrap);
        wrap.append(card);
    });
}

function normalizeTopupAjaxResponse(d) {
    if (d && typeof d === "object") {
        return d;
    }
    try {
        return JSON.parse(d || "{}");
    } catch (e) {
        return { err: true, msg: "تعذر قراءة رد السيرفر" };
    }
}

function loadCoinTopupDashboard() {
    ensureCoinTopupModalShell();
    ensureCoinTopupCheckoutModalShell();
    $("#coinTopupPackages").html('<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"><div class="h-44 animate-pulse rounded-3xl border border-slate-200 bg-white"></div><div class="hidden h-44 animate-pulse rounded-3xl border border-slate-200 bg-white md:block"></div><div class="hidden h-44 animate-pulse rounded-3xl border border-slate-200 bg-white xl:block"></div></div>');
    $("#coinTopupCheckoutSummary").html("");
    $("#coinTopupCheckoutForm").html('<div class="rounded-3xl border border-slate-200 bg-white p-5 text-sm text-slate-500">اختر باقة من النافذة الأولى لعرض نموذج الطلب هنا.</div>');
    $("#coinTopupOrders").html('<div class="rounded-3xl border border-dashed border-slate-200 bg-white/80 p-5 text-sm text-slate-500">جاري تحميل الطلبات...</div>');
    $.get("/wallet/topup.nd?cmd=dashboard&token=" + encodeURIComponent(token) + "&rnd=" + Date.now(), function (d) {
        var jq = normalizeTopupAjaxResponse(d);
        if (jq.err) {
            $("#coinTopupPackages").html('<div class="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-sm font-bold text-rose-700">' + escapeHtml(jq.msg || "تعذر تحميل البيانات") + "</div>");
            $("#coinTopupCheckoutForm").html("");
            $("#coinTopupOrders").html("");
            return;
        }
        coinTopupState.packages = $.isArray(jq.data && jq.data.packages) ? jq.data.packages : [];
        coinTopupState.agents = $.isArray(jq.data && jq.data.agents) ? jq.data.agents : [];
        coinTopupState.orders = $.isArray(jq.data && jq.data.orders) ? jq.data.orders : [];
        renderCoinTopupDashboard();
    }).fail(function () {
        $("#coinTopupPackages").html('<div class="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-sm font-bold text-rose-700">تعذر الاتصال بالسيرفر</div>');
        $("#coinTopupCheckoutForm").html("");
        $("#coinTopupOrders").html("");
    });
}

function renderCoinTopupDashboard() {
    renderCoinTopupPackages();
    renderCoinTopupCheckout();
    renderCoinTopupOrders();
}

function ensureCoinTopupModalShell() {
    var modal = $("#coinTopupModal");
    var dialog = modal.children(".modal-dialog");
    var content = dialog.children(".modal-content");
    if (!modal.length || !dialog.length || !content.length) {
        return;
    }
    modal.attr("dir", "rtl");
    dialog.attr("class", "modal-dialog w-[95vw] max-w-5xl mx-auto my-4 sm:my-8");
    content.attr("class", "modal-content overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 shadow-[0_30px_80px_rgba(15,23,42,0.24)]").removeAttr("style");
    if (content.data("coinTopupShellReady")) {
        return;
    }
    content.data("coinTopupShellReady", true);
    content.html(
        '<div class="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">' +
        '<div class="min-w-0">' +
        '<h3 class="m-0 truncate text-lg font-extrabold text-slate-900 sm:text-xl">شراء الكوينز</h3>' +
        '<p class="mt-1 mb-0 text-sm leading-6 text-slate-500">اختر الباقة المناسبة أولاً، ثم انتقل مباشرة إلى خطوة إتمام الطلب.</p>' +
        "</div>" +
        '<div class="flex items-center gap-2">' +
        '<button type="button" onclick="openCoinWalletCenterModal();" class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800"><i class="fa fa-diamond"></i><span>المحفظة</span></button>' +
        '<button type="button" onclick="$(\'#coinTopupModal\').modal(\'hide\');" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-700">' +
        '<i class="fa fa-times"></i>' +
        "</button>" +
        "</div>" +
        "</div>" +
        '<div class="modal-body space-y-6 bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-4 sm:px-6 sm:py-6">' +
        '<div class="rounded-2xl border border-sky-100 bg-sky-50/80 px-4 py-3 text-sm leading-7 text-slate-700">اعرض جميع الباقات المتاحة، واضغط على <span class="font-bold text-sky-700">شراء الآن</span> للانتقال إلى نموذج الطلب مع الاحتفاظ بالباقة المختارة.</div>' +
        '<section class="space-y-4">' +
        "<div>" +
        '<h4 class="m-0 text-base font-extrabold text-slate-900 sm:text-lg">الباقات المتاحة</h4>' +
        '<p class="mt-1 mb-0 text-xs sm:text-sm text-slate-500">تصميم مبسط وواضح بدون صور كبيرة أو مساحات فارغة.</p>' +
        "</div>" +
        '<div id="coinTopupPackages" class="max-h-[58vh] overflow-y-auto pr-1"></div>' +
        "</section>" +
        '<section class="space-y-4">' +
        "<div>" +
        '<h4 class="m-0 text-base font-extrabold text-slate-900 sm:text-lg">طلباتك الأخيرة</h4>' +
        '<p class="mt-1 mb-0 text-xs sm:text-sm text-slate-500">لمتابعة حالة الطلبات السابقة بسرعة من نفس النافذة.</p>' +
        "</div>" +
        '<div id="coinTopupOrders" class="max-h-[38vh] overflow-y-auto pr-1"></div>' +
        "</section>" +
        "</div>"
    );
}

function ensureCoinTopupCheckoutModalShell() {
    if ($("#coinTopupCheckoutModal").length) {
        return;
    }
    $("body").append(
        '<div class="modal" id="coinTopupCheckoutModal" role="dialog" dir="rtl" style="z-index: 2160;">' +
        '<div class="modal-dialog w-[95vw] max-w-3xl mx-auto my-4 sm:my-8">' +
        '<div class="modal-content overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.24)]">' +
        '<div class="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">' +
        '<div class="min-w-0">' +
        '<h3 class="m-0 truncate text-lg font-extrabold text-slate-900 sm:text-xl">إتمام طلب شراء الكوينز</h3>' +
        '<p class="mt-1 mb-0 text-sm leading-6 text-slate-500">أكمل النموذج الحالي بعد اختيار الباقة المناسبة.</p>' +
        "</div>" +
        '<div class="flex items-center gap-2">' +
        '<button type="button" onclick="backCoinTopupToPackages();" class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800"><i class="fa fa-arrow-right"></i><span>رجوع</span></button>' +
        '<button type="button" onclick="$(\'#coinTopupCheckoutModal\').modal(\'hide\');" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-700"><i class="fa fa-times"></i></button>' +
        "</div>" +
        "</div>" +
        '<div class="modal-body space-y-5 bg-gradient-to-b from-white via-slate-50 to-slate-100 px-4 py-4 sm:px-6 sm:py-6">' +
        '<div id="coinTopupCheckoutSummary"></div>' +
        '<div id="coinTopupCheckoutForm"></div>' +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>"
    );
}

function findSelectedTopupPackage() {
    var found = null;
    if (coinTopupState.selectedPackageId) {
        $.each(coinTopupState.packages, function (_, row) {
            if (String(row.id || "") === String(coinTopupState.selectedPackageId || "")) {
                found = row;
                return false;
            }
        });
    }
    if (!found && coinTopupState.packages.length) {
        found = coinTopupState.packages[0];
        coinTopupState.selectedPackageId = String(found.id || "");
    }
    return found;
}

function switchCoinTopupModal(fromSelector, toSelector) {
    var fromModal = $(fromSelector);
    var toModal = $(toSelector);
    if (!fromModal.length || !toModal.length) {
        return;
    }
    if (fromModal.hasClass("in")) {
        fromModal.one("hidden.bs.modal", function () {
            toModal.modal("show");
        });
        fromModal.modal("hide");
        return;
    }
    toModal.modal("show");
}

function openCoinTopupCheckoutModal(packageId) {
    ensureCoinTopupCheckoutModalShell();
    coinTopupState.selectedPackageId = String(packageId || coinTopupState.selectedPackageId || "");
    renderCoinTopupCheckout();
    switchCoinTopupModal("#coinTopupModal", "#coinTopupCheckoutModal");
}

function backCoinTopupToPackages() {
    ensureCoinTopupModalShell();
    switchCoinTopupModal("#coinTopupCheckoutModal", "#coinTopupModal");
}

function renderCoinTopupPackages() {
    var list = $("#coinTopupPackages");
    list.empty();
    if (!coinTopupState.packages.length) {
        list.html("<div class='label label-default'>لا توجد باقات متاحة حالياً</div>");
        return;
    }
    var selectedPackage = null;
    if (coinTopupState.selectedPackageId) {
        $.each(coinTopupState.packages, function (_, row) {
            if (String(row.id || "") === String(coinTopupState.selectedPackageId)) {
                selectedPackage = row;
                return false;
            }
        });
    }
    if (!selectedPackage) {
        selectedPackage = coinTopupState.packages[0];
        coinTopupState.selectedPackageId = String(selectedPackage && selectedPackage.id || "");
    }

    var grid = $('<div class="coin-topup-grid"></div>');
    $.each(coinTopupState.packages, function (_, pkg) {
        var title = $.trim(String(pkg.title || "")) || (formatCoinNumber(pkg.coins_amount || 0) + " Gold");
        var priceText = formatCoinTopupMoney(pkg.price_local || 0, pkg.currency || "$");
        var card = $('<button type="button" class="coin-topup-card"></button>');
        if (String(pkg.id || "") === String(coinTopupState.selectedPackageId || "")) {
            card.addClass("is-active");
        }
        card.append('<div class="coin-topup-card__title">' + escapeHtml(title) + '</div>');
        card.append('<img class="coin-topup-card__image" src="/imgs/gold.png" alt="Gold">');
        card.append('<div class="coin-topup-card__price"><strong>السعر</strong> ' + escapeHtml(priceText) + '</div>');
        card.on("click", function () {
            coinTopupState.selectedPackageId = String(pkg.id || "");
            renderCoinTopupPackages();
        });
        grid.append(card);
    });
    list.append(grid);

    var pkg = selectedPackage;
    var compatibleAgents = getCompatibleTopupAgents(pkg);
    var detail = $('<div class="coin-topup-detail"></div>');
    detail.append('<div class="coin-topup-detail__title">' + escapeHtml($.trim(String(pkg.title || "")) || ("باقة #" + pkg.id)) + '</div>');
    detail.append('<div class="coin-topup-detail__sub">' + escapeHtml(formatCoinNumber(pkg.coins_amount || 0) + ' Gold') + (pkg.country_code ? (' | ' + escapeHtml(pkg.country_code)) : '') + (pkg.city ? (' | ' + escapeHtml(pkg.city)) : '') + '</div>');
    var select = $('<select class="form-control" style="margin-top:8px;"></select>');
    if (!compatibleAgents.length) {
        select.append('<option value="">لا يوجد وكيل متاح لهذه الباقة</option>');
    } else {
        select.append('<option value="">اختر الوكيل</option>');
        $.each(compatibleAgents, function (_, agent) {
            select.append('<option value="' + agent.id + '">' + escapeHtml(agent.name || ("وكيل #" + agent.id)) + (agent.city ? (' - ' + escapeHtml(agent.city)) : '') + '</option>');
        });
    }
    var agentMeta = $('<div style="font-size:12px;color:#5f738e;margin-top:6px;"></div>');
    var methodSelect = $('<select class="form-control" style="margin-top:8px;"></select>');
    var methodMeta = $('<div style="font-size:12px;color:#14517d;background:#f4fbff;border:1px solid #d8eaf6;border-radius:10px;padding:8px;margin-top:6px;line-height:1.8;"></div>');
    var priceMeta = $('<div style="font-size:12px;color:#0f4f7b;background:#fff8eb;border:1px solid #f6d69b;border-radius:10px;padding:8px;margin-top:6px;line-height:1.8;"></div>');
    var refInput = $('<input class="form-control" type="text" maxlength="120" placeholder="مرجع التحويل بعد الدفع" style="margin-top:8px;">');
    var noteInput = $('<input class="form-control" type="text" maxlength="180" placeholder="ملاحظة إضافية" style="margin-top:8px;">');
    var fileInput = $('<input type="file" accept="image/*" style="display:none;">');
    var receiptMeta = $('<div style="font-size:12px;color:#5f738e;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;padding:8px;margin-top:8px;line-height:1.8;">أرفق صورة سند الدفع قبل إرسال الطلب.</div>');
    var receiptPreviewWrap = $('<div style="display:none;margin-top:8px;text-align:center;"></div>');
    var receiptPreviewLink = $('<a target="_blank" rel="noopener"></a>');
    var receiptPreviewImg = $('<img alt="سند الدفع" style="max-width:100%;max-height:160px;border-radius:12px;border:1px solid #d8eaf6;box-shadow:0 8px 20px rgba(15,79,123,0.08);">');
    var receiptActions = $('<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"></div>');
    var receiptUploadBtn = $('<button class="btn btn-info fa fa-upload" type="button" style="margin-top:8px;">رفع سند الدفع</button>');
    var receiptClearBtn = $('<button class="btn btn-default fa fa-times" type="button" style="margin-top:8px;display:none;">إزالة السند</button>');
    var button = $('<button class="btn btn-success fa fa-send" type="button" style="margin-top:8px;width:100%;">إرسال الطلب</button>');
    var receiptState = {
        path: "",
        uploadedAt: 0,
        uploading: false
    };
    receiptPreviewLink.append(receiptPreviewImg);
    receiptPreviewWrap.append(receiptPreviewLink);
    var updateReceiptUI = function () {
        if (receiptState.path) {
            var receiptUrl = buildTopupReceiptUrl(receiptState.path);
            receiptMeta.css({ color: "#14517d", borderStyle: "solid", background: "#f4fbff" }).text("تم إرفاق سند الدفع. يمكنك تغييره أو إزالة السند قبل إرسال الطلب.");
            receiptPreviewLink.attr("href", receiptUrl);
            receiptPreviewImg.attr("src", receiptUrl);
            receiptPreviewWrap.show();
            receiptClearBtn.show();
            receiptUploadBtn.text("تغيير السند");
        } else {
            receiptMeta.css({ color: "#5f738e", borderStyle: "dashed", background: "#f8fafc" }).text(receiptState.uploading ? "جاري رفع سند الدفع..." : "أرفق صورة سند الدفع قبل إرسال الطلب.");
            receiptPreviewLink.removeAttr("href");
            receiptPreviewImg.removeAttr("src");
            receiptPreviewWrap.hide();
            receiptClearBtn.hide();
            receiptUploadBtn.text("رفع سند الدفع");
        }
        receiptUploadBtn.prop("disabled", !!receiptState.uploading);
        button.prop("disabled", !!receiptState.uploading);
    };
    var getSelectedAgent = function () {
        var selectedId = String(select.val() || "");
        var found = null;
        $.each(compatibleAgents, function (_, row) {
            if (String(row.id || "") === selectedId) {
                found = row;
                return false;
            }
        });
        return found;
    };
    var renderPaymentMethods = function () {
        var agent = getSelectedAgent();
        var methods = $.isArray(agent && agent.payment_methods) ? agent.payment_methods : [];
        var previousValue = String(methodSelect.val() || "");
        var matched = false;
        methodSelect.empty();
        if (!agent) {
            methodSelect.append('<option value="">اختر الوكيل أولاً</option>');
            methodSelect.prop("disabled", true);
            return [];
        }
        if (!methods.length) {
            methodSelect.append('<option value="">لا توجد وسائل دفع متاحة</option>');
            methodSelect.prop("disabled", true);
            return [];
        }
        methodSelect.append('<option value="">اختر وسيلة الدفع</option>');
        $.each(methods, function (_, method) {
            var label = buildTopupMethodDisplay(method.method_name, method.account_name, method.account_identifier) || ("وسيلة #" + method.id);
            if (String(method.id || "") === previousValue) {
                matched = true;
            }
            methodSelect.append('<option value="' + method.id + '">' + escapeHtml(label) + '</option>');
        });
        methodSelect.prop("disabled", false);
        if (matched) {
            methodSelect.val(previousValue);
        } else if (methods.length === 1) {
            methodSelect.val(String(methods[0].id || ""));
        } else {
            methodSelect.val("");
        }
        return methods;
    };
    var renderAgentMeta = function () {
        var agent = getSelectedAgent();
        var pricing = calculateTopupAgentPricingClient(pkg.price_local, agent);
        if (!agent) {
            agentMeta.text("اختر الوكيل المناسب لهذه الباقة.");
            priceMeta.html("سعر الباقة: " + escapeHtml(formatCoinTopupMoney(pkg.price_local || 0, pkg.currency || "")) + "<br>اختر الوكيل لعرض تفاصيل العمولة الداخلية.");
            renderPaymentMethods();
            methodMeta.html("اختر الوكيل أولاً لعرض وسائل الدفع المتاحة.");
            return;
        }
        var lines = [];
        lines.push("الوكيل: " + (agent.name || "-") + (agent.phone ? (" | " + agent.phone) : "") + (agent.city ? (" | " + agent.city) : ""));
        agentMeta.html(escapeHtml(lines.join("\n")).replace(/\n/g, "<br>"));
        priceMeta.html(escapeHtml([
            "سعر الباقة على العميل: " + formatCoinTopupMoney(pricing.customer_price_local, pkg.currency || ""),
            buildTopupCommissionLabel(agent, pricing, pkg.currency || "") + (Math.abs(pricing.agent_profit_local) >= 0.0001 ? (" | تسوية داخلية فقط") : "")
        ].join("\n")).replace(/\n/g, "<br>"));
        var methods = renderPaymentMethods();
        if (!methods.length) {
            methodMeta.html("لا توجد وسائل دفع مفعلة لهذا الوكيل حاليًا.");
            return;
        }
        var selectedMethodId = String(methodSelect.val() || "");
        var selectedMethod = null;
        $.each(methods, function (_, method) {
            if (String(method.id || "") === selectedMethodId) {
                selectedMethod = method;
                return false;
            }
        });
        if (!selectedMethod) {
            methodMeta.html("اختر وسيلة الدفع لإظهار بيانات التحويل الخاصة بها.");
            return;
        }
        var methodLines = [];
        methodLines.push("وسيلة الدفع: " + (buildTopupMethodDisplay(selectedMethod.method_name, selectedMethod.account_name, selectedMethod.account_identifier) || "-"));
        if (selectedMethod.instructions) {
            methodLines.push(selectedMethod.instructions);
        }
        methodMeta.html(escapeHtml(methodLines.join("\n")).replace(/\n/g, "<br>"));
    };
    select.on("change", renderAgentMeta);
    methodSelect.on("change", renderAgentMeta);
    receiptUploadBtn.on("click", function () {
        if (receiptState.uploading) {
            return;
        }
        fileInput.val("");
        fileInput.trigger("click");
    });
    receiptClearBtn.on("click", function () {
        receiptState.path = "";
        receiptState.uploadedAt = 0;
        receiptState.uploading = false;
        updateReceiptUI();
    });
    fileInput.on("change", function () {
        var file = this.files && this.files[0];
        var formData;
        if (!file) {
            return;
        }
        receiptState.uploading = true;
        updateReceiptUI();
        receiptMeta.text("جاري رفع سند الدفع: " + (file.name || ""));
        formData = new FormData();
        formData.append("photo", file);
        $.ajax({
            url: "/wallet/topup-upload?token=" + encodeURIComponent(token),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = Math.round((evt.loaded / evt.total) * 100);
                        receiptMeta.text("جاري رفع سند الدفع... " + percentComplete + "%");
                    }
                }, false);
                return xhr;
            }
        }).done(function (d) {
            var jq = normalizeTopupAjaxResponse(d);
            receiptState.uploading = false;
            if (jq.err || !(jq.data && jq.data.receipt_path)) {
                receiptState.path = "";
                receiptState.uploadedAt = 0;
                updateReceiptUI();
                alert(jq.msg || "تعذر رفع سند الدفع");
                return;
            }
            receiptState.path = jq.data.receipt_path || "";
            receiptState.uploadedAt = jq.data.receipt_uploaded_at || 0;
            updateReceiptUI();
        }).fail(function () {
            receiptState.uploading = false;
            receiptState.path = "";
            receiptState.uploadedAt = 0;
            updateReceiptUI();
            alert("تعذر رفع سند الدفع");
        });
    });
    button.on("click", function () {
        var payload = {
            package_id: pkg.id,
            agent_id: select.val() || "",
            payment_method_id: methodSelect.val() || "",
            receipt_path: receiptState.path || "",
            payment_reference: refInput.val() || "",
            payment_note: noteInput.val() || ""
        };
        if (!payload.agent_id) {
            alert("الرجاء اختيار الوكيل");
            return;
        }
        if (!payload.payment_method_id) {
            alert("الرجاء اختيار وسيلة الدفع");
            return;
        }
        if (receiptState.uploading) {
            alert("انتظر حتى يكتمل رفع سند الدفع");
            return;
        }
        if (!payload.receipt_path) {
            alert("الرجاء رفع سند الدفع");
            return;
        }
        $.get("/wallet/topup.nd?cmd=create&token=" + encodeURIComponent(token) + "&data=" + encodeURIComponent(JSON.stringify(payload)), function (d) {
            var jq = normalizeTopupAjaxResponse(d);
            if (jq.err) {
                alert(jq.msg || "تعذر إنشاء طلب الشحن");
                return;
            }
            refInput.val("");
            noteInput.val("");
            select.val("");
            methodSelect.val("");
            receiptState.path = "";
            receiptState.uploadedAt = 0;
            renderAgentMeta();
            updateReceiptUI();
            alert(
                (jq.msg || "تم إنشاء الطلب") +
                ((jq.data && jq.data.agent_name) ? (" | الوكيل: " + jq.data.agent_name + (jq.data.agent_phone ? (" - " + jq.data.agent_phone) : "")) : "") +
                ((jq.data && jq.data.currency) ? (" | السعر: " + formatCoinTopupMoney(jq.data.customer_price_local || jq.data.package_price_local || 0, jq.data.currency || "")) : "")
            );
            loadCoinTopupDashboard();
        }).fail(function () {
            alert("تعذر الاتصال بالسيرفر");
        });
    });
    detail.append(select);
    detail.append(agentMeta);
    detail.append(priceMeta);
    detail.append(methodSelect);
    detail.append(methodMeta);
    detail.append(fileInput);
    receiptActions.append(receiptUploadBtn).append(receiptClearBtn);
    detail.append(receiptActions);
    detail.append(receiptMeta);
    detail.append(receiptPreviewWrap);
    detail.append(refInput);
    detail.append(noteInput);
    detail.append(button);
    renderAgentMeta();
    updateReceiptUI();
    list.append(detail);
}

function renderCoinTopupOrders() {
    var list = $("#coinTopupOrders");
    list.empty();
    if (!coinTopupState.orders.length) {
        list.html("<div class='label label-default'>لا توجد طلبات شحن بعد</div>");
        return;
    }
    $.each(coinTopupState.orders, function (_, order) {
        var item = $('<div class="borderg corner" style="background:#fff;padding:10px;"></div>');
        item.append('<div style="font-weight:700;color:#163252;">' + escapeHtml(order.package_title || ("طلب #" + order.id)) + ' <span style="color:' + getCoinTopupStatusColor(order.status) + ';margin-right:8px;">' + escapeHtml(getCoinTopupStatusLabel(order.status)) + '</span></div>');
        item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + formatCoinNumber(order.package_coins || 0) + ' coin' + (order.currency ? (' | ' + escapeHtml(buildTopupOrderPriceSummary(order.package_price_local, order.customer_price_local, order.currency, order.agent_profit_local))) : '') + '</div>');
        item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeHtml(order.agent_name || "-") + (order.agent_phone ? (' | ' + escapeHtml(order.agent_phone)) : '') + '</div>');
        item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeHtml(order.order_no || "-") + ' | ' + escapeHtml(formatCoinTopupDateTime(order.requested_at)) + '</div>');
        if (order.payment_method_name || order.payment_method_account_name || order.payment_method_identifier) {
            item.append('<div style="font-size:12px;color:#14517d;margin-top:4px;">وسيلة الدفع: ' + escapeHtml(buildTopupMethodDisplay(order.payment_method_name, order.payment_method_account_name, order.payment_method_identifier) || "-") + '</div>');
        }
        if (order.receipt_path) {
            item.append('<div style="font-size:12px;color:#14517d;margin-top:4px;"><a href="' + buildTopupReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
            item.append('<div style="margin-top:6px;"><a href="' + buildTopupReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener"><img src="' + buildTopupReceiptUrl(order.receipt_path) + '" alt="سند الدفع" style="max-width:100%;max-height:140px;border-radius:10px;border:1px solid #d8eaf6;"></a></div>');
        }
        if (order.payment_reference || order.payment_note) {
            item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeHtml((order.payment_reference || "") + (order.payment_note ? (" | " + order.payment_note) : "")) + '</div>');
        }
        if (order.reject_reason) {
            item.append('<div style="font-size:12px;color:#b91c1c;margin-top:4px;">سبب الرفض: ' + escapeHtml(order.reject_reason) + '</div>');
        }
        list.append(item);
    });
}

function renderCoinTopupPackages() {
    var list = $("#coinTopupPackages");
    var selectedPackage = findSelectedTopupPackage();
    list.empty();
    if (!coinTopupState.packages.length) {
        list.html('<div class="rounded-3xl border border-dashed border-slate-200 bg-white/90 p-8 text-center text-sm font-bold text-slate-500">لا توجد باقات متاحة حالياً</div>');
        return;
    }
    var grid = $('<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"></div>');
    $.each(coinTopupState.packages, function (index, pkg) {
        var title = $.trim(String(pkg.title || "")) || (formatCoinNumber(pkg.coins_amount || 0) + " Coin");
        var priceText = formatCoinTopupMoney(pkg.price_local || 0, pkg.currency || "$");
        var isActive = String(pkg.id || "") === String(coinTopupState.selectedPackageId || "");
        var isFeatured = index === 0;
        var noteText = $.trim(String(pkg.notes || ""));
        var locationText = $.grep([pkg.country_code, pkg.city], function (value) {
            return $.trim(String(value || ""));
        }).join(" - ");
        var card = $('<div class="group relative flex h-full flex-col rounded-[24px] border bg-white p-5 text-right shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(15,23,42,0.12)]"></div>');
        card.addClass(isActive ? "border-sky-400 ring-4 ring-sky-100" : "border-slate-200");
        if (isFeatured) {
            card.append('<div class="mb-4 flex items-center justify-between gap-3"><span class="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-700">الأكثر طلباً</span><span class="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 shadow-[0_10px_24px_rgba(217,119,6,0.16)]"><img src="/imgs/coin-package-icon.jpg" alt="عملة ذهبية" class="h-14 w-14 rounded-xl object-contain"></span></div>');
        } else {
            card.append('<div class="mb-4 flex items-center justify-end"><span class="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 shadow-[0_8px_18px_rgba(217,119,6,0.12)]"><img src="/imgs/coin-package-icon.jpg" alt="عملة ذهبية" class="h-14 w-14 rounded-xl object-contain"></span></div>');
        }
        card.append('<div class="text-lg font-extrabold text-slate-900">' + escapeHtml(title) + "</div>");
        card.append('<div class="mt-2 text-3xl font-black tracking-tight text-slate-900">' + escapeHtml(formatCoinNumber(pkg.coins_amount || 0)) + '<span class="mr-2 text-sm font-bold text-slate-500">كوين</span></div>');
        card.append('<div class="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600"><div class="font-bold text-slate-500">السعر</div><div class="mt-1 text-lg font-extrabold text-sky-700">' + escapeHtml(priceText) + "</div></div>");
        if (noteText) {
            card.append('<div class="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-600">' + escapeHtml(noteText) + "</div>");
        } else {
            card.append('<div class="mt-4 min-h-[54px] rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-400">باقة مناسبة لإتمام الشحن بسرعة وسهولة.</div>');
        }
        if (locationText) {
            card.append('<div class="mt-3 text-xs font-bold text-slate-400">النطاق: ' + escapeHtml(locationText) + "</div>");
        }
        var actions = $('<div class="mt-5 flex items-center gap-3"></div>');
        var selectBtn = $('<button type="button" class="inline-flex flex-1 items-center justify-center rounded-2xl border px-4 py-3 text-sm font-extrabold transition"></button>');
        selectBtn.addClass(isActive ? "border-sky-200 bg-sky-50 text-sky-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50");
        selectBtn.text(isActive ? "تم تحديد الباقة" : "تحديد الباقة");
        selectBtn.on("click", function () {
            coinTopupState.selectedPackageId = String(pkg.id || "");
            renderCoinTopupPackages();
            renderCoinTopupCheckout();
        });
        var buyBtn = $('<button type="button" class="inline-flex flex-1 items-center justify-center rounded-2xl bg-slate-900 px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(15,23,42,0.16)] transition hover:bg-slate-800">شراء الآن</button>');
        buyBtn.on("click", function () {
            openCoinTopupCheckoutModal(pkg.id);
        });
        actions.append(selectBtn).append(buyBtn);
        card.append(actions);
        grid.append(card);
    });
    list.append(grid);
    if (selectedPackage && $("#coinTopupCheckoutModal").hasClass("in")) {
        renderCoinTopupCheckout();
    }
}

function renderCoinTopupCheckout() {
    var pkg = findSelectedTopupPackage();
    var summary = $("#coinTopupCheckoutSummary");
    var formWrap = $("#coinTopupCheckoutForm");
    summary.empty();
    formWrap.empty();
    if (!pkg) {
        summary.html('<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm font-bold text-slate-500">اختر باقة أولاً من النافذة السابقة لبدء الطلب.</div>');
        return;
    }
    summary.append(
        '<div class="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">' +
        '<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">' +
        '<div class="min-w-0">' +
        '<div class="text-xs font-extrabold tracking-wide text-sky-700">الباقة المختارة</div>' +
        '<div class="mt-2 text-xl font-black text-slate-900">' + escapeHtml($.trim(String(pkg.title || "")) || ("باقة #" + pkg.id)) + "</div>" +
        '<div class="mt-2 text-sm leading-7 text-slate-500">' + escapeHtml(formatCoinNumber(pkg.coins_amount || 0) + " كوين") + (pkg.notes ? (" | " + escapeHtml(pkg.notes)) : "") + "</div>" +
        "</div>" +
        '<div class="rounded-2xl bg-slate-900 px-5 py-4 text-right text-white">' +
        '<div class="text-xs font-bold text-slate-300">السعر</div>' +
        '<div class="mt-1 text-2xl font-black">' + escapeHtml(formatCoinTopupMoney(pkg.price_local || 0, pkg.currency || "")) + "</div>" +
        "</div>" +
        "</div>" +
        "</div>"
    );
    renderCoinTopupCheckoutForm(pkg, formWrap);
}

function renderCoinTopupCheckoutForm(pkg, formWrap) {
    var compatibleAgents = getCompatibleTopupAgents(pkg);
    var formCard = $('<div class="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:p-6"></div>');
    var sectionTitle = $('<div class="mb-5"><div class="text-base font-extrabold text-slate-900">بيانات الطلب</div><div class="mt-1 text-sm text-slate-500">اختر الوكيل وارفع سند الدفع ثم أكمل الحقول الإضافية الحالية.</div></div>');
    var grid = $('<div class="grid grid-cols-1 gap-4 md:grid-cols-2"></div>');
    var fieldClass = "block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100";
    var panelClass = "rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600";
    var select = $('<select class="' + fieldClass + '"></select>');
    var methodSelect = $('<select class="' + fieldClass + '"></select>');
    var refInput = $('<input class="' + fieldClass + '" type="text" maxlength="120" placeholder="مرجع التحويل بعد الدفع">');
    var noteInput = $('<input class="' + fieldClass + '" type="text" maxlength="180" placeholder="ملاحظة إضافية">');
    var agentMeta = $('<div class="' + panelClass + ' text-slate-500">اختر الوكيل المناسب لهذه الباقة.</div>');
    var priceMeta = $('<div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-800"></div>');
    var methodMeta = $('<div class="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-7 text-sky-800"></div>');
    var fileInput = $('<input type="file" accept="image/*" style="display:none;">');
    var receiptMeta = $('<div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-500">أرفق صورة سند الدفع قبل إرسال الطلب.</div>');
    var receiptPreviewWrap = $('<div class="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white p-3"></div>');
    var receiptPreviewLink = $('<a target="_blank" rel="noopener" class="block"></a>');
    var receiptPreviewImg = $('<img alt="سند الدفع" class="mx-auto max-h-[220px] w-auto rounded-2xl border border-slate-200 object-contain">');
    var receiptActions = $('<div class="flex flex-col gap-3 sm:flex-row"></div>');
    var receiptUploadBtn = $('<button type="button" class="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-sky-700"><i class="fa fa-upload"></i><span>رفع سند الدفع</span></button>');
    var receiptClearBtn = $('<button type="button" class="hidden inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"><i class="fa fa-times"></i><span>إزالة السند</span></button>');
    var submitBtn = $('<button type="button" class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 text-sm font-extrabold text-white shadow-[0_16px_30px_rgba(15,23,42,0.16)] transition hover:bg-slate-800"><i class="fa fa-send"></i><span>إرسال الطلب</span></button>');
    var receiptState = { path: "", uploadedAt: 0, uploading: false };

    if (!compatibleAgents.length) {
        select.append('<option value="">لا يوجد وكيل متاح لهذه الباقة</option>');
    } else {
        select.append('<option value="">اختر الوكيل</option>');
        $.each(compatibleAgents, function (_, agent) {
            select.append('<option value="' + agent.id + '">' + escapeHtml(agent.name || ("وكيل #" + agent.id)) + (agent.city ? (" - " + escapeHtml(agent.city)) : "") + "</option>");
        });
    }

    receiptPreviewLink.append(receiptPreviewImg);
    receiptPreviewWrap.append(receiptPreviewLink);

    var getSelectedAgent = function () {
        var selectedId = String(select.val() || "");
        var found = null;
        $.each(compatibleAgents, function (_, row) {
            if (String(row.id || "") === selectedId) {
                found = row;
                return false;
            }
        });
        return found;
    };
    var renderPaymentMethods = function () {
        var agent = getSelectedAgent();
        var methods = $.isArray(agent && agent.payment_methods) ? agent.payment_methods : [];
        var previousValue = String(methodSelect.val() || "");
        var matched = false;
        methodSelect.empty();
        if (!agent) {
            methodSelect.append('<option value="">اختر الوكيل أولاً</option>');
            methodSelect.prop("disabled", true);
            return [];
        }
        if (!methods.length) {
            methodSelect.append('<option value="">لا توجد وسائل دفع متاحة</option>');
            methodSelect.prop("disabled", true);
            return [];
        }
        methodSelect.append('<option value="">اختر وسيلة الدفع</option>');
        $.each(methods, function (_, method) {
            var label = buildTopupMethodDisplay(method.method_name, method.account_name, method.account_identifier) || ("وسيلة #" + method.id);
            if (String(method.id || "") === previousValue) {
                matched = true;
            }
            methodSelect.append('<option value="' + method.id + '">' + escapeHtml(label) + "</option>");
        });
        methodSelect.prop("disabled", false);
        if (matched) {
            methodSelect.val(previousValue);
        } else if (methods.length === 1) {
            methodSelect.val(String(methods[0].id || ""));
        } else {
            methodSelect.val("");
        }
        return methods;
    };
    var renderAgentMeta = function () {
        var agent = getSelectedAgent();
        var pricing = calculateTopupAgentPricingClient(pkg.price_local, agent);
        if (!agent) {
            agentMeta.text("اختر الوكيل المناسب لهذه الباقة.");
            priceMeta.html("سعر الباقة: " + escapeHtml(formatCoinTopupMoney(pkg.price_local || 0, pkg.currency || "")) + "<br>اختر الوكيل لعرض تفاصيل العمولة الداخلية.");
            renderPaymentMethods();
            methodMeta.html("اختر الوكيل أولاً لعرض وسائل الدفع المتاحة.");
            return;
        }
        agentMeta.html(escapeHtml("الوكيل: " + (agent.name || "-") + (agent.phone ? (" | " + agent.phone) : "") + (agent.city ? (" | " + agent.city) : "")).replace(/\n/g, "<br>"));
        priceMeta.html(escapeHtml([
            "سعر الباقة على العميل: " + formatCoinTopupMoney(pricing.customer_price_local, pkg.currency || ""),
            buildTopupCommissionLabel(agent, pricing, pkg.currency || "") + (Math.abs(pricing.agent_profit_local) >= 0.0001 ? (" | تسوية داخلية فقط") : "")
        ].join("\n")).replace(/\n/g, "<br>"));
        var methods = renderPaymentMethods();
        if (!methods.length) {
            methodMeta.html("لا توجد وسائل دفع مفعلة لهذا الوكيل حاليًا.");
            return;
        }
        var selectedMethodId = String(methodSelect.val() || "");
        var selectedMethod = null;
        $.each(methods, function (_, method) {
            if (String(method.id || "") === selectedMethodId) {
                selectedMethod = method;
                return false;
            }
        });
        if (!selectedMethod) {
            methodMeta.html("اختر وسيلة الدفع لإظهار بيانات التحويل الخاصة بها.");
            return;
        }
        var methodLines = [];
        methodLines.push("وسيلة الدفع: " + (buildTopupMethodDisplay(selectedMethod.method_name, selectedMethod.account_name, selectedMethod.account_identifier) || "-"));
        if (selectedMethod.instructions) {
            methodLines.push(selectedMethod.instructions);
        }
        methodMeta.html(escapeHtml(methodLines.join("\n")).replace(/\n/g, "<br>"));
    };
    var updateReceiptUI = function () {
        if (receiptState.path) {
            var receiptUrl = buildTopupReceiptUrl(receiptState.path);
            receiptMeta.attr("class", "rounded-2xl border border-sky-200 bg-sky-50 px-4 py-4 text-sm leading-7 text-sky-800").text("تم إرفاق سند الدفع. يمكنك تغييره أو إزالة السند قبل إرسال الطلب.");
            receiptPreviewLink.attr("href", receiptUrl);
            receiptPreviewImg.attr("src", receiptUrl);
            receiptPreviewWrap.removeClass("hidden");
            receiptClearBtn.removeClass("hidden");
            receiptUploadBtn.find("span").text("تغيير السند");
        } else {
            receiptMeta.attr("class", "rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-500").text(receiptState.uploading ? "جاري رفع سند الدفع..." : "أرفق صورة سند الدفع قبل إرسال الطلب.");
            receiptPreviewLink.removeAttr("href");
            receiptPreviewImg.removeAttr("src");
            receiptPreviewWrap.addClass("hidden");
            receiptClearBtn.addClass("hidden");
            receiptUploadBtn.find("span").text("رفع سند الدفع");
        }
        receiptUploadBtn.prop("disabled", !!receiptState.uploading);
        submitBtn.prop("disabled", !!receiptState.uploading);
        submitBtn.toggleClass("opacity-60 cursor-not-allowed", !!receiptState.uploading);
    };

    select.on("change", renderAgentMeta);
    methodSelect.on("change", renderAgentMeta);
    receiptUploadBtn.on("click", function () {
        if (receiptState.uploading) {
            return;
        }
        fileInput.val("");
        fileInput.trigger("click");
    });
    receiptClearBtn.on("click", function () {
        receiptState.path = "";
        receiptState.uploadedAt = 0;
        receiptState.uploading = false;
        updateReceiptUI();
    });
    fileInput.on("change", function () {
        var file = this.files && this.files[0];
        var formData;
        if (!file) {
            return;
        }
        receiptState.uploading = true;
        updateReceiptUI();
        receiptMeta.text("جاري رفع سند الدفع: " + (file.name || ""));
        formData = new FormData();
        formData.append("photo", file);
        $.ajax({
            url: "/wallet/topup-upload?token=" + encodeURIComponent(token),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = Math.round((evt.loaded / evt.total) * 100);
                        receiptMeta.text("جاري رفع سند الدفع... " + percentComplete + "%");
                    }
                }, false);
                return xhr;
            }
        }).done(function (d) {
            var jq = normalizeTopupAjaxResponse(d);
            receiptState.uploading = false;
            if (jq.err || !(jq.data && jq.data.receipt_path)) {
                receiptState.path = "";
                receiptState.uploadedAt = 0;
                updateReceiptUI();
                alert(jq.msg || "تعذر رفع سند الدفع");
                return;
            }
            receiptState.path = jq.data.receipt_path || "";
            receiptState.uploadedAt = jq.data.receipt_uploaded_at || 0;
            updateReceiptUI();
        }).fail(function () {
            receiptState.uploading = false;
            receiptState.path = "";
            receiptState.uploadedAt = 0;
            updateReceiptUI();
            alert("تعذر رفع سند الدفع");
        });
    });
    submitBtn.on("click", function () {
        var payload = {
            package_id: pkg.id,
            agent_id: select.val() || "",
            payment_method_id: methodSelect.val() || "",
            receipt_path: receiptState.path || "",
            payment_reference: refInput.val() || "",
            payment_note: noteInput.val() || ""
        };
        if (!payload.agent_id) {
            alert("الرجاء اختيار الوكيل");
            return;
        }
        if (!payload.payment_method_id) {
            alert("الرجاء اختيار وسيلة الدفع");
            return;
        }
        if (receiptState.uploading) {
            alert("انتظر حتى يكتمل رفع سند الدفع");
            return;
        }
        if (!payload.receipt_path) {
            alert("الرجاء رفع سند الدفع");
            return;
        }
        $.get("/wallet/topup.nd?cmd=create&token=" + encodeURIComponent(token) + "&data=" + encodeURIComponent(JSON.stringify(payload)), function (d) {
            var jq = normalizeTopupAjaxResponse(d);
            if (jq.err) {
                alert(jq.msg || "تعذر إنشاء طلب الشحن");
                return;
            }
            refInput.val("");
            noteInput.val("");
            select.val("");
            methodSelect.val("");
            receiptState.path = "";
            receiptState.uploadedAt = 0;
            renderAgentMeta();
            updateReceiptUI();
            switchCoinTopupModal("#coinTopupCheckoutModal", "#coinTopupModal");
            alert(
                (jq.msg || "تم إنشاء الطلب") +
                ((jq.data && jq.data.agent_name) ? (" | الوكيل: " + jq.data.agent_name + (jq.data.agent_phone ? (" - " + jq.data.agent_phone) : "")) : "") +
                ((jq.data && jq.data.currency) ? (" | السعر: " + formatCoinTopupMoney(jq.data.customer_price_local || jq.data.package_price_local || 0, jq.data.currency || "")) : "")
            );
            loadCoinTopupDashboard();
        }).fail(function () {
            alert("تعذر الاتصال بالسيرفر");
        });
    });

    grid.append($('<div class="space-y-2"></div>').append('<label class="block text-sm font-extrabold text-slate-700">اختيار الوكيل</label>').append(select));
    grid.append(agentMeta);
    grid.append($('<div class="space-y-2"></div>').append('<label class="block text-sm font-extrabold text-slate-700">وسيلة الدفع</label>').append(methodSelect));
    grid.append(methodMeta);

    formCard.append(sectionTitle);
    formCard.append(grid);
    formCard.append($('<div class="mt-4"></div>').append(priceMeta));
    formCard.append(
        $('<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"></div>')
            .append($('<div class="space-y-2"></div>').append('<label class="block text-sm font-extrabold text-slate-700">مرجع التحويل</label>').append(refInput))
            .append($('<div class="space-y-2"></div>').append('<label class="block text-sm font-extrabold text-slate-700">ملاحظة إضافية</label>').append(noteInput))
    );
    formCard.append(fileInput);
    receiptActions.append(receiptUploadBtn).append(receiptClearBtn);
    formCard.append($('<div class="mt-5 space-y-3"></div>').append('<div class="text-sm font-extrabold text-slate-700">سند الدفع</div>').append(receiptActions).append(receiptMeta).append(receiptPreviewWrap));
    formCard.append($('<div class="mt-5"></div>').append(submitBtn));
    formWrap.append(formCard);
    renderAgentMeta();
    updateReceiptUI();
}

function renderCoinTopupOrders() {
    var list = $("#coinTopupOrders");
    list.empty();
    if (!coinTopupState.orders.length) {
        list.html('<div class="rounded-3xl border border-dashed border-slate-200 bg-white/90 p-8 text-center text-sm font-bold text-slate-500">لا توجد طلبات شحن بعد</div>');
        return;
    }
    var wrap = $('<div class="space-y-4"></div>');
    $.each(coinTopupState.orders, function (_, order) {
        var color = getCoinTopupStatusColor(order.status);
        var item = $('<div class="rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.05)]"></div>');
        item.append('<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><div class="text-base font-extrabold text-slate-900">' + escapeHtml(order.package_title || ("طلب #" + order.id)) + '</div><div class="mt-1 text-sm text-slate-500">' + escapeHtml(formatCoinNumber(order.package_coins || 0) + ' كوين') + (order.currency ? (' | ' + escapeHtml(buildTopupOrderPriceSummary(order.package_price_local, order.customer_price_local, order.currency, order.agent_profit_local))) : '') + '</div></div><span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold text-white" style="background:' + color + ';">' + escapeHtml(getCoinTopupStatusLabel(order.status)) + "</span></div>");
        item.append('<div class="mt-3 text-sm leading-7 text-slate-600">الوكيل: ' + escapeHtml(order.agent_name || "-") + (order.agent_phone ? (' | ' + escapeHtml(order.agent_phone)) : "") + "</div>");
        item.append('<div class="mt-1 text-xs leading-6 text-slate-400">' + escapeHtml(order.order_no || "-") + " | " + escapeHtml(formatCoinTopupDateTime(order.requested_at)) + "</div>");
        if (order.payment_method_name || order.payment_method_account_name || order.payment_method_identifier) {
            item.append('<div class="mt-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600">وسيلة الدفع: ' + escapeHtml(buildTopupMethodDisplay(order.payment_method_name, order.payment_method_account_name, order.payment_method_identifier) || "-") + "</div>");
        }
        if (order.receipt_path) {
            item.append('<div class="mt-3 text-sm font-bold text-sky-700"><a href="' + buildTopupReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
            item.append('<div class="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2"><a href="' + buildTopupReceiptUrl(order.receipt_path) + '" target="_blank" rel="noopener"><img src="' + buildTopupReceiptUrl(order.receipt_path) + '" alt="سند الدفع" class="mx-auto max-h-[180px] w-auto rounded-2xl object-contain"></a></div>');
        }
        if (order.payment_reference || order.payment_note) {
            item.append('<div class="mt-3 text-sm leading-7 text-slate-500">' + escapeHtml((order.payment_reference || "") + (order.payment_note ? (" | " + order.payment_note) : "")) + "</div>");
        }
        if (order.reject_reason) {
            item.append('<div class="mt-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-7 text-rose-700">سبب الرفض: ' + escapeHtml(order.reject_reason) + "</div>");
        }
        wrap.append(item);
    });
    list.append(wrap);
}

window.openCoinTopupModal = openCoinTopupModal;
window.loadCoinTopupDashboard = loadCoinTopupDashboard;
window.backCoinTopupToPackages = backCoinTopupToPackages;
window.openCoinWalletCenterModal = openCoinWalletCenterModal;
window.loadCoinWalletCenterDashboard = loadCoinWalletCenterDashboard;

function presenceConsoleTrace(label, payload) {
    try {
        if (window.PRESENCE_TRACE !== true) {
            return;
        }
        console.log("[PRESENCE_UI]", label, payload || {});
    } catch (e) { }
}
window.__appTrace = appTrace;
window.__getAppTraceLogs = function () {
    return __appTraceLogs.slice(0);
};
var __appBootstrapLoaderPromise = null;
function ensureAppStorageLoaded() {
    if (window.__appStorageReady) {
        return Promise.resolve(true);
    }
    if (window.__appStorageLoaderPromise) {
        return window.__appStorageLoaderPromise;
    }
    window.__appStorageLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-storage="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appStorageReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                window.__appStorageLoaderPromise = null;
                reject(new Error("Failed to load storage bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-storage.js?z1";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-storage", "1");
        script.onload = function () {
            window.__appStorageReady = true;
            resolve(true);
        };
        script.onerror = function () {
            window.__appStorageLoaderPromise = null;
            appTrace("loader:storage:error", script.src, "error");
            reject(new Error("Failed to load storage bundle"));
        };
        document.head.appendChild(script);
    });
    return window.__appStorageLoaderPromise;
}
function ensureAppBootstrapLoaded() {
    if (window.__appBootstrapReady) {
        return Promise.resolve(true);
    }
    if (__appBootstrapLoaderPromise) {
        return __appBootstrapLoaderPromise;
    }
    __appBootstrapLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-bootstrap="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appBootstrapReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appBootstrapLoaderPromise = null;
                reject(new Error("Failed to load bootstrap bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-bootstrap.js?z2";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-bootstrap", "1");
        script.onload = function () {
            window.__appBootstrapReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appBootstrapLoaderPromise = null;
            appTrace("loader:bootstrap:error", script.src, "error");
            reject(new Error("Failed to load bootstrap bundle"));
        };
        document.head.appendChild(script);
    });
    return __appBootstrapLoaderPromise;
}
function stringGen(len) {
    var text = "";
    var charset = "abcdefghijklmnopqrstuvwxyz0123456789";
    for (var i = 0; i < len; i++) text += charset.charAt(Math.floor(Math.random() * charset.length));
    return text;
}
const updateTyping = function (id) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeUpdateTyping === "function") {
            window.__appRuntimeUpdateTyping(id);
        }
    }).catch(function () { });
};
function logout() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeLogout === "function") {
            window.__appRuntimeLogout();
        }
    }).catch(function () { });
}
function sagin(i) {
    ensureAppMessageEventsLoaded().then(function () {
        if (typeof window.__appSagin === "function") {
            window.__appSagin(i);
        }
    }).catch(function (err) {
        appTrace("sagin:error", err && err.message ? err.message : String(err || ""), "error");
    });
}
var isIphone = false,
    isbust;
function onlines() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeOnlines === "function") {
            window.__appRuntimeOnlines();
        }
    }).catch(function () { });
}
function puys() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimePuys === "function") {
            window.__appRuntimePuys();
        }
    }).catch(function () { });
}
function refr() {
    if (typeof window.__appRuntimeRefr === "function") {
        return window.__appRuntimeRefr();
    }
    ensureAppRuntimeLoaded().catch(function () { });
    return "";
}
function requestPresenceResync(force) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeRequestPresenceResync === "function") {
            window.__appRuntimeRequestPresenceResync(force);
        }
    }).catch(function () { });
}
function forceGlobalPresenceRefresh(force) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeForceGlobalPresenceRefresh === "function") {
            window.__appRuntimeForceGlobalPresenceRefresh(force);
        }
    }).catch(function () { });
}
function renderProfileRoomSection(profileModal, targetUserId) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeRenderProfileRoomSection === "function") {
            window.__appRuntimeRenderProfileRoomSection(profileModal, targetUserId);
        }
    }).catch(function () { });
}
function refreshOpenProfileRoomInfo(changedUserId) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeRefreshOpenProfileRoomInfo === "function") {
            window.__appRuntimeRefreshOpenProfileRoomInfo(changedUserId);
        }
    }).catch(function () { });
}
function checkupdate() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeCheckUpdate === "function") {
            window.__appRuntimeCheckUpdate();
        }
    }).catch(function () { });
}
function flushPresencePanelsNow(force) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeFlushPresencePanelsNow === "function") {
            window.__appRuntimeFlushPresencePanelsNow(force);
        }
    }).catch(function () { });
}
var presenceRafId = 0;
var presenceForcePending = false;
function schedulePresencePanelsRefresh(force) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeSchedulePresencePanelsRefresh === "function") {
            window.__appRuntimeSchedulePresencePanelsRefresh(force);
        }
    }).catch(function () { });
}
function deviceget() {
    if (typeof window.__appRuntimeDeviceGet === "function") {
        return window.__appRuntimeDeviceGet();
    }
    ensureAppRuntimeLoaded().catch(function () { });
    return {};
}
function st() { }
function lstat(stat, msg) {
    if (typeof window.__appLstat === "function") {
        return window.__appLstat(stat, msg);
    }
    ensureAppMessageEventsLoaded().catch(function () { });
    if (typeof msg === "string" && msg.trim()) {
        appTrace("lstat:fallback", stat + " :: " + msg, stat === "danger" ? "error" : "info");
        try {
            var statusType = stat || "info";
            $(".loginstat")
                .removeClass("label-primary label-danger label-warning label-info label-success")
                .addClass("label-" + statusType)
                .text(msg);
        } catch (e) { }
    }
}
function hl(e, stat) {
    e = $(e);
    var type = "";
    if (e.hasClass("label")) {
        type = "label";
    }
    if (e.hasClass("btn")) {
        type = "btn";
    }
    if (e.hasClass("panel")) {
        type = "panel";
    }
    $(e).removeClass(type + "-primary " + type + "-danger " + type + "-warning " + type + "-info " + type + "-success ");
    e.addClass(type + "-" + stat);
    return e;
}
var __appStartupBundlesPromise = null;
function ensureAppStartupBundlesLoaded() {
    if (__appStartupBundlesPromise) {
        return __appStartupBundlesPromise;
    }
    appTrace("startup:bundles:begin", "Loading core startup bundles");
    __appStartupBundlesPromise = Promise.all([
        ensureAppStorageLoaded(),
        ensureAppBootstrapLoaded(),
        ensureAppMicProvidersLoaded(),
        ensureAppMessageEventsLoaded(),
        ensureAppLayoutLoaded(),
        ensureAppRuntimeLoaded()
    ]).then(function () {
        appTrace("startup:bundles:ready", "All startup bundles loaded");
        return true;
    }).catch(function (err) {
        __appStartupBundlesPromise = null;
        appTrace("startup:bundles:error", err && err.message ? err.message : String(err || ""), "error");
        throw err;
    });
    return __appStartupBundlesPromise;
}
function load() {
    ensureAppStartupBundlesLoaded().then(function () {
        appTrace("startup:load:invoke", "Calling runtime load()");
        if (typeof window.__appRuntimeLoad === "function") {
            window.__appRuntimeLoad();
        }
    }).catch(function (err) {
        appTrace("startup:load:error", err && err.message ? err.message : String(err || ""), "error");
        lstat("danger", "فشل بدء التشغيل");
    });
}
function send(cmd, data) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeSend === "function") {
            window.__appRuntimeSend(cmd, data);
        }
    }).catch(function () { });
}
var outboundMsgQueueStorageKey = "chat_outbound_msg_queue_v2";
function shouldQueueOutboundCommand(cmd) {
    if (typeof window.__appRuntimeShouldQueueOutboundCommand === "function") {
        return window.__appRuntimeShouldQueueOutboundCommand(cmd);
    }
    ensureAppRuntimeLoaded().catch(function () { });
    return false;
}
function isPreAuthOutboundCommand(cmd) {
    if (typeof window.__appRuntimeIsPreAuthOutboundCommand === "function") {
        return window.__appRuntimeIsPreAuthOutboundCommand(cmd);
    }
    ensureAppRuntimeLoaded().catch(function () { });
    return ["g", "sagin", "reg"].indexOf(String(cmd || "")) !== -1;
}
function persistOutboundMsgQueue() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimePersistOutboundMsgQueue === "function") {
            window.__appRuntimePersistOutboundMsgQueue();
        }
    }).catch(function () { });
}
function restoreOutboundMsgQueue() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeRestoreOutboundMsgQueue === "function") {
            window.__appRuntimeRestoreOutboundMsgQueue();
        }
    }).catch(function () { });
}
function queueOutboundMessage(cmd, data) {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeQueueOutboundMessage === "function") {
            window.__appRuntimeQueueOutboundMessage(cmd, data);
        }
    }).catch(function () { });
}
var lastSendPresenceAt = 0;
function touchPresenceOnSend() {
    ensureAppRuntimeLoaded().then(function () {
        if (typeof window.__appRuntimeTouchPresenceOnSend === "function") {
            window.__appRuntimeTouchPresenceOnSend();
        }
    }).catch(function () { });
}
function newsock() {
    ensureAppStartupBundlesLoaded().then(function () {
        appTrace("socket:bootstrap:invoke", "Calling runtime newsock()");
        if (typeof window.__appRuntimeNewSock === "function") {
            window.__appRuntimeNewSock();
        }
    }).catch(function (err) {
        appTrace("socket:bootstrap:error", err && err.message ? err.message : String(err || ""), "error");
    });
}
(function () {
    function applyLazyImageHints() {
        var images = document.querySelectorAll("img:not([loading])");
        for (var i = 0; i < images.length; i++) {
            var img = images[i];
            if (!img || img.id === "roomHeaderPic" || img.classList.contains("brb-bot-head-pic") || img.classList.contains("brb-bot-panel-pic")) {
                continue;
            }
            img.setAttribute("loading", "lazy");
            img.setAttribute("decoding", "async");
        }
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyLazyImageHints);
    } else {
        applyLazyImageHints();
    }
})();

var __zuckStylesReady = false;
function ensureZuckStylesLoaded() {
    if (__zuckStylesReady) {
        return;
    }
    var hrefs = [
        "/js/zuck.js/demo/style.css",
        "/js/zuck.js/dist/zuck.min.css",
        "/js/zuck.js/dist/skins/snapgram.css",
        "/js/zuck.js/dist/skins/vemdezap.css",
        "/js/zuck.js/dist/skins/facesnap.css",
        "/js/zuck.js/dist/skins/snapssenger.css"
    ];
    for (var i = 0; i < hrefs.length; i++) {
        if (document.querySelector('link[href="' + hrefs[i] + '"]')) {
            continue;
        }
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = hrefs[i];
        document.head.appendChild(link);
    }
    __zuckStylesReady = true;
}

function canManageBrbBot() {
    if (!power) {
        return false;
    }
    return Number(power.brbbot || 0) > 0 || power.brbbot === true;
}

function getSelectedBotKind() {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return "brb";
    }
    var kind = String(modal.attr("data-kind") || "brb").trim().toLowerCase();
    return ["capitals", "general_questions", "english_word", "fast_challenge", "confession_chair", "odd_number", "missing_letters", "guess_number", "lucky_wheel"].indexOf(kind) === -1 ? "brb" : kind;
}

function getDefaultBotImageForKind(kind) {
    return "/imgs/brb-bot.svg";
}

function getBotImageStorageKey(kind) {
    var safeKind = ["capitals", "general_questions", "english_word", "fast_challenge", "confession_chair", "odd_number", "missing_letters", "guess_number", "lucky_wheel"].indexOf(kind) === -1 ? "brb" : kind;
    return "bot-manager-pic-" + safeKind;
}

function loadStoredBotImage(kind) {
    try {
        return String(window.localStorage.getItem(getBotImageStorageKey(kind)) || "").trim();
    } catch (e) {
        return "";
    }
}

function saveStoredBotImage(kind, value) {
    try {
        var nextValue = String(value || "").trim();
        if (nextValue) {
            window.localStorage.setItem(getBotImageStorageKey(kind), nextValue);
        } else {
            window.localStorage.removeItem(getBotImageStorageKey(kind));
        }
    } catch (e) { }
}

function updateBrbBotPicPreview() {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    var kind = getSelectedBotKind();
    var fallback = getDefaultBotImageForKind(kind);
    var value = $.trim(modal.find("#brbBotPicInput").val() || "");
    modal.find("#brbBotPicPreview").attr("src", value || fallback);
    modal.find(".brb-bot-head-pic").attr("src", value || fallback);
}

function setBrbBotKind(kind) {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    var nextKind = String(kind || "brb").trim().toLowerCase();
    if (["brb", "capitals", "general_questions", "english_word", "fast_challenge", "confession_chair", "odd_number", "missing_letters", "guess_number", "lucky_wheel"].indexOf(nextKind) === -1) {
        nextKind = "brb";
    }
    modal.attr("data-kind", nextKind);
    var savedPic = modal.attr("data-pic-" + nextKind) || loadStoredBotImage(nextKind);
    modal.find("#brbBotPicInput").val(savedPic);
    refreshBrbBotDialogState();
    updateBrbBotPicPreview();
}

function refreshBrbBotDialogState() {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    var kind = getSelectedBotKind();
    var action = String(modal.attr("data-action") || "start").trim().toLowerCase();
    var botLabel = kind === "capitals" ? "بوت العواصم" : (kind === "general_questions" ? "بوت أسئلة عامة" : (kind === "english_word" ? "بوت ترجمة الكلمات" : (kind === "fast_challenge" ? "بوت التحدي السريع" : (kind === "confession_chair" ? "بوت كرسي الاعتراف" : (kind === "guess_number" ? "بوت تخمين الرقم" : (kind === "lucky_wheel" ? "بوت عجلة الحظ" : "بوت برب"))))));
    modal.find(".brb-bot-title").text("إدارة البوتات");
    modal.find(".brb-bot-subtitle").text(kind === "capitals" ? "اختبر معرفة الأعضاء بالعواصم" : (kind === "general_questions" ? "أسئلة متنوعة وسريعة لزيادة التفاعل داخل الغرفة" : (kind === "english_word" ? "يعرض كلمة إنجليزية وأول معنى عربي صحيح يحصل على نقطة" : (kind === "fast_challenge" ? "تحديات كلمات وأرقام سريعة لأول إجابة صحيحة" : (kind === "confession_chair" ? "اختيار عضو عشوائي وسؤال اجتماعي خفيف كل جولة" : "ابدأ لعبة برب أو أعدها أو أوقفها")))));
    if (kind === "odd_number") {
        botLabel = "بوت الرقم المختلف";
        modal.find(".brb-bot-subtitle").text("اعرض أرقاما متشابهة ودع الأعضاء يكتشفون الرقم المختلف");
    } else if (kind === "missing_letters") {
        botLabel = "بوت حروف ناقصة";
        modal.find(".brb-bot-subtitle").text("اعرض كلمات ناقصة ودع الأعضاء يكملون الكلمة الصحيحة");
    } else if (kind === "guess_number") {
        botLabel = "بوت تخمين الرقم";
        modal.find(".brb-bot-subtitle").text("يختار البوت رقماً سرياً ودع الأعضاء يحاولون تخمينه مع تلميحات");
    } else if (kind === "lucky_wheel") {
        botLabel = "بوت عجلة الحظ";
        modal.find(".brb-bot-subtitle").text("يختار عضوا عشوائيا ويعطيه تحديا أو جائزة معنوية كل جولة");
    }
    modal.find(".brb-bot-head-pic").attr("alt", botLabel);
    modal.find('label[for="brbBotPoints"]').text((kind === "confession_chair" || kind === "lucky_wheel") ? "الجولات" : "النقاط");
    modal.find(".brb-bot-points").prop("disabled", action === "stop");
    modal.find(".brb-bot-status").text(
        action === "stop"
            ? "سيتم إيقاف " + botLabel + " مباشرة"
            : (action === "reset"
                ? "سيتم تصفير النقاط وبدء لعبة جديدة في " + botLabel
                : "سيتم بدء لعبة جديدة في " + botLabel)
    );
}

function toggleBrbBotButton() {
    var canUseBrbBot = canManageBrbBot();
    $("#tvis").css("display", canUseBrbBot ? "inline-block" : "none");
    $("#brb-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#capitals-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#general-questions-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#english-word-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#fast-challenge-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#confession-chair-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#odd-number-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#missing-letters-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#guess-number-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#lucky-wheel-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#brb-bot-btn").toggle(false);
}

function openBrbBotPrompt(kind) {
    if (!canManageBrbBot()) {
        alert("لا تملك صلاحية إدارة البوتات");
        return;
    }
    if (!myroom) {
        alert("يجب دخول غرفة أولاً");
        return;
    }
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    populateBrbBotTargets();
    setBrbBotKind(kind || "brb");
    modal.attr("data-action", "start");
    modal.find(".brb-bot-action").removeClass("active");
    modal.find('.brb-bot-action[data-action="start"]').addClass("active");
    modal.find(".brb-bot-points").val("5").prop("disabled", false);
    refreshBrbBotDialogState();
    updateBrbBotPicPreview();
    modal.modal({
        backdrop: true,
        keyboard: true,
        show: true
    });
}

function openCapitalsBotPrompt() {
    openBrbBotPrompt("capitals");
}

function openGeneralQuestionsBotPrompt() {
    openBrbBotPrompt("general_questions");
}

function openEnglishWordBotPrompt() {
    openBrbBotPrompt("english_word");
}

function openFastChallengeBotPrompt() {
    openBrbBotPrompt("fast_challenge");
}

function openConfessionChairBotPrompt() {
    openBrbBotPrompt("confession_chair");
}

function openOddNumberBotPrompt() {
    openBrbBotPrompt("odd_number");
}

function openMissingLettersBotPrompt() {
    openBrbBotPrompt("missing_letters");
}

function openLuckyWheelBotPrompt() {
    openBrbBotPrompt("lucky_wheel");
}

function populateBrbBotTargets() {
    var modal = $("#brbBotModal");
    var select = modal.find("#brbBotRoom");
    if (!select.length) {
        return;
    }
    var selected = String(select.val() || myroom || "__wall__");
    var html = ['<option value="__wall__">الحائط</option>'];
    var seen = {};
    if (Array.isArray(rooms)) {
        for (var i = 0; i < rooms.length; i++) {
            var room = rooms[i];
            if (!room || !room.id || seen[room.id]) {
                continue;
            }
            seen[room.id] = true;
            html.push('<option value="' + brbEscapeHtml(room.id) + '">' + brbEscapeHtml(room.topic || room.id) + '</option>');
        }
    }
    select.html(html.join(""));
    if (selected && select.find('option[value="' + selected.replace(/"/g, '&quot;') + '"]').length) {
        select.val(selected);
    } else if (myroom && select.find('option[value="' + myroom.replace(/"/g, '&quot;') + '"]').length) {
        select.val(myroom);
    } else {
        select.val("__wall__");
    }
}

function setBrbBotDialogAction(action) {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    var nextAction = String(action || "start").trim().toLowerCase();
    if (["start", "reset", "stop"].indexOf(nextAction) === -1) {
        nextAction = "start";
    }
    modal.attr("data-action", nextAction);
    modal.find(".brb-bot-action").removeClass("active");
    modal.find('.brb-bot-action[data-action="' + nextAction + '"]').addClass("active");
    refreshBrbBotDialogState();
}

function submitBrbBotDialog() {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    if (!canManageBrbBot()) {
        alert("لا تملك صلاحية إدارة البوتات");
        return;
    }
    var action = String(modal.attr("data-action") || "start").trim().toLowerCase();
    var targetPoints = parseInt(modal.find(".brb-bot-points").val(), 10) || 5;
    if (targetPoints < 1) {
        targetPoints = 1;
    }
    if (targetPoints > 20) {
        targetPoints = 20;
    }
    var targetValue = String(modal.find("#brbBotRoom").val() || "").trim();
    var targetType = targetValue === "__wall__" ? "wall" : "room";
    var targetId = targetType === "wall" ? "wall" : targetValue;
    if (targetType === "room" && !targetId) {
        alert("اختر غرفة لتشغيل البوت");
        return;
    }
    var kind = getSelectedBotKind();
    var botPic = $.trim(modal.find("#brbBotPicInput").val() || "");
    modal.attr("data-pic-" + kind, botPic);
    saveStoredBotImage(kind, botPic);
    send("botbrb", {
        kind: kind,
        action: action,
        targetPoints: targetPoints,
        targetType: targetType,
        targetId: targetId,
        botPic: botPic
    });
    modal.modal("hide");
}

function uploadBrbBotImageFile(file) {
    if (!file) {
        return;
    }
    var formData = new FormData();
    formData.append("photo", file);
    $.ajax({
        url: "/bot-pic",
        data: formData,
        type: "POST",
        contentType: false,
        processData: false,
        success: function (data) {
            var modal = $("#brbBotModal");
            if (!modal.length) {
                return;
            }
            var kind = getSelectedBotKind();
            modal.find("#brbBotPicInput").val(String(data || ""));
            saveStoredBotImage(kind, String(data || ""));
            updateBrbBotPicPreview();
        },
        error: function () {
            alert("فشل رفع صورة البوت");
        }
    });
}

function pickBrbBotImage() {
    var picker = $('<input type="file" accept="image/*" style="display:none;">');
    $("body").append(picker);
    picker.on("change", function () {
        var file = this.files && this.files[0] ? this.files[0] : null;
        uploadBrbBotImageFile(file);
        picker.remove();
    });
    picker.trigger("click");
}

function resetBrbBotImage() {
    var modal = $("#brbBotModal");
    if (!modal.length) {
        return;
    }
    var kind = getSelectedBotKind();
    modal.find("#brbBotPicInput").val("");
    modal.attr("data-pic-" + kind, "");
    saveStoredBotImage(kind, "");
    updateBrbBotPicPreview();
}

window.toggleBrbBotButton = toggleBrbBotButton;
window.openBrbBotPrompt = openBrbBotPrompt;
window.openCapitalsBotPrompt = openCapitalsBotPrompt;
window.openGeneralQuestionsBotPrompt = openGeneralQuestionsBotPrompt;
window.openEnglishWordBotPrompt = openEnglishWordBotPrompt;
window.openFastChallengeBotPrompt = openFastChallengeBotPrompt;
window.openConfessionChairBotPrompt = openConfessionChairBotPrompt;
window.openOddNumberBotPrompt = openOddNumberBotPrompt;
window.openMissingLettersBotPrompt = openMissingLettersBotPrompt;
window.openGuessNumberBotPrompt = function() { openBrbBotPrompt("guess_number"); };
window.openLuckyWheelBotPrompt = openLuckyWheelBotPrompt;
window.setBrbBotKind = setBrbBotKind;
window.setBrbBotDialogAction = setBrbBotDialogAction;
window.refreshBrbBotDialogState = refreshBrbBotDialogState;
window.submitBrbBotDialog = submitBrbBotDialog;
window.pickBrbBotImage = pickBrbBotImage;
window.resetBrbBotImage = resetBrbBotImage;

(function keepBrbBotButtonSynced() {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", toggleBrbBotButton);
    } else {
        toggleBrbBotButton();
    }
    setInterval(toggleBrbBotButton, 1500);
})();

$(document).on("input", "#brbBotPicInput", function () {
    updateBrbBotPicPreview();
});

function brbEscapeHtml(value) {
    return $("<div>").text(value == null ? "" : String(value)).html();
}

// --- OLD CARROM LOGIC REMOVED ---
function brbAssetPath(path) {
    var value = String(path || "").trim();
    if (!value) {
        return "";
    }
    if (/^(https?:)?\/\//i.test(value) || value.indexOf("data:") === 0 || value.charAt(0) === "/") {
        return value;
    }
    return "/" + value.replace(/^\/+/, "");
}

function renderBrbWinnerMarkup(winner, titleText) {
    if (!winner || typeof winner !== "object") {
        return "";
    }
    var avatar = brbAssetPath(winner.pic || "pic.png");
    var badge = brbAssetPath(winner.ico || "");
    var cover = brbAssetPath(winner.cover || "");
    var theme = brbAssetPath(winner.them || "");
    var cardClass = "brb-winner-card" + (winner.final ? " brb-winner-card-final" : "");
    var cardStyle = theme ? ' style="background-image:url(\'' + theme.replace(/'/g, "%27") + '\')"' : "";
    var badgeHtml = badge ? '<img class="brb-winner-badge" src="' + badge + '" alt="banner">' : "";
    var coverHtml = cover ? '<img class="brb-winner-cover" src="' + cover + '" alt="cover">' : "";
    var crownHtml = '<div class="brb-winner-crown">' + (winner.final ? "👑" : "🏆") + '</div>';
    var chipText = winner.final ? "بطل اللعبة" : "بطل الجولة";
    var sourceText = winner.sourceName ? ('<div class="brb-winner-source">انطلقت من: ' + brbEscapeHtml(winner.sourceName) + '</div>') : "";
    return '' +
        '<div class="' + cardClass + '"' + cardStyle + '>' +
        '<div class="brb-winner-overlay"></div>' +
        '<div class="brb-winner-header">' + brbEscapeHtml(titleText || "فائز بوت برب") + '</div>' +
        '<div class="brb-winner-body">' +
        '<div class="brb-winner-avatar-wrap">' +
        crownHtml +
        '<img class="brb-winner-avatar" src="' + avatar + '" alt="' + brbEscapeHtml(winner.topic || "") + '">' +
        badgeHtml +
        coverHtml +
        '</div>' +
        '<div class="brb-winner-meta">' +
        '<div class="brb-winner-chip">' + brbEscapeHtml(chipText) + '</div>' +
        '<div class="brb-winner-name">' + brbEscapeHtml(winner.topic || "فائز") + '</div>' +
        '<div class="brb-winner-subtitle">' + brbEscapeHtml(winner.final ? "حسم اللعبة بالكامل" : ("الجولة " + (parseInt(winner.roundNumber, 10) || 1))) + '</div>' +
        sourceText +
        '<div class="brb-winner-points">النقاط: ' + brbEscapeHtml((winner.points || 0) + " / " + (winner.targetPoints || 0)) + '</div>' +
        '</div>' +
        '</div>' +
        '</div>';
}

function flushOutboundMsgQueue(stage) {
    if (cpend || !socket || !socket.connected || !window.__outboundMsgQueue || !window.__outboundMsgQueue.length) {
        return;
    }
    var q = window.__outboundMsgQueue.slice(0);
    var keep = [];
    var sendAuthOnly = stage === "preauth";
    var sendPostAuthOnly = stage === "postauth";
    for (var i = 0; i < q.length; i++) {
        var item = q[i];
        var isPreAuth = isPreAuthOutboundCommand(item.cmd);
        if ((sendAuthOnly && !isPreAuth) || (sendPostAuthOnly && isPreAuth)) {
            keep.push(item);
            continue;
        }
        touchPresenceOnSend();
        socket.emit("msg", {
            cmd: item.cmd,
            data: item.data
        });
    }
    window.__outboundMsgQueue = keep;
    persistOutboundMsgQueue();
}



var TV = false,
    isurlradio = [];
function ShowPool(data) {
    if (data == 1) {
        $(".pallboll").fadeOut();
    } else {
        $(".pallboll").fadeIn();
        if (!$(".pallboll").find("iframe").attr("src")) {
            $(".pallboll").find("iframe").attr("src", "https://games.cdn.famobi.com/html5games/0/8-ball-billiards-classic/v250/?fg_domain=play.famobi.com&fg_aid=A-FAMOBI-COM&fg_uid=82038e98-d4e1-46dd-8de9-1460d1395eab&fg_pid=96ab9c2f-6013-4b31-96dc-ccb5c7a89329&fg_beat=976&original_ref=https%3A%2F%2Ffamobi.com%2F");
        }
    }
}
function ShowTV() {
    if (TV == false) {
        TV = true;
        const MyLine = IsMyTV.split(",");
        for (var i = 0; i < MyLine.length; i++) {
            const islisturl = isurlradio.findIndex((x) => x == MyLine[i]);
            if (islisturl == -1) {
                isurlradio.push(MyLine[i]);
                if (MyLine[i].includes(".mp3")) {
                    $("#mic").append('<audio controls="" loop="" play=""><source src="' + MyLine[i] + '"></audio>');
                } else if (MyLine[i]) {
                    $("#mic").append('<iframe src="' + MyLine[i] + '" style="border-radius: 15px;width:100%;height:100px;" scrolling="no" frameborder="no" allowfullscreen></iframe>');
                }
            }
        }
        $("#tv_box").fadeIn();
    } else {
        TV = false;
        $("#tv_box").fadeOut();
    }
}
$(function () {
    var istogladmin = true;
    function showFooterTab(btn) {
        var el = $(btn);
        var target = String(el.attr("data-target") || "").trim();
        if (!target || target.charAt(0) !== "#") {
            return false;
        }
        var tabsRoot = $("#dpnl");
        var pane = tabsRoot.children(target).first();
        if (!pane.length) {
            pane = $(target).first();
        }
        if (!pane.length) {
            return false;
        }
        tabsRoot.children(".tab-pane").removeClass("active in");
        pane.addClass("active in");
        $("#d0 .ae").removeClass("active");
        el.addClass("active");
        return true;
    }
    function footerButtonTitle(btn) {
        var el = $(btn);
        var t = (el.attr("title") || "").trim();
        if (t) return t;
        var target = (el.attr("data-target") || "").trim();
        if (target == "#users") return "المتواجدين";
        if (target == "#chats") return "المحادثات الخاصة";
        if (target == "#rooms") return "غرف الدردشة";
        if (target == "#wall") return "الحائط";
        if (target == "#settings") return "الإعدادات";
        if (target == "#mic") return "البوتات";
        return "";
    }
    function setActiveFooterButtonLabel(btn) {
        var bar = $("#d0");
        if (!bar.length) return;
        bar.find(".ae").attr("data-active-label", "");
        var el = $(btn);
        if (!el.length) return;
        el.attr("data-active-label", footerButtonTitle(el));
    }
    $(document).off("click.footerLabel", "#d0 .ae").on("click.footerLabel", "#d0 .ae", function () {
        setActiveFooterButtonLabel(this);
    });
    $(document).off("click.footerTabsFix", "#d0 .ae[data-target]").on("click.footerTabsFix", "#d0 .ae[data-target]", function () {
        var self = this;
        setTimeout(function () {
            if (showFooterTab(self)) {
                var target = String($(self).attr("data-target") || "").trim();
                if ((target === "#users" || target === "#rooms") && typeof schedulePresencePanelsRefresh === "function") {
                    schedulePresencePanelsRefresh(true);
                }
            }
        }, 0);
    });
    $(document).off("shown.bs.tab.footerLabel", "#d0 .ae[data-toggle='tab']").on("shown.bs.tab.footerLabel", "#d0 .ae[data-toggle='tab']", function () {
        setActiveFooterButtonLabel(this);
    });
    setTimeout(function () {
        var current = $("#d0 .ae[data-target='#users']").first();
        if (current.length) {
            showFooterTab(current[0]);
            setActiveFooterButtonLabel(current);
        }
    }, 50);
    // $("#myadmin").click(function () {
    //     if (istogladmin) {
    //         istogladmin = false;
    //         $(".notadmin").hide();
    //         $(".isadmin").show();
    //         $("#myadmin").text("أدوات اخرى");
    //     } else {
    //         istogladmin = true;
    //         $(".isadmin").hide();
    //         $(".notadmin").show();
    //         $("#myadmin").text("أدوات إداريه");
    //     }
    // });
    
    
    // =========================================================================
    // Anti-Suspension System: Prevents ping timeout when browser goes to background
    // Uses 5 layers: Web Worker heartbeat + Web Lock API + Screen Wake Lock
    // + Hidden Video Keepalive + Visibility Resume
    // =========================================================================

    // Layer 1: Web Worker Heartbeat
    // Web Workers are NOT throttled by mobile browsers when the tab goes to background.
    // The worker sends periodic ticks that wake the main thread to keep Socket.IO alive.
    (function initKeepAliveWorker() {
        try {
            var workerCode = 'var _t=null;self.onmessage=function(e){if(e.data==="start"){if(_t)clearInterval(_t);_t=setInterval(function(){self.postMessage("tick")},15000)}else if(e.data==="stop"){if(_t){clearInterval(_t);_t=null}}};';
            var blob = new Blob([workerCode], { type: "application/javascript" });
            var worker = new Worker(URL.createObjectURL(blob));
            worker.onmessage = function(e) {
                if (e.data === "tick") {
                    if (typeof socket !== "undefined" && socket !== null && socket.connected) {
                        // Send a lightweight custom heartbeat to generate WebSocket traffic.
                        // This resets idle timers at proxy level (Nginx/Cloudflare)
                        // and proves the connection is still alive.
                        socket.emit("hb");
                    }
                    if (typeof window.__forceAudioKeepAlive === "function") {
                        window.__forceAudioKeepAlive();
                    }
                    if (typeof window.__requestAppScreenWakeLock === "function") {
                        window.__requestAppScreenWakeLock("worker");
                    }
                    if (typeof window.__forceVideoKeepAlive === "function") {
                        window.__forceVideoKeepAlive();
                    }
                }
            };
            worker.postMessage("start");
            window.__keepAliveWorker = worker;
        } catch (e) {
            // Web Worker not supported or blocked, gracefully degrade
        }
    })();

    // Layer 2: Web Lock API
    // Requesting a lock tells the browser "this page is doing critical work".
    // Chromium-based browsers will avoid fully freezing the page while a lock is held.
    (function initWebLock() {
        if (typeof navigator !== "undefined" && navigator.locks && navigator.locks.request) {
            try {
                navigator.locks.request("chetos_socket_keepalive", { mode: "shared" }, function() {
                    // Return a promise that never resolves - keeps the lock held forever
                    return new Promise(function() {});
                });
            } catch (e) {}
        }
    })();

    // Layer 3: Screen Wake Lock API
    // Keeps the screen/session awake on supported browsers after a user gesture.
    (function initScreenWakeLock() {
        var screenWakeLock = null;
        var wakeLockPending = false;

        function requestAppScreenWakeLock(reason) {
            if (typeof navigator === "undefined" || !navigator.wakeLock || !navigator.wakeLock.request) {
                return Promise.resolve(false);
            }
            if (document.visibilityState !== "visible") {
                return Promise.resolve(false);
            }
            if (screenWakeLock && !screenWakeLock.released) {
                return Promise.resolve(true);
            }
            if (wakeLockPending) {
                return Promise.resolve(false);
            }

            wakeLockPending = true;
            return navigator.wakeLock.request("screen").then(function(lock) {
                screenWakeLock = lock;
                if (typeof appTrace === "function") {
                    appTrace("app:wake-lock", "Screen wake lock acquired" + (reason ? " via " + reason : ""));
                }
                lock.addEventListener("release", function() {
                    if (screenWakeLock === lock) {
                        screenWakeLock = null;
                    }
                    if (document.visibilityState === "visible") {
                        setTimeout(function() {
                            requestAppScreenWakeLock("release");
                        }, 1000);
                    }
                });
                return true;
            }).catch(function() {
                return false;
            }).then(function(result) {
                wakeLockPending = false;
                return result;
            });
        }

        window.__requestAppScreenWakeLock = requestAppScreenWakeLock;

        $(document).on("pointerdown.keepawake touchstart.keepawake click.keepawake keydown.keepawake", function() {
            requestAppScreenWakeLock("gesture");
            if (typeof window.__forceAudioKeepAlive === "function") {
                window.__forceAudioKeepAlive();
            }
            if (typeof window.__forceVideoKeepAlive === "function") {
                window.__forceVideoKeepAlive();
            }
        });

        window.addEventListener("focus", function() {
            requestAppScreenWakeLock("focus");
        });
        window.addEventListener("pageshow", function() {
            requestAppScreenWakeLock("pageshow");
        });
        window.addEventListener("online", function() {
            requestAppScreenWakeLock("online");
        });
    })();

    // Layer 4: Hidden Video Keepalive
    // Muted inline video fed by a tiny canvas stream gives mobile browsers another
    // reason to keep media scheduling alive without visible UI or audible sound.
    (function initVideoKeepAlive() {
        var keepAliveCanvas = null;
        var keepAliveVideo = null;
        var keepAliveTimer = null;
        var frame = 0;

        function paintKeepAliveFrame() {
            if (!keepAliveCanvas) {
                return;
            }
            var ctx = keepAliveCanvas.getContext("2d");
            if (!ctx) {
                return;
            }
            frame = frame ? 0 : 1;
            ctx.fillStyle = frame ? "#010101" : "#020202";
            ctx.fillRect(0, 0, 2, 2);
        }

        function forceVideoKeepAlive() {
            if (typeof HTMLCanvasElement === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
                return false;
            }
            try {
                if (!keepAliveCanvas) {
                    keepAliveCanvas = document.createElement("canvas");
                    keepAliveCanvas.width = 2;
                    keepAliveCanvas.height = 2;
                }
                paintKeepAliveFrame();

                if (!keepAliveVideo) {
                    keepAliveVideo = document.createElement("video");
                    keepAliveVideo.muted = true;
                    keepAliveVideo.loop = true;
                    keepAliveVideo.autoplay = true;
                    keepAliveVideo.playsInline = true;
                    keepAliveVideo.setAttribute("playsinline", "playsinline");
                    keepAliveVideo.setAttribute("webkit-playsinline", "webkit-playsinline");
                    keepAliveVideo.style.position = "fixed";
                    keepAliveVideo.style.width = "1px";
                    keepAliveVideo.style.height = "1px";
                    keepAliveVideo.style.opacity = "0";
                    keepAliveVideo.style.pointerEvents = "none";
                    keepAliveVideo.style.left = "-10px";
                    keepAliveVideo.style.top = "-10px";
                    keepAliveVideo.style.zIndex = "-1";
                    keepAliveVideo.srcObject = keepAliveCanvas.captureStream(1);
                    document.body.appendChild(keepAliveVideo);
                    keepAliveVideo.addEventListener("pause", function() {
                        setTimeout(forceVideoKeepAlive, 300);
                    });
                    keepAliveVideo.addEventListener("ended", function() {
                        setTimeout(forceVideoKeepAlive, 300);
                    });
                }

                if (!keepAliveTimer) {
                    keepAliveTimer = setInterval(paintKeepAliveFrame, 15000);
                }

                var playPromise = keepAliveVideo.play();
                if (playPromise && typeof playPromise.catch === "function") {
                    playPromise.catch(function() {});
                }
                return true;
            } catch (e) {
                return false;
            }
        }

        window.__forceVideoKeepAlive = forceVideoKeepAlive;

        $(document).on("pointerdown.videokeepalive touchstart.videokeepalive click.videokeepalive keydown.videokeepalive", function() {
            forceVideoKeepAlive();
        });
        window.addEventListener("focus", forceVideoKeepAlive);
        window.addEventListener("pageshow", forceVideoKeepAlive);
        window.addEventListener("online", forceVideoKeepAlive);
    })();

    // Layer 5: Enhanced Visibility Resume (Fast Reconnect on App Resume)
    document.addEventListener("visibilitychange", function() {
        if (document.visibilityState === "visible") {
                    if (typeof appTrace === "function") {
                        appTrace("app:resume", "App returned to foreground");
                    }
                    if (typeof window.__forceAudioKeepAlive === "function") {
                        window.__forceAudioKeepAlive();
                    }
                    if (typeof window.__requestAppScreenWakeLock === "function") {
                        window.__requestAppScreenWakeLock("visible");
                    }
                    if (typeof window.__forceVideoKeepAlive === "function") {
                        window.__forceVideoKeepAlive();
                    }
                    if (typeof socket !== "undefined" && socket !== null) {
                if (socket.connected) {
                    // Socket is still alive! Send heartbeat + notify server we're back
                    socket.emit("hb");
                    socket.emit("page_visibility", { state: "visible" });
                } else if (socket.disconnected) {
                    if (typeof appTrace === "function") {
                        appTrace("app:resume:reconnect", "Socket was disconnected, forcing immediate reconnect");
                    }
                    // Bypass any delay - reconnect immediately
                    socket.connect();
                }
            }
        } else if (document.visibilityState === "hidden") {
            // Notify server that page is going to background
            if (typeof socket !== "undefined" && socket !== null && socket.connected) {
                socket.emit("page_visibility", { state: "hidden" });
            }
            if (typeof window.__forceAudioKeepAlive === "function") {
                window.__forceAudioKeepAlive();
            }
            if (typeof window.__forceVideoKeepAlive === "function") {
                window.__forceVideoKeepAlive();
            }
        }
    });
});
var Mystram, mediaRecorder, currentPmRecorderId = null, pmRecorderTimerId = null, pmRecorderStartedAt = 0;
function formatPmRecorderDuration(ms) {
    var totalSeconds = Math.max(0, Math.floor((ms || 0) / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}
function setPmRecorderUiState(id, isActive) {
    var win = $(".w" + id);
    if (!win.length) {
        return;
    }
    win.toggleClass("pm-window-recording", !!isActive);
    if (!isActive) {
        win.find(".pm-window-recorder__time").text("0:00");
    }
}
function stopPmRecorderTimer() {
    if (pmRecorderTimerId) {
        clearInterval(pmRecorderTimerId);
        pmRecorderTimerId = null;
    }
}
function startPmRecorderTimer(id) {
    stopPmRecorderTimer();
    pmRecorderStartedAt = Date.now();
    var win = $(".w" + id);
    if (!win.length) {
        return;
    }
    win.find(".pm-window-recorder__time").text("0:00");
    pmRecorderTimerId = setInterval(function () {
        win.find(".pm-window-recorder__time").text(formatPmRecorderDuration(Date.now() - pmRecorderStartedAt));
    }, 250);
}
function StartRecorder(id) {
    if (isrecorder == false && istalkromm == false) {
        if (id) {
            navigator.mediaDevices.getUserMedia({
                audio: true
            }).then(function (mediaStream) {
                Mystram = mediaStream;
                mediaRecorder = new MediaRecorder(mediaStream);
                mediaRecorder.onstart = function (e) {
                    this.chunks = [];
                };
                mediaRecorder.ondataavailable = function (e) {
                    this.chunks.push(e.data);
                };
                mediaRecorder.onstop = function (e) {
                    var blob = new Blob(this.chunks, {
                        type: "audio/m4a"
                    });
                    send("sendVoice", {
                        voice: blob,
                        id: id
                    });
                    isrecorder = false;
                };
                isrecorder = true;
                currentPmRecorderId = id;
                setPmRecorderUiState(id, true);
                startPmRecorderTimer(id);
                mediaRecorder.start();
            }).catch(function () {
                currentPmRecorderId = null;
                stopPmRecorderTimer();
                setPmRecorderUiState(id, false);
            });
        }
    } else {
        alert("الرجاء المحاولة في وقت لاحق");
    }
}
function StopRecorder(state) {
    if (currentPmRecorderId != null) {
        setPmRecorderUiState(currentPmRecorderId, false);
    }
    stopPmRecorderTimer();

    if (mediaRecorder) {
        if (state) {
            // Normal stop (triggers onstop -> send)
            mediaRecorder.stop();
        } else {
            // Cancel (prevent sending)
            mediaRecorder.onstop = null;
            if (mediaRecorder.state !== "inactive") {
                mediaRecorder.stop();
            }
        }
    }
    isrecorder = false;

    if (Mystram != null) {
        Mystram.getTracks().forEach(function (track) {
            track.stop();
        });
        Mystram = null;
    }
    currentPmRecorderId = null;
}
var tried = 0;
var reconnectTimer = null;
var reconnecting = false;
var reconnectDelayStartMs = 1500;
var reconnectDelayMs = reconnectDelayStartMs;
var reconnectDelayMaxMs = 30000;
var reconnectMaxAttempts = 8;
var pendingReconnectRoomSync = false;
var ReconnectState = { IDLE: 0, WAITING: 1, CONNECTING: 2, SYNCING: 3 };
var currentReconnectState = ReconnectState.IDLE;

function resetReconnectState() {
    tried = 0;
    reconnecting = false;
    currentReconnectState = ReconnectState.IDLE;
    reconnectDelayMs = reconnectDelayStartMs;
    if (reconnectTimer != null) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
    if (typeof cancelSocketHealthProbe === "function") {
        cancelSocketHealthProbe();
    }
}
function handleReconnectFailed() {
    if (typeof appTrace === "function") {
        appTrace("reconnect:failed", "Max attempts (" + reconnectMaxAttempts + ") exhausted", "error");
    }
    resetReconnectState();
    cpend = false;
    $(".ovr").remove();
    $(document.body).append(
        '<div class="ovr" style="width:100%;height:100%;z-index:999999;position:fixed;left:0;top:0;background:rgba(10,10,20,0.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:inherit;">' +
        '<div style="border-radius:20px;padding:32px 28px 28px;max-width:320px;width:88%;text-align:center;background:linear-gradient(145deg,rgba(30,30,50,0.95),rgba(20,20,35,0.98));box-shadow:0 20px 60px rgba(0,0,0,0.6),0 0 0 1px rgba(255,255,255,0.06),inset 0 1px 0 rgba(255,255,255,0.08);color:#fff;">' +
        '<div style="width:64px;height:64px;margin:0 auto 18px;border-radius:50%;background:linear-gradient(135deg,rgba(239,68,68,0.15),rgba(239,68,68,0.05));display:flex;align-items:center;justify-content:center;border:2px solid rgba(239,68,68,0.2);">' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
        '</div>' +
        '<div style="font-size:17px;font-weight:700;margin-bottom:8px;color:#fff;">\u062a\u0645 \u0642\u0637\u0639 \u0627\u0644\u0627\u062a\u0635\u0627\u0644</div>' +
        '<div style="font-size:13px;color:rgba(255,255,255,0.5);margin-bottom:24px;line-height:1.7;">\u062a\u0639\u0630\u0631 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0628\u0627\u0644\u062e\u0627\u062f\u0645 \u0628\u0639\u062f \u0639\u062f\u0629 \u0645\u062d\u0627\u0648\u0644\u0627\u062a.<br>\u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u062a\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062a\u0631\u0646\u062a.</div>' +
        '<button onclick="location.reload()" style="background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border:none;border-radius:12px;padding:12px 36px;font-size:14px;font-weight:700;cursor:pointer;transition:all 0.2s ease;box-shadow:0 4px 15px rgba(99,102,241,0.4);width:100%;letter-spacing:0.3px;" onmouseover="this.style.transform=\'scale(1.03)\';this.style.boxShadow=\'0 6px 20px rgba(99,102,241,0.5)\';" onmouseout="this.style.transform=\'scale(1)\';this.style.boxShadow=\'0 4px 15px rgba(99,102,241,0.4)\';">' +
        '<span style="display:inline-flex;align-items:center;gap:6px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg> \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629</span>' +
        '</button>' +
        '</div></div>'
    );
    try {
        if (socket && typeof socket.disconnect === "function") {
            socket.disconnect();
        }
    } catch (e) {}
}
function retry() {
    fixSize(1);
    if (myid == null || window.__skipSocketReconnectOnce === true) {
        return;
    }
    if (tried >= reconnectMaxAttempts) {
        handleReconnectFailed();
        return;
    }
    if (reconnecting || reconnectTimer != null || currentReconnectState === ReconnectState.CONNECTING) {
        if (typeof appTrace === "function") { appTrace("reconnect:skip", "Already attempting reconnect"); }
        return;
    }
    cpend = true;
    tried++;
    currentReconnectState = ReconnectState.WAITING;

    var suppressReconnectOverlay = window.__suppressReconnectOverlayUntil && Date.now() < window.__suppressReconnectOverlayUntil;
    var delaySecs = Math.round(reconnectDelayMs / 1000);

    if (!suppressReconnectOverlay) {
        $(".ovr").remove();
        if ($(".ovr").length == 0) {
            $(document.body).append(
                '<div class="ovr" style="width:100%;height:100%;z-index:999999;position:fixed;left:0;top:0;background:rgba(10,10,20,0.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:inherit;">' +
                '<div class="ovr-card" style="border-radius:20px;padding:32px 24px 24px;max-width:300px;width:85%;text-align:center;background:linear-gradient(145deg,rgba(30,30,50,0.95),rgba(20,20,35,0.98));box-shadow:0 20px 60px rgba(0,0,0,0.5),0 0 0 1px rgba(255,255,255,0.06),inset 0 1px 0 rgba(255,255,255,0.08);color:#fff;">' +
                '<div style="width:56px;height:56px;margin:0 auto 16px;position:relative;">' +
                '<div style="width:56px;height:56px;border-radius:50%;border:3px solid rgba(255,255,255,0.08);border-top-color:#6366f1;animation:ovr-spin 0.8s linear infinite;"></div>' +
                '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l22 22"></path><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path><path d="M10.71 5.05A16 16 0 0 1 22.56 9"></path><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>' +
                '</div></div>' +
                '<div style="font-size:15px;font-weight:700;margin-bottom:6px;color:#fff;">\u062c\u0627\u0631\u064a \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644</div>' +
                '<div class="ovr-status" style="font-size:12px;color:rgba(255,255,255,0.45);margin-bottom:16px;">\u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629 ' + tried + ' \u0645\u0646 ' + reconnectMaxAttempts + ' \u00b7 ' + delaySecs + ' \u062b\u0627\u0646\u064a\u0629</div>' +
                '<div style="display:flex;justify-content:center;gap:5px;margin-bottom:18px;">' +
                (function(){ var dots=""; for(var di=0;di<reconnectMaxAttempts;di++){ dots+="<div style=\"width:8px;height:8px;border-radius:50%;transition:all 0.3s ease;" + (di<tried ? "background:#6366f1;box-shadow:0 0 6px rgba(99,102,241,0.5);" : "background:rgba(255,255,255,0.12);") + "\"></div>"; } return dots; })() +
                '</div>' +
                '<div style="display:flex;gap:8px;justify-content:center;">' +
                '<button class="btn" onclick="window.onbeforeunload=null;location.href=\'/\';" style="background:rgba(239,68,68,0.15);color:rgba(239,68,68,0.8);border:1px solid rgba(239,68,68,0.2);border-radius:10px;padding:8px 16px;font-size:12px;cursor:pointer;transition:all 0.2s ease;" onmouseover="this.style.background=\'rgba(239,68,68,0.25)\';this.style.color=\'#ef4444\';" onmouseout="this.style.background=\'rgba(239,68,68,0.15)\';this.style.color=\'rgba(239,68,68,0.8)\';">' +
                '\u062a\u0633\u062c\u064a\u0644 \u062e\u0631\u0648\u062c</button>' +
                '<button class="btn" onclick="$(this).closest(\'.ovr\').remove();" style="background:rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:8px 16px;font-size:12px;cursor:pointer;transition:all 0.2s ease;" onmouseover="this.style.background=\'rgba(255,255,255,0.1)\';this.style.color=\'rgba(255,255,255,0.8)\';" onmouseout="this.style.background=\'rgba(255,255,255,0.06)\';this.style.color=\'rgba(255,255,255,0.5)\';">' +
                '\u0625\u063a\u0644\u0627\u0642</button>' +
                '</div>' +
                '</div></div>' +
                '<style>.ovr{animation:ovr-fadein 0.25s ease}@keyframes ovr-fadein{from{opacity:0}to{opacity:1}}@keyframes ovr-spin{to{transform:rotate(360deg)}}</style>'
            );
        }
    } else {
        setTimeout(function () {
            if (!cpend || (socket && socket.connected)) {
                return;
            }
            $(".ovr").remove();
            $(document.body).append(
                '<div class="ovr" style="width:100%;height:100%;z-index:999999;position:fixed;left:0;top:0;background:rgba(10,10,20,0.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:inherit;">' +
                '<div class="ovr-card" style="border-radius:20px;padding:32px 24px 24px;max-width:300px;width:85%;text-align:center;background:linear-gradient(145deg,rgba(30,30,50,0.95),rgba(20,20,35,0.98));box-shadow:0 20px 60px rgba(0,0,0,0.5),0 0 0 1px rgba(255,255,255,0.06),inset 0 1px 0 rgba(255,255,255,0.08);color:#fff;">' +
                '<div style="width:56px;height:56px;margin:0 auto 16px;position:relative;">' +
                '<div style="width:56px;height:56px;border-radius:50%;border:3px solid rgba(255,255,255,0.08);border-top-color:#6366f1;animation:ovr-spin 0.8s linear infinite;"></div>' +
                '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l22 22"></path><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path><path d="M10.71 5.05A16 16 0 0 1 22.56 9"></path><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>' +
                '</div></div>' +
                '<div style="font-size:15px;font-weight:700;margin-bottom:6px;color:#fff;">\u062c\u0627\u0631\u064a \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644</div>' +
                '<div class="ovr-status" style="font-size:12px;color:rgba(255,255,255,0.45);margin-bottom:16px;">\u064a\u062a\u0645 \u0627\u0644\u0627\u062a\u0635\u0627\u0644...</div>' +
                '<div style="display:flex;gap:8px;justify-content:center;">' +
                '<button class="btn" onclick="window.onbeforeunload=null;location.href=\'/\';" style="background:rgba(239,68,68,0.15);color:rgba(239,68,68,0.8);border:1px solid rgba(239,68,68,0.2);border-radius:10px;padding:8px 16px;font-size:12px;cursor:pointer;transition:all 0.2s ease;" onmouseover="this.style.background=\'rgba(239,68,68,0.25)\';this.style.color=\'#ef4444\';" onmouseout="this.style.background=\'rgba(239,68,68,0.15)\';this.style.color=\'rgba(239,68,68,0.8)\';">' +
                '\u062a\u0633\u062c\u064a\u0644 \u062e\u0631\u0648\u062c</button>' +
                '<button class="btn" onclick="$(this).closest(\'.ovr\').remove();" style="background:rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:8px 16px;font-size:12px;cursor:pointer;transition:all 0.2s ease;" onmouseover="this.style.background=\'rgba(255,255,255,0.1)\';this.style.color=\'rgba(255,255,255,0.8)\';" onmouseout="this.style.background=\'rgba(255,255,255,0.06)\';this.style.color=\'rgba(255,255,255,0.5)\';">' +
                '\u0625\u063a\u0644\u0627\u0642</button>' +
                '</div>' +
                '</div></div>' +
                '<style>.ovr{animation:ovr-fadein 0.25s ease}@keyframes ovr-fadein{from{opacity:0}to{opacity:1}}@keyframes ovr-spin{to{transform:rotate(360deg)}}</style>'
            );
        }, Math.max(0, window.__suppressReconnectOverlayUntil - Date.now()));
    }

    // Prevent recreating the socket, let Socket.io native reconnection handle it
    // We only update the UI overlay here to show the progress.
    var jitter = Math.floor(Math.random() * 500);
    var actualDelay = reconnectDelayMs + jitter;

    if (typeof appTrace === "function") {
        appTrace("reconnect:ui_update", { delay: actualDelay, attempt: tried });
    }

    reconnectTimer = setTimeout(function () {
        reconnectTimer = null;
        reconnecting = true;
        currentReconnectState = ReconnectState.CONNECTING;
        // Check if Socket.IO gave up. If so, manually connect.
        if (socket && socket.disconnected && !socket.active) {
            socket.connect();
        }
    }, actualDelay);

    // Exponential backoff
    reconnectDelayMs = Math.min(reconnectDelayMs * 2, reconnectDelayMaxMs);
}
function escapeHtml(str) {
    var map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
    };
    return str.replace(/[&<>"']/g, function (m) {
        return map[m];
    });
}
function getUrlParameter(sParam) {
    var sPageURL = window.location.search.substring(1);
    var sURLVariables = sPageURL.split("&");
    for (var i = 0; i < sURLVariables.length; i++) {
        var sParameterName = sURLVariables[i].split("=");
        if (sParameterName[0] == sParam) {
            return ("" + decodeURIComponent(sParameterName[1])).split("<").join("&#x3C;");
        }
    }
}
function toEnglishDigits(str) {
    str = String(str || "");
    var eastArabicZero = "\u06F0".charCodeAt(0);
    str = str.replace(/[\u06F0-\u06F9]/g, function (t) {
        return String(t.charCodeAt(0) - eastArabicZero);
    });
    var arabicIndicZero = "\u0660".charCodeAt(0);
    str = str.replace(/[\u0660-\u0669]/g, function (t) {
        return String(t.charCodeAt(0) - arabicIndicZero);
    });
    return str;
}
function rusers(rid) {
    return $.grep(users || [], function (e) {
        return e && e.roomid == rid;
    });
}
function gettext(d) {
    $.each(d.find("img"), function (i, e) {
        var alt = $(e).attr("alt");
        if (alt != null) {
            $("<x>" + alt + "</x>").insertAfter($(e));
        }
        $(e).remove();
    });
    return $(d).text();
}

function fxi() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutFxi === "function") {
            window.__appLayoutFxi();
        }
    }).catch(function () { });
}
function fixI(el) {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutFixI === "function") {
            window.__appLayoutFixI(el);
        }
    }).catch(function () { });
}
function blurI() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutBlurI === "function") {
            window.__appLayoutBlurI();
        }
    }).catch(function () { });
}
function removegifpic(data) {
    if (typeof data !== "string" || !data) {
        return "pic.webp";
    }
    var lower = data.toLowerCase();
    var defaultWebpMap = {
        "pic.png": "pic.webp",
        "/pic.png": "/pic.webp",
        "pich.png": "pich.webp",
        "/pich.png": "/pich.webp",
        "room.png": "room.webp",
        "/room.png": "/room.webp",
        "prv1.png": "prv1.webp",
        "/prv1.png": "/prv1.webp"
    };
    if (defaultWebpMap[lower]) {
        return defaultWebpMap[lower];
    }
    if (/^\/?(pic|picroom|pic2|cover|sico|site|bot-pic)\/[^?#]+\.(gif|png|jpe?g|bmp|avif)(\?.*)?$/i.test(data)) {
        return data.replace(/(\?.*)?$/i, ".webp$1");
    }
    if (
        lower.includes(".png") ||
        lower.includes(".jpg") ||
        lower.includes(".jpeg") ||
        lower.includes(".webp") ||
        lower.includes(".bmp") ||
        lower.includes(".avif") ||
        lower.includes("picroom")
    ) {
        return data;
    }
    if (lower.includes(".gif")) {
        return data.replace(/\.gif(\?.*)?$/i, ".jpg.jpg$1");
    }
    return data;
}
function imageExists(image_url) {
    // Non-blocking check only; never freeze UI waiting for network I/O.
    return Promise.resolve(Boolean(image_url)).then(function (ok) {
        return ok;
    });
}
function removegifs(data) {
    if (typeof data !== "string") {
        return data;
    }
    return data.indexOf("gif") !== -1 ? data.replace("gif", "jpg") + ".jpg" : data;
}
function sendbc(wfile) {
    ensureAppSendWallLoaded().then(function () {
        if (typeof window.__sendbcDeferredLoader === "function") {
            window.__sendbcDeferredLoader(wfile);
        }
    }).catch(function (err) {
        appTrace("sendbc:error", err && err.message ? err.message : String(err || ""), "error");
    });
}
function openWallYoutubeSearchDialog() {
    ensureAppSendWallLoaded().then(function () {
        if (typeof window.__openWallYoutubeSearchDeferredLoader === "function") {
            window.__openWallYoutubeSearchDeferredLoader();
        }
    }).catch(function (err) {
        appTrace("wall-youtube:error", err && err.message ? err.message : String(err || ""), "error");
    });
    return false;
}
function openRoomYoutubeSearchDialog() {
    ensureAppSendWallLoaded().then(function () {
        if (typeof window.__openWallYoutubeSearchDeferredLoader === "function") {
            window.__openWallYoutubeSearchDeferredLoader("room");
        }
    }).catch(function (err) {
        appTrace("room-youtube:error", err && err.message ? err.message : String(err || ""), "error");
    });
    return false;
}
function openWallTikTokDialog() {
    ensureAppSendWallLoaded().then(function () {
        if (typeof window.__openWallTikTokSearchDeferredLoader === "function") {
            window.__openWallTikTokSearchDeferredLoader();
        }
    }).catch(function (err) {
        appTrace("wall-tiktok:error", err && err.message ? err.message : String(err || ""), "error");
    });
    return false;
}
function closeWallComposerMenu() {
    var menu = $(".wall-composer-menu");
    menu.removeClass("is-open");
    menu.find(".wall-composer-menu__panel").hide();
    menu.find(".wall-composer-menu__toggle").attr("aria-expanded", "false");
}
function closeWallPostMenus() {
    var menu = $(".wall-post-header-actions");
    menu.removeClass("is-open");
    menu.find(".wall-post-options-menu").hide();
    menu.find(".wall-post-option-btn").attr("aria-expanded", "false");
}
function toggleWallPostMenu(el, ev) {
    if (ev && typeof ev.preventDefault === "function") {
        ev.preventDefault();
    }
    if (ev && typeof ev.stopPropagation === "function") {
        ev.stopPropagation();
    }
    var trigger = $(el);
    var host = trigger.closest(".wall-post-header-actions");
    if (!host.length) {
        return false;
    }
    var willOpen = !host.hasClass("is-open");
    closeWallPostMenus();
    if (willOpen) {
        host.addClass("is-open");
        host.find(".wall-post-options-menu").show();
        host.find(".wall-post-option-btn").attr("aria-expanded", "true");
    }
    return false;
}
function wallPostDeleteAction(bid) {
    closeWallPostMenus();
    if (confirm("هل تريد حذف المنشور؟")) {
        send("delbc", {
            bid: bid
        });
    }
    return false;
}
function wallPostReportAction(bid) {
    closeWallPostMenus();
    try {
        send("reportbc", {
            bid: bid
        });
    } catch (err) { }
    alert("تم إرسال البلاغ");
    return false;
}
function toggleWallComments(el, ev) {
    if (ev && typeof ev.preventDefault === "function") {
        ev.preventDefault();
    }
    if (ev && typeof ev.stopPropagation === "function") {
        ev.stopPropagation();
    }
    var card = $(el).closest(".wall-post-card");
    if (!card.length) {
        return false;
    }
    var box = card.find(".wall-comment-box, .sco").first();
    var list = card.find(".wall-comments-list, .bccos").first();
    if (box.length) {
        box.stop(true, true).slideToggle(180);
    }
    if (list.length) {
        list.stop(true, true).slideToggle(180);
    }
    return false;
}
function toggleWallComposerMenu() {
    var menu = $(".wall-composer-menu");
    if (!menu.length) {
        return false;
    }
    if (menu.hasClass("is-open")) {
        closeWallComposerMenu();
        return false;
    }
    closeWallComposerMenu();
    menu.addClass("is-open");
    menu.find(".wall-composer-menu__panel").show();
    menu.find(".wall-composer-menu__toggle").attr("aria-expanded", "true");
    return false;
}
$(document).on("click", function (ev) {
    if (!$(ev.target).closest(".wall-composer-menu").length) {
        closeWallComposerMenu();
    }
    if (!$(ev.target).closest(".wall-post-header-actions").length) {
        closeWallPostMenus();
    }
});
$(document).on("keydown", function (ev) {
    if (ev.key === "Escape") {
        closeWallComposerMenu();
        closeWallPostMenus();
    }
});
$(document).on("click", '#d0 .ae[data-target]', function () {
    var target = String($(this).attr("data-target") || "").trim();
    if (target === "#wall") {
        return;
    }
    if (__activeInlineMediaSession && __activeInlineMediaSession.wallPortal) {
        closeInlineMediaSession(__activeInlineMediaSession, {
            restoreTrigger: true
        });
    }
});
function checkTopWall() {
    ensureAppSocialLoaded().then(function () {
        if (checkTopWall !== window.__checkTopWallDeferredLoader) {
            checkTopWall();
        }
    }).catch(function () { });
}
window.__checkTopWallDeferredLoader = checkTopWall;

function remstor(x, a) {
    ensureAppSocialLoaded().then(function () {
        if (remstor !== window.__remstorDeferredLoader) {
            remstor(x, a);
        }
    }).catch(function () { });
}
window.__remstorDeferredLoader = remstor;

function checkstories() {
    ensureAppSocialLoaded().then(function () {
        if (checkstories !== window.__checkstoriesDeferredLoader) {
            checkstories();
        }
    }).catch(function () { });
}
window.__checkstoriesDeferredLoader = checkstories;
// function checkTopWall() {
//     $.get("top10wall", function (d) {

//         if (typeof d == "string") {
//             d = JSON.parse(d);
//         }

//     var flag = 0;
//     var leng;
//     var Walltop = [10];
//     Walltop = d;
//      Walltop = Walltop.sort((a, b) => b.top - a.top);

//     console.log("Walltop")
//     console.log(Walltop)
//     leng = 3;
//     $(".topWall3 div").addClass("toptop").css("backgroundImage", "").find("span").text("")
//     $(".topWall10").html("")
//     Walltop.forEach(function (i, x) {
//         if (x < 3) {
//             var tot2 = i.pc + i.com + i.like;
//             var it = $(".topWall3 .top" + (x + 1));
//             var it2 = $(".to" + (x + 1));
//             it.removeClass("toptop")

//             it.css("backgroundImage", "url('" + i.pic + "')")
//             console.log(it.css("backgroundImage"), i.pic)
//             it.find("span").text(i.topic)
//             it2.find("p").text(i.top);
//         } else {

//             $.get("top10walld?cmd=setpower&lid="+i.uid, function (d) {


//                 if (typeof d == "string") {
//                     d = JSON.parse(d);
//                 }
//                 console.log("ssssssssssssssssssssss");
//                 console.log(d);
//                 var data=d;
//                 $.each(data, function (i, e) {
//                     console.log(e.otype);
//                 if(e.otype=="msg"){
//                     pc+=e.top;

//                 }else if(e.otype=="like"){
//                     like+=e.top;

//                 }else if(e.otype=="comment"){
//                     com+=e.top;

//                 }


//                 });

//         });
//         tot = pc + com + like;
//         var it = $(`<div class="fl top" >
//                     <span class="corner fl dots">`+ (x + 1) + `</span>
//                     <img style="background-image:url('`+ i.pic + `');" class="fitimg fl u-pic">
//                     <div class="fl">
//                         <span class="corner dots topic"></span>
//                         <div class="fr">

//                             <span title="اجمالي عدد منشوراتك" class="fr " style="   margin-top: -11px;width: 19%;    color: #099c0c;border-radius: 4px;  ">`+ tot + `</span>
//                             <span title="اجمالي عدد منشوراتك" class="fr"  style=" margin-top: -11px;width:15%; ">= </span>
//                             <span title="اجمالي عدد منشوراتك" class="fr fa fa-pencil-square-o">`+ pc + `</span>
//                             <span title="اجمالي عدد التعليقات التي حصلت عليها منشوراتك" class="fr fa fa-commenting-o" style="margin: -6px 4px 0;width: 20%;">`+ com + `</span>
//                             <span title="اجمالي عدد الايكات التي حصلت عليها منشوراتك" class="fr fa fa-thumbs-up">`+ like + `</span>

//                         </div>
//                     </div>
//                 </div>`).appendTo(".topWall10");
//         it.find(".topic").text(i.topic)
//         leng += 1;
//         tot=0 , pc=0 , com =0, like=0;
//         }
//     })
//     for (var i = 0; i < (10 - leng); i++) {
//         var ht = `<div class="fl top toptop" >
//                 <span class="corner fl dots">`+ (i + (leng + 1)) + `</span>
//                 <img style="" class="fitimg fl u-pic">
//                 <div class="fl">
//                     <span class="corner dots topic"></span>
//                     <div class="fr">
//                         <span class="fr fa fa-pencil-square-o"></span>
//                         <span class="fr fa fa-commenting-o" style="margin: -6px 4px 0;width: 33%;"></span>
//                         <span class="fr fa fa-thumbs-up"></span>
//                         <span class="fr fa fa-thumbs-up"></span>
//                     </div>
//                 </div>
//             </div>`
//         $(ht).appendTo(".topWall10");
//     }
//     $('.dpnl').show();

//  });

// }
function getop() {
    $.get("top10", function (d) {
        if (typeof d == "string") {
            d = JSON.parse(d);
        }
        var data = d;
        var ltop = $(".ltop");
        ltop.children().remove();
        var utop = $("#utop").html();
        ltop.children().remove();
        $.each(data, function (i, e) {
            if (i < 10) {
                if (i == 0) {
                    $('.u-top1').css("background-image", 'url("' + removegifpic(e.pic) + '")');
                    $(".u-top1").css("border", '3pt solid rgb(252 186 41)');
                    $(".u-topic1").text(e.topic);
                    $(".u-topic1").css("color", 'rgb(252 186 41)');
                } else if (i == 1) {
                    $('.u-top2').css("background-image", 'url("' + removegifpic(e.pic) + '")');
                    $(".u-top2").css("border", '3pt solid hsl(216deg 25% 80%)');
                    $(".u-topic2").text(e.topic);
                    $(".u-topic2").css("color", 'hsl(216deg 25% 80%)');
                } else if (i == 2) {
                    $('.u-top3').css("background-image", 'url("' + removegifpic(e.pic) + '")');
                    $(".u-top3").css("border", '3pt solid hsl(23deg 84% 70%)');
                    $(".u-topic3").css("color", 'hsl(23deg 84% 70%)');
                    $(".u-topic3").text(e.topic);
                } else {
                    var uh = $(utop);
                    uh.find(".ntop").text(i + 1);
                    uh.find(".u-topic").text(e.topic);
                    uh.find(".u-pic").css("background-image", 'url("' + removegifpic(e.pic) + '")');
                    uh.find(".co").text(e.evaluation);
                };
                ltop.append(uh);
            };
        });
    });
};
function refreshonline() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutRefreshonline === "function") {
            window.__appLayoutRefreshonline();
        }
    }).catch(function () { });
}
function fixSize(again) {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutFixSize === "function") {
            window.__appLayoutFixSize(again);
        }
    }).catch(function () { });
}
function startcss() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutStartcss === "function") {
            window.__appLayoutStartcss();
        }
    }).catch(function () { });
}
function docss() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutDocss === "function") {
            window.__appLayoutDocss();
        }
    }).catch(function () { });
}
function pickedemo(e) {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutPickedemo === "function") {
            window.__appLayoutPickedemo(e);
        }
    }).catch(function () { });
}
function pickedgift(e) {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutPickedgift === "function") {
            window.__appLayoutPickedgift(e);
        }
    }).catch(function () { });
}
function getOnlineGiftTargets() {
    if (typeof window.__appLayoutGetOnlineGiftTargets === "function") {
        return window.__appLayoutGetOnlineGiftTargets();
    }
    ensureAppLayoutLoaded().catch(function () { });
    return [];
}
function pickGiftTarget(file, coin) {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutPickGiftTarget === "function") {
            window.__appLayoutPickGiftTarget(file, coin);
        }
    }).catch(function () { });
}
function setRoomMicsVisibility(show) {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutSetRoomMicsVisibility === "function") {
            window.__appLayoutSetRoomMicsVisibility(show);
        }
    }).catch(function () { });
}
function ensureRoomMicsToggleReady() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutEnsureRoomMicsToggleReady === "function") {
            window.__appLayoutEnsureRoomMicsToggleReady();
        }
    }).catch(function () { });
}
function toggleRoomMics() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutToggleRoomMics === "function") {
            window.__appLayoutToggleRoomMics();
        }
    }).catch(function () { });
}
var lastRoomMicStateRequestAt = 0;
var lastRoomMicStateRequestRoomId = "";
var ROOM_MIC_STATE_REQUEST_THROTTLE_MS = 300;
function roomSupportsStageMics(roomObj) {
    if (!roomObj) {
        return false;
    }
    var broadcastEnabled = (roomObj.broadcast === true || roomObj.broadcast === 1 || roomObj.broadcast === "1");
    var micCount = parseInt((typeof roomObj.stage_count !== "undefined" ? roomObj.stage_count : roomObj.mic), 10);
    if (!broadcastEnabled) {
        return false;
    }
    if (isNaN(micCount)) {
        return true;
    }
    return micCount > 0;
}
function requestCurrentRoomMicState(force) {
    var roomId = normalizeRoomId(myroom);
    if (!roomId || !socket || !socket.connected) {
        return;
    }
    var room = getroom(roomId);
    if (!roomSupportsStageMics(room)) {
        return;
    }
    var now = Date.now();
    var safeRoomId = String(roomId || "");
    if (!force) {
        var sameRoomAsLastRequest = !!(lastRoomMicStateRequestRoomId && lastRoomMicStateRequestRoomId === safeRoomId);
        if (sameRoomAsLastRequest && (now - lastRoomMicStateRequestAt) < ROOM_MIC_STATE_REQUEST_THROTTLE_MS) {
            return;
        }
    }
    lastRoomMicStateRequestAt = now;
    lastRoomMicStateRequestRoomId = safeRoomId;
    try {
        socket.emit("broadcasting", { cmd: "all" });
    } catch (e) { }
}
function hideRoomMicBarImmediate() {
    try {
        if (typeof window.__appStagePrepareRoomSwitch === "function") {
            window.__appStagePrepareRoomSwitch("", false);
        }
    } catch (stageCleanupErr) { }
    var root = getMicBarRoot();
    if (root && root.length) {
        root.hide();
        root.html("").css("padding", "0px");
    }
    $("#room").removeClass("xqv-mh-1 xqv-mics-active");
    try {
        $("#d2").css("padding-top", "0px");
    } catch (e) { }
}
function ensureRoomMicBarBootstrapped() {
    var room = getroom(normalizeRoomId(myroom));
    if (!roomSupportsStageMics(room)) {
        return;
    }
    var root = getMicBarRoot();
    if (!root.length) {
        return;
    }
    $("#room").addClass("xqv-mics-active");
    root.show();
    if (root.find(".prod").length) {
        return;
    }
    try {
        fp();
    } catch (e) { }
}
function normalizeRoomMessageModeUi(mode) {
    return String(mode || "").toLowerCase() === "local" ? "local" : "real";
}
function getRoomMessageModeMeta(mode) {
    var normalizedMode = normalizeRoomMessageModeUi(mode);
    if (normalizedMode === "local") {
        return {
            mode: normalizedMode,
            label: "محلي سريع",
            shortLabel: "سريع",
            title: "إرسال محلي سريع ثم تأكيد من السيرفر",
            iconClass: "fa fa-bolt",
            stateClass: "is-local"
        };
    }
    return {
        mode: normalizedMode,
        label: "من السيرفر",
        shortLabel: "سيرفر",
        title: "إرسال حقيقي من السيرفر",
        iconClass: "fa fa-server",
        stateClass: "is-real"
    };
}
window.__appGetRoomMessageModeMeta = getRoomMessageModeMeta;
function updateRoomHeaderMessageMode(room) {
    var wrap = $("#roomHeaderMessageModeWrap");
    if (!wrap.length) {
        return;
    }
    var meta = getRoomMessageModeMeta(room && room.message_mode);
    wrap.removeClass("is-local is-real").addClass(meta.stateClass).attr("title", meta.title).attr("aria-label", meta.title);
    $("#roomHeaderMessageModeIcon").attr("class", meta.iconClass + " xqv-rh-chip-icon");
    $("#roomHeaderMessageModeText").text(meta.label);
}
function updateRoomHeader() {
    var header = $("#roomHeader");
    if (!header.length) {
        return;
    }
    var r = getroom(normalizeRoomId(myroom));
    if (r == null) {
        header.hide();
        return;
    }
    var ru = $.grep(rusers(r.id), function (e) {
        return e.s == null;
    });
    var roomCountLive = parseInt(roomCountsCache[r.id], 10);
    if (isNaN(roomCountLive)) {
        roomCountLive = ru.length;
    } else {
        // Keep header consistent with current local room members immediately.
        roomCountLive = Math.max(roomCountLive, ru.length);
    }
    var max = parseInt(r.max, 10);
    var countText = roomCountLive + " عضو";
    if (!isNaN(max) && max > 0) {
        countText = roomCountLive + "/" + max + " عضو";
    }
    var pic = (r.pic && ("" + r.pic).trim() !== "") ? removegifpic(r.pic) : "room.png";
    var about = "لا يوجد تعريف للغرفة";
    if (r.about && ("" + r.about).trim() !== "") {
        about = r.about;
    } else if (r.welcome && ("" + r.welcome).trim() !== "") {
        about = r.welcome;
    }
    $("#roomHeaderPic").attr("src", pic);
    $("#roomHeaderName").text(r.topic || "بدون اسم");
    $("#roomHeaderCount").text(countText);
    updateRoomHeaderMessageMode(r);
    updateMicProviderLabel();
    $("#roomHeaderAbout").text(about);
    $("#roomHeaderOwnerWrap").hide();
    header.css("display", "flex");
    var micToggle = $("#roomMicToggle");
    var broadcastEnabled = (r.broadcast === true || r.broadcast === 1 || r.broadcast === "1");
    var micCount = parseInt((typeof r.stage_count !== "undefined" ? r.stage_count : r.mic), 10);
    var micCountEnabled = isNaN(micCount) ? true : micCount > 0;
    var micsEnabled = broadcastEnabled && micCountEnabled;
    if (micToggle.length) {
        if (micsEnabled) {
            $("#room").removeClass("xqv-md-1");
            micToggle.show();
            ensureRoomMicsToggleReady();
            ensureRoomMicBarBootstrapped();
            requestCurrentRoomMicState(false);
        } else {
            $("#room").addClass("xqv-md-1");
            micToggle.hide();
            hideRoomMicBarImmediate();
        }
    }
}
var jitsiApi = null;
var jitsiAudioMuted = true;
var __jitsiConnectedRoomName = "";
var __micProviderName = "";
var livekitRoom = null;
var livekitLocalTrack = null;
var __livekitConnectedRoomName = "";
function getCurrentMicProviderLabel() {
    if (__micProviderName) {
        return __micProviderName;
    }
    if (document.querySelector('audio[data-livekit-audio="1"]')) {
        return "LiveKit";
    }
    if (livekitRoom || (window.LIVEKIT_ROOM_NAME && __livekitConnectedRoomName)) {
        return "LiveKit";
    }
    if (jitsiApi) {
        return "Jitsi";
    }
    try {
        var configuredProvider = (typeof getConfiguredMicProviderName === "function") ? getConfiguredMicProviderName() : "";
        var room = getroom(normalizeRoomId(myroom));
        var broadcastEnabled = !!(room && (room.broadcast === true || room.broadcast === 1 || room.broadcast === "1"));
        var micCount = room ? parseInt((typeof room.stage_count !== "undefined" ? room.stage_count : room.mic), 10) : 0;
        var micsEnabled = broadcastEnabled && !isNaN(micCount) && micCount > 0;
        if (micsEnabled && configuredProvider === "JITSI" && typeof shouldUseLegacyStageRtc === "function" && shouldUseLegacyStageRtc()) {
            return "RTC داخلي";
        }
    } catch (e) { }
    return "غير متصل";
}
function getConfiguredMicProviderLabel() {
    try {
        var room = getroom(normalizeRoomId(myroom));
        var broadcastEnabled = !!(room && (room.broadcast === true || room.broadcast === 1 || room.broadcast === "1"));
        var micCount = room ? parseInt((typeof room.stage_count !== "undefined" ? room.stage_count : room.mic), 10) : 0;
        var micsEnabled = broadcastEnabled && !isNaN(micCount) && micCount > 0;
        if (!micsEnabled) {
            return "غير مفعل";
        }
        var configuredProvider = (typeof getConfiguredMicProviderName === "function") ? getConfiguredMicProviderName() : "";
        if (configuredProvider === "JITSI") {
            return "Jitsi";
        }
        if (configuredProvider === "LIVEKIT") {
            return "LiveKit";
        }
    } catch (e) { }
    return "غير معروف";
}
function updateMicProviderLabel() {
    var el = $("#roomHeaderMicProvider");
    var wrap = $("#roomHeaderMicProviderWrap");
    if (!el.length) {
        return;
    }
    var configuredLabel = getConfiguredMicProviderLabel();
    var currentLabel = getCurrentMicProviderLabel();
    el.text("مزود الخدمة الصوتية: " + configuredLabel);
    if (configuredLabel === "غير مفعل") {
        el.attr("title", "المايكات غير مفعلة في هذه الغرفة");
        if (wrap.length) {
            wrap.attr("title", "المايكات غير مفعلة في هذه الغرفة");
        }
    } else {
        el.attr("title", "مزود الخدمة الصوتية: " + configuredLabel + " | حالة الاتصال: " + currentLabel);
        if (wrap.length) {
            wrap.attr("title", "مزود الخدمة الصوتية: " + configuredLabel + " | حالة الاتصال: " + currentLabel);
        }
    }
}
function cleanupLiveKitAudioElements() {
    try {
        var els = document.querySelectorAll('audio[data-livekit-audio="1"]');
        Array.prototype.forEach.call(els, function (el) {
            if (el && typeof el.pause === "function") {
                try {
                    el.pause();
                } catch (e) { }
            }
            if (el && typeof el.remove === "function") {
                el.remove();
            }
        });
    } catch (e) { }
}
var __roomAudioEnsurePromise = null;
var __roomAudioEnsureTarget = "";
var __roomAudioOpSeq = 0;
function getExpectedJitsiRoomName(roomId) {
    var normalizedRoomId = String(roomId || "").trim();
    if (!normalizedRoomId) {
        return "";
    }
    try {
        if (typeof resolveJitsiMeetingUrl === "function") {
            return new URL(resolveJitsiMeetingUrl(normalizedRoomId)).pathname.replace(/^\/+/, "");
        }
    } catch (e) { }
    return encodeURIComponent("room-" + normalizedRoomId);
}
function shouldAutoJoinManagedRoomAudio(roomObj, roomId) {
    var room = roomObj || getroom(normalizeRoomId(roomId || myroom));
    if (!roomSupportsStageMics(room)) {
        return false;
    }
    var provider = (typeof getConfiguredMicProviderName === "function") ? getConfiguredMicProviderName() : "LIVEKIT";
    return provider === "LIVEKIT";
}
function hasAnyManagedRoomAudioSession() {
    return !!(
        jitsiApi ||
        livekitRoom ||
        __jitsiConnectedRoomName ||
        __livekitConnectedRoomName ||
        __roomAudioEnsurePromise ||
        __roomAudioEnsureTarget
    );
}
function getManagedAudioTargetKey(roomId) {
    if (!shouldAutoJoinManagedRoomAudio(null, roomId)) {
        return "";
    }
    var provider = (typeof getConfiguredMicProviderName === "function") ? getConfiguredMicProviderName() : "LIVEKIT";
    var targetRoomName = provider === "JITSI"
        ? getExpectedJitsiRoomName(roomId)
        : ((typeof resolveLiveKitRoomName === "function") ? resolveLiveKitRoomName(roomId) : String(roomId || "").trim());
    if (!targetRoomName) {
        return "";
    }
    return provider + ":" + targetRoomName;
}
function isManagedAudioConnectedToRoom(roomId) {
    if (!shouldAutoJoinManagedRoomAudio(null, roomId)) {
        return false;
    }
    var provider = (typeof getConfiguredMicProviderName === "function") ? getConfiguredMicProviderName() : "LIVEKIT";
    if (provider === "JITSI") {
        var expectedJitsiRoomName = getExpectedJitsiRoomName(roomId);
        return !!(jitsiApi && __jitsiConnectedRoomName && expectedJitsiRoomName && __jitsiConnectedRoomName === expectedJitsiRoomName);
    }
    var expectedLiveKitRoomName = (typeof resolveLiveKitRoomName === "function") ? resolveLiveKitRoomName(roomId) : String(roomId || "").trim();
    return !!(livekitRoom && __livekitConnectedRoomName && expectedLiveKitRoomName && __livekitConnectedRoomName === expectedLiveKitRoomName);
}
function hasManagedAudioConnectionForAnotherRoom(roomId) {
    if (!shouldAutoJoinManagedRoomAudio(null, roomId)) {
        return false;
    }
    var provider = (typeof getConfiguredMicProviderName === "function") ? getConfiguredMicProviderName() : "LIVEKIT";
    if (provider === "JITSI") {
        var expectedJitsiRoomName = getExpectedJitsiRoomName(roomId);
        return !!(jitsiApi && __jitsiConnectedRoomName && expectedJitsiRoomName && __jitsiConnectedRoomName !== expectedJitsiRoomName);
    }
    var expectedLiveKitRoomName = (typeof resolveLiveKitRoomName === "function") ? resolveLiveKitRoomName(roomId) : String(roomId || "").trim();
    return !!((livekitRoom || __livekitConnectedRoomName) && __livekitConnectedRoomName && expectedLiveKitRoomName && __livekitConnectedRoomName !== expectedLiveKitRoomName);
}
function cleanupManagedRoomAudioState() {
    jitsiApi = null;
    jitsiAudioMuted = true;
    livekitRoom = null;
    livekitLocalTrack = null;
    __livekitConnectedRoomName = "";
    __jitsiConnectedRoomName = "";
    __micProviderName = "";
    flagsound = 0;
    cleanupLiveKitAudioElements();
    updateMicProviderLabel();
}
function cleanupCurrentRoomAudioState() {
    cleanupManagedRoomAudioState();
    inmic = false;
}
var __lastStageRoomContext = null;
function disconnectCurrentRoomAudioSync() {
    __roomAudioOpSeq++;
    __roomAudioEnsurePromise = null;
    __roomAudioEnsureTarget = "";
    try {
        if (typeof window.__appRealDisconnectStageAudioSession === "function") {
            window.__appRealDisconnectStageAudioSession({ reason: "sync-cleanup" });
        }
    } catch (e) { }
    try {
        if (window.call && typeof window.call.leave === "function") {
            window.call.leave();
        }
    } catch (e2) { }
    cleanupCurrentRoomAudioState();
}
window.disconnectCurrentRoomAudioSync = disconnectCurrentRoomAudioSync;
function disconnectManagedRoomAudioOnly() {
    var opSeq = ++__roomAudioOpSeq;
    __roomAudioEnsurePromise = null;
    __roomAudioEnsureTarget = "";
    return Promise.resolve()
        .then(function () {
            if (typeof leaveRoom === "function") {
                return leaveRoom();
            }
        })
        .catch(function () { })
        .finally(function () {
            if (opSeq === __roomAudioOpSeq) {
                cleanupManagedRoomAudioState();
            }
        });
}
function disconnectCurrentRoomAudio() {
    var opSeq = ++__roomAudioOpSeq;
    __roomAudioEnsurePromise = null;
    __roomAudioEnsureTarget = "";
    return Promise.resolve()
        .then(function () {
            if (typeof window.__appRealDisconnectStageAudioSession === "function") {
                window.__appRealDisconnectStageAudioSession({ reason: "room-audio-disconnect" });
            }
        })
        .then(function () {
            if (typeof leaveRoom === "function") {
                return leaveRoom();
            }
        })
        .catch(function () { })
        .finally(function () {
            if (opSeq === __roomAudioOpSeq) {
                cleanupCurrentRoomAudioState();
            }
        });
}
function leaveCurrentRoomWithAudioCleanup() {
    hideRoomMicBarImmediate();
    disconnectCurrentRoomAudio().finally(function () {
        send("rleave", {});
    });
}
window.leaveCurrentRoomWithAudioCleanup = leaveCurrentRoomWithAudioCleanup;
function ensureCurrentRoomAudioConnected(force) {
    var roomId = normalizeRoomId(myroom);
    var room = getroom(roomId);
    if (!roomSupportsStageMics(room)) {
        return Promise.resolve(false);
    }
    if (!shouldAutoJoinManagedRoomAudio(room, roomId)) {
        flagsound = 0;
        updateMicProviderLabel();
        return Promise.resolve(false);
    }
    if (!socket || !socket.connected) {
        updateMicProviderLabel();
        return Promise.resolve(false);
    }
    if (!force && isManagedAudioConnectedToRoom(roomId)) {
        flagsound = 1;
        updateMicProviderLabel();
        try {
            if (window.call && typeof call.setLocalAudio === "function" && typeof shouldEnableStageMicAfterJoin === "function") {
                call.setLocalAudio(shouldEnableStageMicAfterJoin());
            }
        } catch (e) { }
        return Promise.resolve(true);
    }

    var targetKey = getManagedAudioTargetKey(roomId);
    if (!targetKey) {
        updateMicProviderLabel();
        return Promise.resolve(false);
    }
    if (!force && __roomAudioEnsurePromise && __roomAudioEnsureTarget === targetKey) {
        return __roomAudioEnsurePromise;
    }

    var opSeq = ++__roomAudioOpSeq;
    flagsound = 1;
    __roomAudioEnsureTarget = targetKey;
    __roomAudioEnsurePromise = Promise.resolve()
        .then(function () {
            if (typeof main === "function") {
                return main(roomId || null);
            }
        })
        .then(function () {
            if (typeof joinRoom === "function") {
                return joinRoom();
            }
        })
        .then(function () {
            if (opSeq !== __roomAudioOpSeq) {
                try {
                    if (typeof leaveRoom === "function") {
                        return Promise.resolve(leaveRoom()).catch(function () { }).then(function () {
                            return false;
                        });
                    }
                } catch (leaveErr) { }
                return false;
            }
            flagsound = 1;
            updateMicProviderLabel();
            return true;
        })
        .catch(function (err) {
            if (opSeq === __roomAudioOpSeq) {
                cleanupCurrentRoomAudioState();
            }
            if (typeof appTrace === "function") {
                appTrace("room:audio:ensure:error", err && err.message ? err.message : String(err || ""), "error");
            }
            return false;
        })
        .finally(function () {
            if (__roomAudioEnsurePromise && __roomAudioEnsureTarget === targetKey && opSeq === __roomAudioOpSeq) {
                __roomAudioEnsureTarget = "";
            }
            if (__roomAudioEnsurePromise) {
                __roomAudioEnsurePromise = null;
            }
        });

    return __roomAudioEnsurePromise;
}
function syncMicConnectionWithCurrentRoom(force) {
    var roomId = normalizeRoomId(myroom);
    var r = getroom(roomId);
    if (!roomSupportsStageMics(r)) {
        hideRoomMicBarImmediate();
        disconnectCurrentRoomAudio();
        return;
    }
    if (!shouldAutoJoinManagedRoomAudio(r, roomId)) {
        if (hasAnyManagedRoomAudioSession()) {
            disconnectManagedRoomAudioOnly().finally(function () {
                if (normalizeRoomId(myroom) === roomId) {
                    requestCurrentRoomMicState(true);
                }
            });
        } else {
            flagsound = 0;
            updateMicProviderLabel();
            requestCurrentRoomMicState(!!force);
        }
        return;
    }

    if (hasManagedAudioConnectionForAnotherRoom(roomId)) {
        disconnectManagedRoomAudioOnly().finally(function () {
            if (normalizeRoomId(myroom) === roomId) {
                ensureCurrentRoomAudioConnected(true);
            }
        });
        return;
    }

    ensureCurrentRoomAudioConnected(!!force);
}
function getMicBarRoot() {
    return $("#room .qzbcx, #room .xqv-micbar, #room [data-micbar='live']").first();
}
function getMicTemplateHtml() {
    var tpl = $("#qzbcx[data-mic-template='main'], #qzbcx, #xqv-qzbcx, [data-mic-template='main']").first();
    return tpl.length ? tpl.html() : "";
}
function normalizeOwnerIdValue(value) {
    return String(value || "").trim().replace(/^#/, "");
}
function serializeDecorCacheValue(value) {
    if (value == null) {
        return "";
    }
    if (typeof value === "string") {
        return value;
    }
    try {
        return JSON.stringify(value);
    } catch (e) {
        return String(value);
    }
}
function resetRoomOwnerBadgeCaches() {
    roomOwnerMetaParseCache = Object.create(null);
    roomOwnerMetaResolvedCache = Object.create(null);
    roomOwnerBadgeRenderCache = Object.create(null);
}
function resetSiteBadgeRenderCache() {
    siteBadgeRenderCache = Object.create(null);
}
function rebuildRoomBadgeCatalogIndex() {
    roomBadgesByIdCache = Object.create(null);
    roomBadgesByNameCache = Object.create(null);
    var list = $.isArray(roomBadgesCatalog) ? roomBadgesCatalog : [];
    for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        var itemId = String(item.id || "").trim();
        var itemName = String(item.name || "").trim();
        if (itemId) {
            roomBadgesByIdCache[itemId] = item;
        }
        if (itemName) {
            roomBadgesByNameCache[itemName] = item;
        }
    }
    roomBadgeCatalogIndexSource = roomBadgesCatalog;
    resetRoomOwnerBadgeCaches();
}
function ensureRoomBadgeCatalogIndex() {
    if (roomBadgeCatalogIndexSource !== roomBadgesCatalog) {
        rebuildRoomBadgeCatalogIndex();
    }
}
function rebuildSiteBadgeCatalogIndex() {
    siteBadgesByIdCache = Object.create(null);
    var list = $.isArray(siteBadgesCatalog) ? siteBadgesCatalog : [];
    for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        var itemId = String(item.id || "").trim();
        if (!itemId) {
            continue;
        }
        siteBadgesByIdCache[itemId] = item;
    }
    siteBadgeCatalogIndexSource = siteBadgesCatalog;
    resetSiteBadgeRenderCache();
}
function ensureSiteBadgeCatalogIndex() {
    if (siteBadgeCatalogIndexSource !== siteBadgesCatalog) {
        rebuildSiteBadgeCatalogIndex();
    }
}
function getRoomBadgeByIdFromCatalog(badgeId) {
    var id = String(badgeId || "").trim();
    if (!id) {
        return null;
    }
    ensureRoomBadgeCatalogIndex();
    return roomBadgesByIdCache[id] || null;
}
function getRoomBadgeByNameFromCatalog(badgeName) {
    var name = String(badgeName || "").trim();
    if (!name) {
        return null;
    }
    ensureRoomBadgeCatalogIndex();
    return roomBadgesByNameCache[name] || null;
}
function parseRoomOwnerMetaForForm(value) {
    if (!value) {
        return null;
    }
    if (typeof value === "object") {
        return value;
    }
    if (typeof value === "string") {
        var cacheKey = String(value || "");
        if (Object.prototype.hasOwnProperty.call(roomOwnerMetaParseCache, cacheKey)) {
            return roomOwnerMetaParseCache[cacheKey];
        }
        try {
            roomOwnerMetaParseCache[cacheKey] = JSON.parse(value);
            return roomOwnerMetaParseCache[cacheKey];
        } catch (e) {
            roomOwnerMetaParseCache[cacheKey] = null;
            return null;
        }
    }
    return null;
}
function loadRoomBadgesCatalog(done) {
    $.get("/room_badges", function (raw) {
        var parsed = raw;
        if (typeof parsed === "string") {
            try {
                parsed = JSON.parse(parsed);
            } catch (e) {
                parsed = {};
            }
        }
        var list = [];
        if (parsed && parsed.data && $.isArray(parsed.data)) {
            list = parsed.data;
        }
        roomBadgesCatalog = list;
        rebuildRoomBadgeCatalogIndex();
        if (typeof done === "function") {
            done(list);
        }
    }).fail(function () {
        roomBadgesCatalog = [];
        rebuildRoomBadgeCatalogIndex();
        if (typeof done === "function") {
            done([]);
        }
    });
}
function loadSiteBadgesCatalog(done) {
    $.get("/site_badges", function (raw) {
        var parsed = raw;
        if (typeof parsed === "string") {
            try {
                parsed = JSON.parse(parsed);
            } catch (e) {
                parsed = {};
            }
        }
        var list = [];
        if (parsed && parsed.data && $.isArray(parsed.data)) {
            list = parsed.data;
        }
        siteBadgesCatalog = list;
        rebuildSiteBadgeCatalogIndex();
        if (typeof done === "function") {
            done(list);
        }
    }).fail(function () {
        siteBadgesCatalog = [];
        rebuildSiteBadgeCatalogIndex();
        if (typeof done === "function") {
            done([]);
        }
    });
}
window.parseRoomOwnerMetaForForm = parseRoomOwnerMetaForForm;
window.loadRoomBadgesCatalog = loadRoomBadgesCatalog;
window.loadSiteBadgesCatalog = loadSiteBadgesCatalog;
function getRoomOwnerBadgeForUser(userObj) {
    if (!userObj) {
        return null;
    }
    var room = getroom(myroom);
    if (!room) {
        return null;
    }
    ensureRoomBadgeCatalogIndex();
    var uidNorm = normalizeOwnerIdValue(userObj.idreg || "");
    var lidNorm = normalizeOwnerIdValue(userObj.lid || "");
    var roomId = String(room.id || myroom || "").trim();
    var ownerMetaRaw = serializeDecorCacheValue(room.room_owner_meta || {});
    var resolvedCacheKey = [roomId, ownerMetaRaw].join("\u001f");
    var resolvedOwnerMeta = roomOwnerMetaResolvedCache[resolvedCacheKey];
    if (!resolvedOwnerMeta) {
        var ownerMeta = parseRoomOwnerMetaForForm(room.room_owner_meta) || {};
        var assignments = $.isArray(ownerMeta.assignments) ? ownerMeta.assignments : [];
        var assignmentsByUser = Object.create(null);
        for (var i = 0; i < assignments.length; i++) {
            var row = assignments[i] || {};
            var rowNorm = normalizeOwnerIdValue(row.userId || row.ownerId || "");
            if (!rowNorm || assignmentsByUser[rowNorm]) {
                continue;
            }
            assignmentsByUser[rowNorm] = row;
        }
        resolvedOwnerMeta = {
            ownerMeta: ownerMeta,
            assignmentsByUser: assignmentsByUser
        };
        roomOwnerMetaResolvedCache[resolvedCacheKey] = resolvedOwnerMeta;
    }
    var matchedAssignment = resolvedOwnerMeta.assignmentsByUser[uidNorm] || resolvedOwnerMeta.assignmentsByUser[lidNorm] || null;
    var ownerMeta = resolvedOwnerMeta.ownerMeta || {};
    var roomOwnerBadgeCacheKey = [resolvedCacheKey, uidNorm, lidNorm].join("\u001f");
    if (Object.prototype.hasOwnProperty.call(roomOwnerBadgeRenderCache, roomOwnerBadgeCacheKey)) {
        return roomOwnerBadgeRenderCache[roomOwnerBadgeCacheKey];
    }
    var badgeId = "";
    var badge = null;
    if (matchedAssignment) {
        badgeId = String(matchedAssignment.badge_id || "").trim();
        badge = getRoomBadgeByIdFromCatalog(badgeId);
        if (!badge && matchedAssignment.badge && matchedAssignment.badge.name) {
            badge = getRoomBadgeByNameFromCatalog(matchedAssignment.badge.name);
        }
        badge = badge || matchedAssignment.badge || {};
    } else {
        var ownerRaw = ownerMeta.ownerId || room.owner || "";
        var ownerNorm = normalizeOwnerIdValue(ownerRaw);
        var isOwner = false;
        if (ownerNorm && uidNorm && ownerNorm === uidNorm) {
            isOwner = true;
        } else if (ownerNorm && lidNorm && ownerNorm === lidNorm) {
            isOwner = true;
        }
        if (!isOwner) {
            roomOwnerBadgeRenderCache[roomOwnerBadgeCacheKey] = null;
            return null;
        }
        badgeId = String(ownerMeta.badge_id || "").trim();
        badge = getRoomBadgeByIdFromCatalog(badgeId);
        if (!badge && ownerMeta.badge && ownerMeta.badge.name) {
            badge = getRoomBadgeByNameFromCatalog(ownerMeta.badge.name);
        }
        badge = badge || ownerMeta.badge || {};
    }
    var name = (badge.name || "").toString().trim();
    var bg = (badge.bg || "").toString().trim();
    var icon = (badge.icon || "").toString().trim();
    var bgType = (badge.bg_type || badge.bgType || "").toString().trim().toLowerCase();
    if (!name && !icon) {
        roomOwnerBadgeRenderCache[roomOwnerBadgeCacheKey] = null;
        return null;
    }
    roomOwnerBadgeRenderCache[roomOwnerBadgeCacheKey] = {
        name: name || "Badge",
        bg: bg || "#2f4f7f",
        icon: icon,
        bg_type: bgType === "animated" ? "animated" : "static"
    };
    return roomOwnerBadgeRenderCache[roomOwnerBadgeCacheKey];
}
function ensureRoomBadgeAnimationKeyframes() {
    if (document.getElementById("room-owner-badge-anim-style")) {
        return;
    }
    var style = document.createElement("style");
    style.id = "room-owner-badge-anim-style";
    style.type = "text/css";
    style.textContent =
        "@keyframes textclip{" +
        "0%{background-position:0% 50%;}" +
        "50%{background-position:100% 50%;}" +
        "100%{background-position:0% 50%;}" +
        "}";
    document.head.appendChild(style);
}
function applyRoomOwnerBadgeBackground(nameEl, rawBg, bgType) {
    if (!nameEl || !nameEl.length || !nameEl[0]) {
        return;
    }
    var bg = (rawBg || "").toString().trim();
    if (!bg) {
        bg = "#2f4f7f";
    }
    // Accept values like "background: linear-gradient(...)" from manual input.
    bg = bg.replace(/^background\s*:\s*/i, "").replace(/;+\s*$/, "").trim();
    if (!bg) {
        bg = "#2f4f7f";
    }
    var elStyle = nameEl[0].style;
    if (elStyle.getPropertyValue("background") !== bg) {
        elStyle.setProperty("background", bg);
    }
    if (elStyle.getPropertyValue("background-image") !== bg) {
        elStyle.setProperty("background-image", bg);
    }
    if (String(bgType || "").toLowerCase() === "animated") {
        ensureRoomBadgeAnimationKeyframes();
        if (elStyle.getPropertyValue("background-clip") !== "border-box") {
            elStyle.setProperty("background-clip", "border-box");
        }
        if (elStyle.getPropertyValue("background-size") !== "220% auto") {
            elStyle.setProperty("background-size", "220% auto");
        }
        if (elStyle.getPropertyValue("animation") !== "textclip 2s linear infinite") {
            elStyle.setProperty("animation", "textclip 2s linear infinite");
        }
    } else {
        if (elStyle.getPropertyValue("background-clip")) {
            elStyle.removeProperty("background-clip");
        }
        if (elStyle.getPropertyValue("background-size")) {
            elStyle.removeProperty("background-size");
        }
        if (elStyle.getPropertyValue("animation") !== "none") {
            elStyle.setProperty("animation", "none");
        }
    }
}
function buildInlineBadgeSignature(badge) {
    if (!badge) {
        return "";
    }
    return [
        String(badge.name || ""),
        String(badge.bg || ""),
        String(badge.icon || ""),
        String(badge.bg_type || "")
    ].join("\u001f");
}
function createInlineBadgeElement(baseClass, badge) {
    if (!badge) {
        return $();
    }
    var cacheKey = String(baseClass || "") + "|" + buildInlineBadgeSignature(badge);
    var templateNode = inlineBadgeElementTemplateCache[cacheKey];
    if (!templateNode) {
        var badgeNode = document.createElement("span");
        badgeNode.className = baseClass;
        if (badge.icon) {
            var iconWrapNode = document.createElement("span");
            iconWrapNode.className = baseClass + "-icon";
            var iconImgNode = document.createElement("img");
            iconImgNode.alt = "badge";
            iconImgNode.src = badge.icon;
            iconWrapNode.appendChild(iconImgNode);
            badgeNode.appendChild(iconWrapNode);
        }
        var nameNode = document.createElement("span");
        nameNode.className = baseClass + "-name";
        applyRoomOwnerBadgeBackground($(nameNode), badge.bg, badge.bg_type);
        nameNode.textContent = badge.name;
        badgeNode.appendChild(nameNode);
        inlineBadgeElementTemplateCache[cacheKey] = badgeNode;
        templateNode = badgeNode;
    }
    return $(templateNode.cloneNode(true));
}
function applyOwnerBadgeInline(msgEl, userObj) {
    if (!msgEl || !msgEl.length) {
        return;
    }
    applyGiftIconToTopicWrap(msgEl, userObj);
    var badge = getRoomOwnerBadgeForUser(userObj);
    var badgeSignature = buildInlineBadgeSignature(badge);
    if (msgEl.attr("data-owner-badge-signature") === badgeSignature) {
        return;
    }
    msgEl.attr("data-owner-badge-signature", badgeSignature);
    msgEl.find(".room-owner-badge-inline").remove();
    if (!badge) {
        return;
    }
    var badgeEl = createInlineBadgeElement("room-owner-badge-inline", badge);
    msgEl.find(".u-topic").after(badgeEl);
}
function getSiteBadgeByIdFromCatalog(badgeId) {
    var id = String(badgeId || "").trim();
    if (!id) {
        return null;
    }
    ensureSiteBadgeCatalogIndex();
    return siteBadgesByIdCache[id] || null;
}
function parseSiteBadgeValue(rawValue) {
    if (!rawValue) {
        return null;
    }
    if (typeof rawValue === "object") {
        return rawValue;
    }
    if (typeof rawValue === "string") {
        try {
            return JSON.parse(rawValue);
        } catch (e) {
            return null;
        }
    }
    return null;
}
function normalizeSiteBadgeForRender(rawBadge) {
    var b = rawBadge || {};
    var name = String(b.name || "").trim();
    var icon = String(b.icon || "").trim();
    if (!name && !icon) {
        return null;
    }
    return {
        name: name || "Badge",
        bg: String(b.bg || "").trim() || "#2f4f7f",
        icon: icon,
        bg_type: String(b.bg_type || b.bgType || "").trim().toLowerCase() === "animated" ? "animated" : "static"
    };
}
function getSiteBadgeForUser(userObj) {
    if (!userObj) {
        return null;
    }
    ensureSiteBadgeCatalogIndex();
    var badgeId = String(userObj.site_badge_id || userObj.siteBadgeId || "").trim();
    if (badgeId) {
        var badgeIdCacheKey = "id:" + badgeId;
        if (Object.prototype.hasOwnProperty.call(siteBadgeRenderCache, badgeIdCacheKey)) {
            return siteBadgeRenderCache[badgeIdCacheKey];
        }
        var fromCatalog = getSiteBadgeByIdFromCatalog(badgeId);
        if (fromCatalog) {
            siteBadgeRenderCache[badgeIdCacheKey] = normalizeSiteBadgeForRender(fromCatalog);
            return siteBadgeRenderCache[badgeIdCacheKey];
        }
    }
    var rawBadgeValue = userObj.site_badge || userObj.siteBadge || {};
    var rawBadgeKey = "raw:" + serializeDecorCacheValue(rawBadgeValue || {});
    if (Object.prototype.hasOwnProperty.call(siteBadgeRenderCache, rawBadgeKey)) {
        return siteBadgeRenderCache[rawBadgeKey];
    }
    var parsed = parseSiteBadgeValue(rawBadgeValue);
    siteBadgeRenderCache[rawBadgeKey] = normalizeSiteBadgeForRender(parsed);
    return siteBadgeRenderCache[rawBadgeKey];
}
function applySiteBadgeInline(msgEl, userObj) {
    if (!msgEl || !msgEl.length) {
        return;
    }
    applyGiftIconToTopicWrap(msgEl, userObj);
    var badge = getSiteBadgeForUser(userObj);
    var badgeSignature = buildInlineBadgeSignature(badge);
    if (msgEl.attr("data-site-badge-signature") === badgeSignature) {
        return;
    }
    msgEl.attr("data-site-badge-signature", badgeSignature);
    msgEl.find(".site-badge-inline").remove();
    if (!badge) {
        return;
    }
    var badgeEl = createInlineBadgeElement("site-badge-inline", badge);
    msgEl.find(".u-topic").after(badgeEl);
}
function applySiteBadgeToTopicWrap(wrapEl, userObj) {
    if (!wrapEl || !wrapEl.length) {
        return;
    }
    var bottomToolsEl = wrapEl.find(".u-bottom-tools").first();
    var isPresencePlainCard = wrapEl.hasClass("presence-plain-card");
    var badge = getSiteBadgeForUser(userObj);
    var gi = getGiftIco(userObj);
    var youtubeEl = wrapEl.find(".u-yt").first();
    var decorSignature = [
        gi || "",
        buildInlineBadgeSignature(badge),
        bottomToolsEl.length ? "1" : "0",
        youtubeEl.length ? "1" : "0"
    ].join("\u001f");
    if (wrapEl.attr("data-topic-decor-signature") === decorSignature) {
        return;
    }
    wrapEl.attr("data-topic-decor-signature", decorSignature);
    wrapEl.find(".site-badge-inline").remove();
    applyGiftIconToTopicWrap(wrapEl, userObj);
    if (!badge) {
        return;
    }
    var badgeEl = createInlineBadgeElement("site-badge-inline", badge);
    if (bottomToolsEl.length) {
        setImportantStyles(bottomToolsEl, isPresencePlainCard ? {
            display: "flex",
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
        } : {
            display: "flex",
            "align-items": "center",
            "justify-content": "flex-end",
            gap: "6px",
            width: "100%",
            clear: "both",
            float: "none",
            margin: "4px 0 0 0"
        });
        setImportantStyles(badgeEl, {
            display: "inline-flex",
            "align-items": "center",
            gap: "4px",
            "max-width": "100%",
            float: "none",
            margin: "0"
        });
        if (isPresencePlainCard) {
            var handleEl = wrapEl.find(".u-handle").first();
            if (handleEl.length) {
                if (handleEl.parent()[0] !== bottomToolsEl[0]) {
                    bottomToolsEl.append(handleEl);
                }
                setImportantStyles(handleEl, {
                    flex: "0 1 auto",
                    "min-width": "0"
                });
            }
            var sublineEl = wrapEl.find(".u-subline").first();
            if (sublineEl.length) {
                setImportantStyles(sublineEl, {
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
        if (youtubeEl.length) {
            youtubeEl.before(badgeEl);
        } else {
            bottomToolsEl.append(badgeEl);
        }
        return;
    }
    wrapEl.find(".u-topic").after(badgeEl);
}

function getPresenceCountedRoomId(user) {
    if (!user || user.s != null) {
        return null;
    }
    var stat = parseInt(user.stat, 10) || 0;
    if (user.offline === true || stat === 3) {
        return null;
    }
    return normalizeRoomId(user.roomid);
}

function getRoomCountLocalValue(roomId) {
    var safeRoomId = normalizeRoomId(roomId);
    if (!safeRoomId) {
        return 0;
    }
    var count = parseInt(roomCountsCache[safeRoomId], 10);
    if (isNaN(count) || count < 0) {
        return 0;
    }
    return count;
}

function applyRoomCountLocalValue(roomId) {
    var safeRoomId = normalizeRoomId(roomId);
    if (!safeRoomId) {
        return;
    }
    var room = getroom(safeRoomId);
    var ht = $("#rooms .r" + safeRoomId);
    if (!ht.length) {
        return;
    }
    var count = getRoomCountLocalValue(safeRoomId);
    var max = room ? room.max : "";
    ht.find(".uc").text(count + "/" + max).attr("v", count);
    ht.attr("v", count);
}

function setRoomCountLocalValue(roomId, count) {
    var safeRoomId = normalizeRoomId(roomId);
    if (!safeRoomId) {
        return 0;
    }
    var nextCount = parseInt(count, 10);
    if (isNaN(nextCount) || nextCount < 0) {
        nextCount = 0;
    }
    roomCountsCache[safeRoomId] = nextCount;
    roomCountsInitialized = true;
    applyRoomCountLocalValue(safeRoomId);
    return nextCount;
}

function buildLocalRoomCountsSnapshot(sourceUsers) {
    var rows = $.isArray(sourceUsers) ? sourceUsers : (users || []);
    var nextCounts = Object.create(null);
    $.each(rows, function (i, row) {
        var countedRoomId = getPresenceCountedRoomId(row);
        if (!countedRoomId) {
            return;
        }
        nextCounts[countedRoomId] = (parseInt(nextCounts[countedRoomId], 10) || 0) + 1;
    });
    return nextCounts;
}

function normalizeRoomCountsSyncPayload(payload) {
    var hasEnvelope = !!(payload && typeof payload === "object" && !$.isArray(payload) && Object.prototype.hasOwnProperty.call(payload, "counts"));
    var counts = hasEnvelope ? payload.counts : payload;
    var syncTs = hasEnvelope ? parseInt(payload.ts, 10) : 0;
    var syncVer = hasEnvelope ? parseInt(payload.ver, 10) : 0;
    if (isNaN(syncTs)) {
        syncTs = 0;
    }
    if (isNaN(syncVer)) {
        syncVer = 0;
    }
    return {
        counts: counts && typeof counts === "object" ? counts : Object.create(null),
        ts: syncTs,
        ver: syncVer,
        hasEnvelope: hasEnvelope
    };
}

function shouldApplyRoomCountsSyncPayload(payload) {
    var normalizedPayload = normalizeRoomCountsSyncPayload(payload);
    if (!normalizedPayload.hasEnvelope && (lastRoomCountsSyncVer > 0 || lastRoomCountsSyncTs > 0)) {
        return null;
    }
    if (normalizedPayload.ver < lastRoomCountsSyncVer) {
        return null;
    }
    if (normalizedPayload.ver === lastRoomCountsSyncVer && normalizedPayload.ts && normalizedPayload.ts < lastRoomCountsSyncTs) {
        return null;
    }
    lastRoomCountsSyncVer = normalizedPayload.ver;
    if (normalizedPayload.ts) {
        lastRoomCountsSyncTs = normalizedPayload.ts;
    }
    return normalizedPayload;
}

function applyRoomCountsSyncPayload(payload) {
    var normalizedPayload = shouldApplyRoomCountsSyncPayload(payload);
    if (!normalizedPayload) {
        return false;
    }
    var nextCounts = Object.assign(Object.create(null), normalizedPayload.counts || {});
    var localCounts = buildLocalRoomCountsSnapshot(users);
    $.each(localCounts, function (roomId, localCount) {
        var serverCount = parseInt(nextCounts[roomId], 10);
        if (isNaN(serverCount) || serverCount < 0) {
            serverCount = 0;
        }
        nextCounts[roomId] = Math.max(serverCount, parseInt(localCount, 10) || 0);
    });
    roomCountsCache = nextCounts;
    roomCountsInitialized = true;
    $.each(rooms || [], function (i, room) {
        if (!room || !room.id) {
            return;
        }
        if (!Object.prototype.hasOwnProperty.call(roomCountsCache, room.id)) {
            roomCountsCache[room.id] = 0;
        }
        applyRoomCountLocalValue(room.id);
    });
    return true;
}

function adjustRoomCountLocalValue(roomId, delta) {
    var safeRoomId = normalizeRoomId(roomId);
    if (!safeRoomId) {
        return 0;
    }
    var deltaInt = parseInt(delta, 10);
    if (isNaN(deltaInt) || deltaInt === 0) {
        return getRoomCountLocalValue(safeRoomId);
    }
    if (roomCountsInitialized !== true && !Object.prototype.hasOwnProperty.call(roomCountsCache, safeRoomId)) {
        return syncRoomCountLocal(safeRoomId);
    }
    return setRoomCountLocalValue(safeRoomId, getRoomCountLocalValue(safeRoomId) + deltaInt);
}

function rebuildRoomCountsLocalFromUsers(sourceUsers) {
    var nextCounts = buildLocalRoomCountsSnapshot(sourceUsers);
    roomCountsCache = nextCounts;
    roomCountsInitialized = true;
    $.each(rooms || [], function (i, room) {
        if (!room || !room.id) {
            return;
        }
        if (!Object.prototype.hasOwnProperty.call(roomCountsCache, room.id)) {
            roomCountsCache[room.id] = 0;
        }
        applyRoomCountLocalValue(room.id);
    });
}

function syncRoomCountsForPresenceTransition(previousUser, nextUser) {
    var previousRoomId = getPresenceCountedRoomId(previousUser);
    var nextRoomId = getPresenceCountedRoomId(nextUser);
    // Rebuild affected room counts from the authoritative local presence list
    // instead of applying +/- deltas, because a single room move can arrive
    // through more than one event path (for example ur + u^ + presence_sync).
    if (previousRoomId === nextRoomId) {
        if (nextRoomId) {
            syncRoomCountLocal(nextRoomId);
        }
        return;
    }
    if (previousRoomId) {
        syncRoomCountLocal(previousRoomId);
    }
    if (nextRoomId) {
        syncRoomCountLocal(nextRoomId);
    }
}

function syncRoomCountLocal(roomId) {
    var safeRoomId = normalizeRoomId(roomId);
    if (!safeRoomId) {
        return 0;
    }
    var count = 0;
    $.each(users || [], function (i, e) {
        if (getPresenceCountedRoomId(e) === safeRoomId) {
            count++;
        }
    });
    return setRoomCountLocalValue(safeRoomId, count);
}

function normalizeRoomId(roomId) {
    if (roomId === undefined || roomId === null) {
        return null;
    }
    var rid = String(roomId).trim();
    return rid === "" ? null : rid;
}

function toggleCurrentRoomMarker(roomId, shouldMark) {
    if (!roomId) {
        return;
    }
    $("#rooms").find(".r" + roomId).toggleClass("inroom", shouldMark === true);
}

function refreshInRoomMarkers() {
    var currentRoomId = normalizeRoomId(myroom);
    var nextMarkedUsers = {};
    if (refreshInRoomMarkers.__initialized !== true) {
        $("#users").find(".inroom").removeClass("inroom");
        $("#rooms").find(".inroom").removeClass("inroom");
        refreshInRoomMarkers.__initialized = true;
    }
    if (currentRoomId) {
        $.each(users || [], function (i, u) {
            if (!u || !u.id || u.s != null) {
                return;
            }
            if (normalizeRoomId(u.roomid) === currentRoomId) {
                nextMarkedUsers[String(u.id)] = true;
            }
        });
    }
    $.each(lastPresenceMarkedUsers, function (uid) {
        if (nextMarkedUsers[uid]) {
            return;
        }
        if (ux[uid] != null) {
            ux[uid].removeClass("inroom");
        }
    });
    $.each(nextMarkedUsers, function (uid) {
        if (lastPresenceMarkedUsers[uid]) {
            return;
        }
        if (ux[uid] != null) {
            ux[uid].addClass("inroom");
        }
    });
    if (lastPresenceMarkedRoomId && lastPresenceMarkedRoomId !== currentRoomId) {
        toggleCurrentRoomMarker(lastPresenceMarkedRoomId, false);
    }
    if (currentRoomId) {
        toggleCurrentRoomMarker(currentRoomId, true);
    }
    lastPresenceMarkedRoomId = currentRoomId;
    lastPresenceMarkedUsers = nextMarkedUsers;
}

function applyPresenceSync(payload) {
    if (!payload || typeof payload !== "object") {
        return;
    }
    var syncTs = parseInt(payload.ts, 10);
    if (isNaN(syncTs)) {
        syncTs = Date.now();
    }
    var syncVer = parseInt(payload.ver, 10);
    if (isNaN(syncVer)) {
        syncVer = 0;
    }
    if (syncVer < lastPresenceSyncVer) {
        return;
    }
    if (syncVer === lastPresenceSyncVer && syncTs < lastPresenceSyncTs) {
        return;
    }
    lastPresenceSyncVer = syncVer;
    lastPresenceSyncTs = syncTs;
    presenceConsoleTrace("presence_sync:received", {
        ver: syncVer,
        ts: syncTs,
        usersCount: Object.keys(payload.users || {}).length,
        myid: myid || null,
        myroom: myroom || null
    });

    var syncUsers = payload.users || {};
    var shouldRequestAuthoritativeRecovery = false;
    $.each(syncUsers, function (uid) {
        if (!uid) {
            return;
        }
        if (!ucach[String(uid)]) {
            shouldRequestAuthoritativeRecovery = true;
            return false;
        }
    });
    if (!shouldRequestAuthoritativeRecovery) {
        $.each(users || [], function (i, u) {
            if (!u || !u.id || u.s != null) {
                return;
            }
            var uid = String(u.id);
            if (!Object.prototype.hasOwnProperty.call(syncUsers, uid)) {
                shouldRequestAuthoritativeRecovery = true;
                return false;
            }
        });
    }
    if (shouldRequestAuthoritativeRecovery) {
        presenceConsoleTrace("presence_sync:recovery-needed", {
            ver: syncVer,
            ts: syncTs,
            myid: myid || null,
            myroom: myroom || null
        });
        forceGlobalPresenceRefresh();
        return;
    }
    var changed = false;
    var affectsMyRoom = false;
    var currentMyRoom = normalizeRoomId(myroom);

    $.each(users || [], function (i, u) {
        if (!u || !u.id || u.s != null) {
            return;
        }
        var uid = String(u.id);
        if (!Object.prototype.hasOwnProperty.call(syncUsers, uid)) {
            return;
        }
        var syncEntry = syncUsers[uid];
        var nextRoom = syncEntry;
        var nextStat = null;
        var nextOffline = null;
        if (syncEntry && typeof syncEntry === "object" && !$.isArray(syncEntry)) {
            nextRoom = syncEntry.roomid;
            nextStat = parseInt(syncEntry.stat, 10);
            if (isNaN(nextStat)) {
                nextStat = null;
            }
            nextOffline = syncEntry.offline === true;
        }
        nextRoom = normalizeRoomId(nextRoom);
        var prevRoom = normalizeRoomId(u.roomid);
        var prevStat = parseInt(u.stat, 10);
        if (isNaN(prevStat)) {
            prevStat = 0;
        }
        var prevOffline = u.offline === true;
        var roomChanged = prevRoom !== nextRoom;
        var stateChanged = nextStat !== null && prevStat !== nextStat;
        var offlineChanged = nextOffline !== null && prevOffline !== nextOffline;
        if (!roomChanged && !stateChanged && !offlineChanged) {
            return;
        }
        presenceConsoleTrace("presence_sync:apply", {
            id: uid,
            prevRoom: prevRoom,
            nextRoom: nextRoom,
            prevStat: prevStat,
            nextStat: nextStat,
            prevOffline: prevOffline,
            nextOffline: nextOffline
        });

        u.roomid = nextRoom;
        if (nextStat !== null) {
            u.stat = nextStat;
        }
        if (nextOffline !== null) {
            u.offline = nextOffline;
        }
        syncRoomCountsForPresenceTransition({
            roomid: prevRoom,
            s: u.s,
            stat: prevStat,
            offline: prevOffline
        }, {
            roomid: nextRoom,
            s: u.s,
            stat: nextStat !== null ? nextStat : prevStat,
            offline: nextOffline !== null ? nextOffline : prevOffline
        });
        if (uid === String(myid || "")) {
            myroom = nextRoom;
            currentMyRoom = normalizeRoomId(myroom);
            affectsMyRoom = true;
        } else if ((prevRoom && prevRoom === currentMyRoom) || (nextRoom && nextRoom === currentMyRoom)) {
            affectsMyRoom = true;
        }
        if (ux[u.id] != null) {
            if (currentMyRoom && nextRoom === currentMyRoom) {
                ux[u.id].addClass("inroom");
            } else {
                ux[u.id].removeClass("inroom");
            }
        }
        updateu(u.id, u);
        changed = true;
    });

    if (!changed) {
        return;
    }
    refreshOpenProfileRoomInfo();
    needUpdate = true;
    needSort = true;
    if (affectsMyRoom) {
        roomChanged(false);
    }
    schedulePresencePanelsRefresh(true);
    updateRoomHeader();
}
function getGiftIco(u) {
    if (!u) return "";
    var gi = (u.gift_ico || u.giftIco || "").toString().trim();
    if (gi && gi.indexOf("dro3/") !== -1) return gi;
    return "";
}
function applyGiftIconToTopicWrap(wrapEl, userObj) {
    if (!wrapEl || !wrapEl.length) {
        return;
    }
    var gi = getGiftIco(userObj);
    if (wrapEl.attr("data-gift-icon-path") === gi) {
        return;
    }
    wrapEl.attr("data-gift-icon-path", gi);
    wrapEl.find(".u-gico").remove();
    if (!gi) {
        return;
    }
    var templateNode = giftIconElementTemplateCache[gi];
    if (!templateNode) {
        templateNode = document.createElement("img");
        templateNode.className = "u-gico fl";
        templateNode.style.maxHeight = "18px";
        templateNode.style.margin = "0 2px 0 0";
        templateNode.style.objectFit = "contain";
        templateNode.alt = "";
        templateNode.src = gi;
        giftIconElementTemplateCache[gi] = templateNode;
    }
    var gEl = $(templateNode.cloneNode(true));
    var anchor = wrapEl.find(".u-ico").first();
    if (anchor.length) {
        anchor.before(gEl);
        return;
    }
    anchor = wrapEl.find(".u-topic").first();
    if (anchor.length) {
        anchor.before(gEl);
    }
}
function roomChanged(isme) {
    refreshInRoomMarkers();
    resetRoomNewMessagesIndicator();
    var currentRoomId = normalizeRoomId(myroom);
    if (currentRoomId) {
        try {
            sessionStorage.setItem("app:lastRoomId", currentRoomId);
        } catch (e) { }
    }
    var r = getroom(currentRoomId);
    var stageAlreadyPreparedForRoom = false;
    try {
        stageAlreadyPreparedForRoom = !!(currentRoomId && typeof window.__appStageGetRoomContext === "function" && String(window.__appStageGetRoomContext() || "") === String(currentRoomId || ""));
    } catch (stageRoomCtxErr) { }
    if (__lastStageRoomContext !== currentRoomId) {
        if (!stageAlreadyPreparedForRoom) {
            try {
                if (typeof disconnectCurrentRoomAudioSync === "function") {
                    disconnectCurrentRoomAudioSync();
                }
            } catch (stageDisconnectErr) { }
            try {
                if (typeof window.__appStagePrepareRoomSwitch === "function") {
                    window.__appStagePrepareRoomSwitch(currentRoomId, !!roomSupportsStageMics(r));
                }
            } catch (stagePrepareErr) { }
        }
        lastRoomMicStateRequestAt = 0;
        lastRoomMicStateRequestRoomId = "";
        __lastStageRoomContext = currentRoomId;
    }
    $(".bord").removeClass("bord");
    if (r != null) {
        $(".ninr,.rout").show();
        if ($("#room.active").length == 0 && isme == true) {
            $("[data-target='#room']").trigger("click");
        }
        if (isme == true) {
            $("[data-target='#room']").show();
        }
        $.each(rusers(r.id), function () {
            $("#users").find(".uid" + this.id).addClass("inroom");
        });
        $("#rooms").find(".r" + r.id).addClass("inroom bord");
        $("#tbox").css("background-color", "");
        var u = getuser(myid);
        if (u && (r.owner == u.lid || r.owner == u.idreg || power.roomowner == true)) {
            __injectSettingsReditButton(power);
        }
    } else {
        $(".roomtgl").hide();
        hideRoomMicBarImmediate();
        if (isme) {
            $("[data-target='#room']").hide();
        }
        if ($("#room.active").length != 0 && isme == true) {
            $("[data-target='#rooms']").trigger("click");
        }
        $(".ninr").hide();
        $(".rout").hide();
        __removeSettingsReditButton();
        $("#tbox").css("background-color", "#AAAAAF");
    }
    updateRoomHeader();
    syncMicConnectionWithCurrentRoom();
    requestCurrentRoomMicState(false);
    try {
        if (typeof window.__appMicProvidersOnRoomChanged === "function") {
            window.__appMicProvidersOnRoomChanged(true);
        }
    } catch (micProviderRoomSyncErr) { }
    try {
        if (typeof window.__appRealRefreshStageAudience === "function") {
            window.__appRealRefreshStageAudience();
        }
    } catch (stageAudienceRefreshErr) { }
}
function emopop(eid) {
    var emo = $(eid);
    var isWallEmojiPicker = emo.is(".emobc");
    try {
        emo.popover("destroy");
    } catch (e) { }
    emo.popover({
        container: "body",
        placement: "top",
        animation: !isWallEmojiPicker,
        html: true,
        viewport: {
            selector: "body",
            padding: 8
        },
        content: function () {
            var emosh = $("<div style='max-width:340px;'    class='break corner'></div>");
            $.each(emos, function (i, e) {
                emosh.append('<img style="margin:2px;" class="emoi hand corner" src="emo/' + e + '" title="' + (i + 1) + '" eid="' + eid + '" onmousedown="pickedemo(this );return false;">');
            });
            return emosh[0].outerHTML;
        },
        title: "",
    });
    if (isWallEmojiPicker) {
        emo.off("inserted.bs.popover.emobcfix shown.bs.popover.emobcfix").on("inserted.bs.popover.emobcfix", function () {
            try {
                var pop = $(".popover").last();
                if (!pop.length) {
                    return;
                }
                var currentLeft = parseInt(pop.css("left"), 10) || 0;
                pop.css("left", Math.max(8, currentLeft + 110) + "px");
            } catch (e) { }
        });
    }
}
function giftpop(eid, targetBox) {
    ensureAppSocialLoaded().then(function () {
        if (giftpop !== window.__giftpopDeferredLoader) {
            giftpop(eid, targetBox);
        }
    }).catch(function () { });
}
function pmgiftpop(eid, targetId) {
    ensureAppSocialLoaded().then(function () {
        if (pmgiftpop !== window.__pmgiftpopDeferredLoader) {
            pmgiftpop(eid, targetId);
        }
    }).catch(function () { });
}
function initGiftPopovers() {
    ensureAppSocialLoaded().then(function () {
        if (initGiftPopovers !== window.__initGiftPopoversDeferredLoader) {
            initGiftPopovers();
        }
    }).catch(function () { });
}
function showDeferredGiftPopover(selector, targetBox) {
    ensureAppSocialLoaded().then(function () {
        if (giftpop !== window.__giftpopDeferredLoader) {
            giftpop(selector, targetBox);
            setTimeout(function () {
                try {
                    $(selector).filter(":visible").first().popover("show");
                } catch (e) { }
            }, 0);
        }
    }).catch(function () { });
}
$(document).off("click.deferredGiftPopover").on("click.deferredGiftPopover", ".giftbox, .giftbc", function (event) {
    if (window.__appSocialReady) {
        return;
    }
    event.preventDefault();
    event.stopPropagation();
    var isWallGift = $(this).hasClass("giftbc");
    showDeferredGiftPopover(isWallGift ? ".giftbc" : ".giftbox", isWallGift ? ".tboxbc" : "#tbox");
});
window.__giftpopDeferredLoader = giftpop;
window.__pmgiftpopDeferredLoader = pmgiftpop;
window.__initGiftPopoversDeferredLoader = initGiftPopovers;
function prs() {
    var vl = isnl(getv("gh")) ? (isnl(window.name) ? "" : window.name) : getv("gh");
    gh = isnl(gh) ? vl : gh;
    setv("gh", gh);
    window.name = gh;
}
function isnl(s) {
    return s == null || s == "" || s.length < 3 || s.length > 8 || s == "undefined" || s.indexOf("X") != 0;
}
window.addEventListener("pagehide", function () {
    prs();
}, { passive: true });
var confirmOnPageExit = function (e) {
    e = e || window.event;
    prs();
    var message = "هل تريد مغادره الدردشه؟";
    if (e) {
        e.returnValue = message;
    }
    return message;
};
var ia = {};
var roomMicCount = 5;
var roomLockedSlots = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
var micMutedUsers = {};
function ft(e) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFt === "function") {
            window.__appRealFt(e);
        }
    }).catch(function () { });
}
function isSlotAvailableForJoin(slotId) {
    if (typeof window.__appRealIsSlotAvailableForJoin === "function") {
        return window.__appRealIsSlotAvailableForJoin(slotId);
    }
    ensureAppStageRtcLoaded().catch(function () { });
    return false;
}
function getFirstAvailableSlot(preferredSlot) {
    if (typeof window.__appRealGetFirstAvailableSlot === "function") {
        return window.__appRealGetFirstAvailableSlot(preferredSlot);
    }
    ensureAppStageRtcLoaded().catch(function () { });
    return "";
}
function canManageStageMicSlots() {
    if (typeof window.__appRealCanManageStageMicSlots === "function") {
        return window.__appRealCanManageStageMicSlots();
    }
    ensureAppStageRtcLoaded().catch(function () { });
    return false;
}
function applyMicAvailabilityUI() {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealApplyMicAvailabilityUI === "function") {
            window.__appRealApplyMicAvailabilityUI();
        }
    }).catch(function () { });
}
function setStageLocalAudioEnabled(enabled) {
    if (typeof window.__appRealSetStageLocalAudioEnabled === "function") {
        return window.__appRealSetStageLocalAudioEnabled(enabled);
    }
    ensureAppStageRtcLoaded().catch(function () { });
    return false;
}
function fmute(e) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFmute === "function") {
            window.__appRealFmute.call(this, e);
        }
    }.bind(this)).catch(function () { });
}
function fmutes(e) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFmutes === "function") {
            window.__appRealFmutes.call(this, e);
        }
    }.bind(this)).catch(function () { });
}
function mutedall() {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealMutedAll === "function") {
            window.__appRealMutedAll();
        }
    }).catch(function () { });
}
function fp() {
    var room = getroom(normalizeRoomId(myroom));
    if (!roomSupportsStageMics(room)) {
        hideRoomMicBarImmediate();
        return;
    }
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFp === "function") {
            window.__appRealFp();
        }
    }).catch(function (err) {
        try {
            if (typeof appTrace === "function") {
                appTrace("stage:fp:error", String((err && err.message) || err || ""), "error");
            }
        } catch (e) { }
    });
}
function fq(e, t, o) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFq === "function") {
            window.__appRealFq(e, t, o);
        }
    }).catch(function () { });
}
function clearSpeakingGlow() {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealClearSpeakingGlow === "function") {
            window.__appRealClearSpeakingGlow();
        }
    }).catch(function () { });
}
function setSpeakingGlow(userId) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealSetSpeakingGlow === "function") {
            window.__appRealSetSpeakingGlow(userId);
        }
    }).catch(function () { });
}
function fx(e) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFx === "function") {
            window.__appRealFx(e);
        }
    }).catch(function (err) {
        try {
            if (typeof appTrace === "function") {
                appTrace("stage:fx:error", String((err && err.message) || err || ""), "error");
            }
        } catch (e2) { }
    });
}
function fo(t) {
    ensureAppStageRtcLoaded().then(function () {
        if (typeof window.__appRealFo === "function") {
            window.__appRealFo(t);
        }
    }).catch(function () { });
}
var ic = {
    peeres: {
        1: {},
        2: {},
        3: {},
        4: {},
        5: {}
    },
    get: function (e, t) {
        if (!t || !e) return !1;
        var o = this.peeres[t];
        return o[e];
    },
    set: function (e, t) {
        if (!t.it) return !1;
        var o = this.peeres[t.it];
        o[e] = t;
    },
    delete: function (e, t) {
        if (!t) return !1;
        var o = this.peeres[t];
        delete o[e];
    }
};
function getStageAudioConstraints() {
    if (typeof window.__appRealGetStageAudioConstraints === "function") {
        return window.__appRealGetStageAudioConstraints();
    }
    ensureAppStageRtcLoaded().catch(function () { });
    return { audio: true };
}
var iceDisconnectTimers = {};
function fa(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFa === "function") { window.__appRealFa(e); } }).catch(function () { }); }
function fb(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFb === "function") { window.__appRealFb(e); } }).catch(function () { }); }
function fc(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFc === "function") { window.__appRealFc(e); } }).catch(function () { }); }
function fd(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFd === "function") { window.__appRealFd(e); } }).catch(function () { }); }
async function fe(e) { if (typeof window.__appRealFe === "function") { return window.__appRealFe(e); } await ensureAppStageRtcLoaded(); if (typeof window.__appRealFe === "function") { return window.__appRealFe(e); } }
function ff(t) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFf === "function") { window.__appRealFf(t); } }).catch(function () { }); }
function fm(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFm === "function") { window.__appRealFm(e); } }).catch(function () { }); }
function fj(t, o) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFj === "function") { window.__appRealFj(t, o); } }).catch(function () { }); }
var id = {}, ie = null;
function hangUpCall(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealHangUpCall === "function") { window.__appRealHangUpCall(e); } }).catch(function () { }); }
async function fn(e, t) { if (typeof window.__appRealFn === "function") { return window.__appRealFn(e, t); } await ensureAppStageRtcLoaded(); if (typeof window.__appRealFn === "function") { return window.__appRealFn(e, t); } }
var __pendingOnDataCalls = [];
function addElements(a) {
    ensureAppMessageEventsLoaded().then(function () {
        if (typeof window.addElements === "function" && window.addElements !== addElements) {
            window.addElements(a);
        }
    }).catch(function () { });
}
function addElements2(a, b) {
    ensureAppMessageEventsLoaded().then(function () {
        if (typeof window.addElements2 === "function" && window.addElements2 !== addElements2) {
            window.addElements2(a, b);
        }
    }).catch(function () { });
}
function flushPendingOnDataCalls() {
    if (typeof window.__appRealOnData !== "function" || !__pendingOnDataCalls.length) {
        return;
    }
    var pending = __pendingOnDataCalls.slice();
    __pendingOnDataCalls = [];
    $.each(pending, function (_, entry) {
        window.__appRealOnData(entry.cmd, entry.data);
    });
}
function ondata(cmd, data) {
    if (typeof window.__appRealOnData === "function") {
        return window.__appRealOnData(cmd, data);
    }
    __pendingOnDataCalls.push({ cmd: cmd, data: data });
    ensureAppMessageEventsLoaded().then(function () {
        flushPendingOnDataCalls();
    }).catch(function () { });
}
function setprofile() {
    ensureAppUsersLoaded().then(function () {
        if (typeof window.__appRealSetProfile === "function") {
            window.__appRealSetProfile();
        }
    }).catch(function () { });
}
function loadprofile() {
    if (typeof window.__appRealLoadProfile === "function") {
        return window.__appRealLoadProfile();
    }
    ensureAppUsersLoaded().catch(function () { });
    return null;
}
function getUsersRoot() {
    if (usersRootCache && usersRootCache.length) {
        return usersRootCache;
    }
    usersRootCache = $("#users");
    return usersRootCache;
}
function getPresenceUserCardTemplateNode() {
    var templateHtml = String(uhtml || "");
    if (!templateHtml || templateHtml === "*") {
        return null;
    }
    if (presenceUserCardTemplateNode && presenceUserCardTemplateSource === templateHtml) {
        return presenceUserCardTemplateNode;
    }
    var shell = document.createElement("div");
    shell.innerHTML = templateHtml.trim();
    presenceUserCardTemplateSource = templateHtml;
    presenceUserCardTemplateNode = shell.firstElementChild || null;
    return presenceUserCardTemplateNode;
}
function createPresenceUserCardElement() {
    var templateNode = getPresenceUserCardTemplateNode();
    if (templateNode) {
        return applyVirtualListCardHint($(templateNode.cloneNode(true)), "presence-user");
    }
    return applyVirtualListCardHint($(uhtml), "presence-user");
}
function buildPresenceCardParts(card) {
    if (!card || !card.length) {
        return {
            card: card || $()
        };
    }
    var topicEl = card.find(".u-topic");
    return {
        card: card,
        theme: card.find(".u-them"),
        cover: card.find(".u-cover"),
        pic: card.find(".u-pic"),
        status: card.find(".ustat"),
        body: card.find(".nek"),
        topic: topicEl,
        topicWrap: topicEl.parent(),
        msg: card.find(".u-msg"),
        icon: card.find(".u-ico"),
        meta: card.find(".u-card-meta"),
        flag: card.find(".co"),
        handle: card.find(".u-handle"),
        youtube: card.find(".u-yt"),
        bottomTools: card.find(".u-bottom-tools"),
        muted: card.find(".muted"),
        muteds: card.find(".muteds"),
        hash: card.find(".uhash")
    };
}
function getPresenceCardParts(cardOrId) {
    var safeId = "";
    var card = null;
    if (cardOrId && cardOrId.jquery) {
        card = cardOrId;
        safeId = String(card.attr("data-presence-card-id") || "");
    } else {
        safeId = String(cardOrId || "");
    }
    if (safeId) {
        var cached = presenceUserCardPartsCache[safeId];
        if (cached && cached.card && cached.card.length && document.body.contains(cached.card[0])) {
            return cached;
        }
        delete presenceUserCardPartsCache[safeId];
        if (!card && ux[safeId] && ux[safeId].length) {
            card = ux[safeId];
        }
    }
    if (!card || !card.length) {
        return buildPresenceCardParts(card || $());
    }
    var parts = buildPresenceCardParts(card);
    if (safeId) {
        card.attr("data-presence-card-id", safeId);
        presenceUserCardPartsCache[safeId] = parts;
    }
    return parts;
}
function isUsersPanelVisiblyActive() {
    var usersPanel = getUsersRoot();
    if (!usersPanel || !usersPanel.length) {
        return false;
    }
    return usersPanel.hasClass("active") && usersPanel.is(":visible");
}
function markPresenceUsersRenderPending() {
    presenceUsersRenderPending = true;
    needUpdate = true;
    needSort = true;
}
function getPresenceUsersRenderLimit() {
    return Math.max(1, Math.min(PRESENCE_USERS_RENDER_MAX_LIMIT, parseInt(presenceUsersCurrentRenderLimit, 10) || PRESENCE_USERS_RENDER_INITIAL_LIMIT));
}
function resetPresenceUsersRenderWindow() {
    presenceUsersCurrentRenderLimit = PRESENCE_USERS_RENDER_INITIAL_LIMIT;
}
function loadMorePresenceUsers() {
    if (presenceUsersCurrentRenderLimit >= presenceUsersMatchedCount) {
        return false;
    }
    presenceUsersCurrentRenderLimit = Math.min(
        PRESENCE_USERS_RENDER_MAX_LIMIT,
        presenceUsersCurrentRenderLimit + PRESENCE_USERS_RENDER_LOAD_STEP
    );
    markPresenceUsersRenderPending();
    renderPendingPresenceUsersForVisiblePanel();
    return true;
}
window.__appLoadMorePresenceUsers = loadMorePresenceUsers;
function bindPresenceUsersInfiniteScroll() {
    if (presenceUsersScrollBound) {
        return;
    }
    presenceUsersScrollBound = true;
    $(document).off("scroll.presenceUsersLoadMore", "#users").on("scroll.presenceUsersLoadMore", "#users", function () {
        if (!isUsersPanelVisiblyActive()) {
            return;
        }
        var el = this;
        var distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
        if (distanceToBottom <= 260) {
            loadMorePresenceUsers();
        }
    });
}
function doesPresenceUserMatchSearch(userObj) {
    if (!lastus) {
        return true;
    }
    var normalizedQuery = normalizeUserSearchText(lastus);
    var normalizedTopic = normalizeUserSearchText(userObj && userObj.topic || "");
    var userIdreg = String(userObj && userObj.idreg || "");
    return normalizedTopic.indexOf(normalizedQuery) !== -1 || userIdreg.indexOf(lastus) == 0 || userIdreg.indexOf(lastus) == 1;
}
function buildVisiblePresenceUserRows(sourceRows) {
    var safeRows = $.isArray(sourceRows) ? sourceRows : [];
    var limit = getPresenceUsersRenderLimit();
    var out = [];
    var matched = 0;
    for (var i = 0; i < safeRows.length; i++) {
        var row = safeRows[i];
        if (!row || !row.id || !doesPresenceUserMatchSearch(row)) {
            continue;
        }
        matched += 1;
        if (out.length < limit) {
            out.push(row);
        }
    }
    presenceUsersMatchedCount = matched;
    return out;
}
function removePresenceUserCardDomOnly(userId) {
    var safeId = String(userId || "");
    if (!safeId) {
        return;
    }
    delete queuedUserUiUpdates[safeId];
    delete queuedUserUiUpdateFlags[safeId];
    delete presenceUserCardSignatureCache[safeId];
    delete presenceUserCardPartsCache[safeId];
    delete deferredPresenceUserCardUpdates[safeId];
    if (ux[safeId] && ux[safeId].length) {
        ux[safeId].remove();
    }
    delete ux[safeId];
}
function prunePresenceUserCards(allowedIds) {
    var usersRoot = getUsersRoot();
    if (!usersRoot || !usersRoot.length || !allowedIds) {
        return;
    }
    usersRoot.children(".uzr").each(function () {
        var safeId = String(this.getAttribute("data-presence-card-id") || "");
        if (safeId && !allowedIds[safeId]) {
            removePresenceUserCardDomOnly(safeId);
        }
    });
}
function syncPresenceUsersLoadMoreButton() {
    var usersRoot = getUsersRoot();
    if (!usersRoot || !usersRoot.length) {
        return;
    }
    usersRoot.children(".presence-users-load-more").remove();
    if (presenceUsersCurrentRenderLimit >= presenceUsersMatchedCount) {
        return;
    }
    var shownCount = Math.min(presenceUsersCurrentRenderLimit, presenceUsersMatchedCount);
    var button = $(
        "<button type='button' class='presence-users-load-more'>" +
        "تحميل المزيد (" + shownCount + " / " + presenceUsersMatchedCount + ")" +
        "</button>"
    );
    button.css({
        display: "block",
        width: "calc(100% - 16px)",
        margin: "10px 8px 14px",
        padding: "10px 12px",
        border: "1px solid #2f6ea3",
        "border-radius": "8px",
        background: "#337ab7",
        color: "#fff",
        "font-weight": "bold",
        "text-align": "center",
        cursor: "pointer"
    });
    button.off("click.presenceUsersLoadMore").on("click.presenceUsersLoadMore", function () {
        loadMorePresenceUsers();
    });
    usersRoot.append(button);
}
function renderPendingPresenceUsersForVisiblePanel() {
    if (!presenceUsersRenderPending || !isUsersPanelVisiblyActive()) {
        return false;
    }
    bindPresenceUsersInfiniteScroll();
    presenceUsersRenderPending = false;
    var rows = buildVisiblePresenceUserRows($.isArray(users) ? users.slice() : []);
    var allowedIds = Object.create(null);
    for (var allowedIndex = 0; allowedIndex < rows.length; allowedIndex++) {
        if (rows[allowedIndex] && rows[allowedIndex].id) {
            allowedIds[String(rows[allowedIndex].id)] = true;
        }
    }
    prunePresenceUserCards(allowedIds);
    var renderToken = Date.now();
    window.__presenceUsersRenderToken = renderToken;
    function renderBatch(startIndex) {
        if (window.__presenceUsersRenderToken !== renderToken) {
            return;
        }
        if (!isUsersPanelVisiblyActive()) {
            presenceUsersRenderPending = true;
            return;
        }
        var endIndex = Math.min(startIndex + 25, rows.length);
        for (var i = startIndex; i < endIndex; i++) {
            var row = rows[i];
            if (!row || !row.id) {
                continue;
            }
            if (!ux[row.id] || !ux[row.id].length || !document.body.contains(ux[row.id][0])) {
                AddUser(row.id, row);
            }
            updateu(row.id, row);
        }
        if (endIndex < rows.length) {
            setTimeout(function () {
                renderBatch(endIndex);
            }, 16);
            return;
        }
        refreshInRoomMarkers();
        sortUsersListIfNeeded(true);
        flushDeferredPresenceUserCardUpdates();
        syncPresenceUsersLoadMoreButton();
    }
    renderBatch(0);
    return true;
}
function flushDeferredPresenceUserCardUpdates() {
    if (!isUsersPanelVisiblyActive()) {
        return;
    }
    var pendingIds = Object.keys(deferredPresenceUserCardUpdates);
    if (!pendingIds.length) {
        return;
    }
    for (var i = 0; i < pendingIds.length; i++) {
        var safeId = pendingIds[i];
        var pendingUser = deferredPresenceUserCardUpdates[safeId];
        delete deferredPresenceUserCardUpdates[safeId];
        renderUserUiNow(safeId, pendingUser || getuser(safeId));
    }
}
function AddUser(id, user) {
    var safeId = String(id || "");
    var u = createPresenceUserCardElement();
    if ($(".uid" + id).length) {
        return;
    }
    var ico = getico(user);
    var them = getthem(user);
    if (ico != "") {
        u.find(".u-ico").attr("src", ico);
    }
    if (them != "") {
        setCachedBackgroundImage(u.find(".u-them"), "profileTheme", them);
        u.find(".u-them").css("width", '100%');
        u.find(".u-them").css("height", '100px');
        u.find(".u-them").css("background-size", 'cover');
        u.find(".u-them").css("background-position", 'center center');

    }
    u.addClass("uid" + id);
    u.addClass("hid");
    u.attr("data-presence-card-id", safeId);
    u.attr("onclick", `upro('${user.id}');`);
    getUsersRoot().append(u);
    ux[id] = u;
    if (safeId) {
        presenceUserCardPartsCache[safeId] = buildPresenceCardParts(u);
    }
    applyPresenceCardMeta(u, user);
    if (lastus) {
        applyUserSearchVisibilityForUser(user);
    }
}
function extractYoutubeInfo(value) {
    var raw = (value == null ? "" : String(value)).trim();
    if (!raw) {
        return null;
    }
    if (typeof gettext === "function") {
        raw = gettext($("<div>" + raw + "</div>")).trim();
    }
    raw = raw.replace(/<[^>]*>/g, "").trim();
    if (!raw) {
        return null;
    }
    var text = raw.replace(/["'<>]+/g, " ").trim();
    var urlMatch = text.match(/((?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\/[^\s]+)/i);
    var matchedText = urlMatch ? urlMatch[1] : text;
    var safeRaw = matchedText.replace(/[)\],.!?]+$/g, "").trim();
    if (!safeRaw) {
        return null;
    }
    var normalizedUrl = safeRaw;
    if (!/^https?:\/\//i.test(normalizedUrl) && /^(www\.)?(youtube\.com|m\.youtube\.com|youtu\.be)\//i.test(normalizedUrl)) {
        normalizedUrl = "https://" + normalizedUrl.replace(/^\/+/, "");
    }
    if (!/^https?:\/\//i.test(normalizedUrl) && /^[A-Za-z0-9_-]{11}$/.test(normalizedUrl)) {
        normalizedUrl = "https://youtu.be/" + normalizedUrl;
    }
    if (!/^https?:\/\//i.test(normalizedUrl) && /^@[\w.-]+$/.test(normalizedUrl)) {
        normalizedUrl = "https://www.youtube.com/" + normalizedUrl;
    }
    if (!/^https?:\/\//i.test(normalizedUrl) && /^[A-Za-z0-9_-]{11}(?:\?.*)?$/i.test(normalizedUrl)) {
        normalizedUrl = "https://youtu.be/" + normalizedUrl;
    }

    var videoId = "";
    var isShort = false;
    try {
        if (/^https?:\/\//i.test(normalizedUrl)) {
            var parsedUrl = new URL(normalizedUrl);
            var host = parsedUrl.hostname.toLowerCase().replace(/^www\./, "");
            var pathParts = parsedUrl.pathname.split("/").filter(Boolean);
            if (host === "youtu.be") {
                videoId = pathParts[0] || "";
            } else if (host === "youtube.com" || host === "m.youtube.com") {
                if (pathParts[0] === "watch") {
                    videoId = parsedUrl.searchParams.get("v") || "";
                } else if (pathParts[0] === "shorts" || pathParts[0] === "embed" || pathParts[0] === "v" || pathParts[0] === "live") {
                    isShort = pathParts[0] === "shorts";
                    videoId = pathParts[1] || "";
                }
            }
        } else if (/^[A-Za-z0-9_-]{11}$/.test(normalizedUrl)) {
            videoId = normalizedUrl;
        }
    } catch (e) { }

    if (!videoId) {
        var rawIdMatch = safeRaw.match(/^([A-Za-z0-9_-]{11})(?:\?.*)?$/);
        if (rawIdMatch) {
            videoId = rawIdMatch[1];
        }
    }

    if (!videoId) {
        var fallbackIdMatch = text.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|v\/|watch\?(?:[^\s]*?&)?v=|live\/))([A-Za-z0-9_-]{11})/i);
        if (fallbackIdMatch) {
            videoId = fallbackIdMatch[1];
        }
    }

    videoId = (videoId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 11);
    return {
        raw: text,
        url: normalizedUrl,
        id: videoId,
        matchedText: safeRaw,
        isShort: isShort || /youtube\.com\/shorts\//i.test(text) || /youtube\.com\/shorts\//i.test(normalizedUrl)
    };
}
function normalizePresencePlainText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
}
function normalizePresencePlainHandle(value) {
    var safe = normalizePresencePlainText(value).replace(/\s+/g, "");
    return safe ? "@" + safe : "";
}
function normalizePresenceFlag(value) {
    if (value == null) {
        return false;
    }
    if (typeof value === "boolean") {
        return value;
    }
    if (typeof value === "number") {
        return value === 1;
    }
    if (typeof value === "object") {
        if (Object.prototype.hasOwnProperty.call(value, "documentation")) {
            return normalizePresenceFlag(value.documentation);
        }
        if (Object.prototype.hasOwnProperty.call(value, "verified")) {
            return normalizePresenceFlag(value.verified);
        }
        if (Object.prototype.hasOwnProperty.call(value, "value")) {
            return normalizePresenceFlag(value.value);
        }
        return false;
    }
    var safe = String(value || "").trim().toLowerCase();
    return safe === "1" || safe === "true" || safe === "yes" || safe === "on" || safe === "verified";
}
function isPresenceUserVerified(user) {
    if (!user) {
        return false;
    }
    return normalizePresenceFlag(user.documentationc) ||
        normalizePresenceFlag(user.documents) ||
        normalizePresenceFlag(user.documentation) ||
        normalizePresenceFlag(user.verified) ||
        normalizePresenceFlag(user.is_verified) ||
        normalizePresenceFlag(user.isVerified) ||
        normalizePresenceFlag(user.verify);
}
function applyVerifiedBadgeToAvatarWrap(wrapEl, userObj, options) {
    if (!wrapEl || !wrapEl.length) {
        return $();
    }
    var opts = options || {};
    var picEl = opts.pic && opts.pic.jquery
        ? opts.pic.first()
        : wrapEl.find(opts.picSelector || ".u-pic").first();
    if (!picEl.length) {
        return $();
    }
    var shellClass = String(opts.shellClass || "u-avatar-verified-shell").trim() || "u-avatar-verified-shell";
    var badgeClass = String(opts.badgeClass || "u-inline-verified-badge").trim() || "u-inline-verified-badge";
    var shellEl = picEl.parent("." + shellClass).first();
    var size = Math.max(16, parseInt(opts.size, 10) || parseInt(picEl.outerWidth(), 10) || 46);
    var badgeSize = Math.max(10, parseInt(opts.badgeSize, 10) || 16);
    var badgeLeft = opts.badgeLeft != null ? String(opts.badgeLeft) : (size - Math.round(badgeSize * 0.6)) + "px";
    var badgeTop = opts.badgeTop != null ? String(opts.badgeTop) : (size - Math.round(badgeSize * 0.6)) + "px";
    var shouldShow = isPresenceUserVerified(userObj);
    if (!shouldShow) {
        if (shellEl.length) {
            shellEl.children("." + badgeClass).remove();
        } else {
            wrapEl.find("." + badgeClass).remove();
        }
        return shellEl;
    }
    if (!shellEl.length) {
        shellEl = $('<span class="' + shellClass + '" aria-hidden="true"></span>');
        picEl.before(shellEl);
        shellEl.append(picEl);
    }
    setImportantStyles(shellEl, {
        display: opts.display || "block",
        position: "relative",
        width: size + "px",
        height: size + "px",
        "min-width": size + "px",
        "min-height": size + "px",
        "max-width": size + "px",
        "max-height": size + "px",
        margin: opts.margin != null ? String(opts.margin) : "0",
        overflow: "visible",
        float: opts.float != null ? String(opts.float) : (picEl.css("float") || "none"),
        flex: opts.flex != null ? String(opts.flex) : "",
        isolation: "isolate",
        "z-index": "0"
    });
    setImportantStyles(picEl, {
        float: "none",
        display: "block",
        margin: "0",
        width: size + "px",
        height: size + "px",
        "min-width": size + "px",
        "min-height": size + "px",
        "max-width": size + "px",
        "max-height": size + "px",
        position: "relative",
        "z-index": "1"
    });
    var badgeEl = shellEl.children("." + badgeClass).first();
    if (!badgeEl.length) {
        badgeEl = $('<span class="' + badgeClass + '" aria-hidden="true"><i class="fa fa-check"></i></span>');
        shellEl.append(badgeEl);
    }
    setImportantStyles(badgeEl, {
        display: "inline-flex",
        position: "absolute",
        left: badgeLeft,
        top: badgeTop,
        width: badgeSize + "px",
        height: badgeSize + "px",
        "min-width": badgeSize + "px",
        "min-height": badgeSize + "px",
        "align-items": "center",
        "justify-content": "center",
        "border-radius": "999px",
        background: "linear-gradient(135deg, #3aa3ff 0%, #126bff 100%)",
        border: "2px solid #ffffff",
        "box-shadow": "0 4px 10px rgba(18,107,255,0.28)",
        "pointer-events": "none",
        "z-index": "2"
    });
    var iconEl = badgeEl.children("i").first();
    if (iconEl.length) {
        setImportantStyles(iconEl, {
            color: "#ffffff",
            "font-size": Math.max(8, badgeSize - 8) + "px",
            "line-height": "1",
            margin: "0"
        });
    }
    return shellEl;
}
function syncPresenceVerifiedBadge(parts, user, usePlainCard) {
    if (!parts || !parts.theme || !parts.theme.length) {
        return;
    }
    var themeEl = parts.theme.first();
    var shellEl = ensurePresenceAvatarShell(parts, usePlainCard);
    var hostEl = shellEl && shellEl.length ? shellEl : themeEl;
    var badgeEl = hostEl.children(".u-verified-badge").first();
    var shouldShow = !!usePlainCard && isPresenceUserVerified(user);
    if (!shouldShow) {
        if (badgeEl.length) {
            badgeEl.remove();
        }
        return;
    }
    if (!badgeEl.length) {
        badgeEl = $('<span class="u-verified-badge" aria-hidden="true"></span>');
        hostEl.append(badgeEl);
    }
    var badgeSize = 18;
    setImportantStyles(badgeEl, {
        display: "inline-flex",
        position: "absolute",
        left: "47px",
        top: "47px",
        width: badgeSize + "px",
        height: badgeSize + "px",
        "min-width": badgeSize + "px",
        "min-height": badgeSize + "px",
        "align-items": "center",
        "justify-content": "center",
        "border-radius": "999px",
        background: "linear-gradient(135deg, #3aa3ff 0%, #126bff 100%)",
        border: "2px solid #ffffff",
        "box-shadow": "0 4px 10px rgba(18,107,255,0.28)",
        "pointer-events": "none",
        "z-index": "6"
    });
}
function syncPresenceStatusIndicator(parts, usePlainCard) {
    if (!parts || !parts.status || !parts.status.length) {
        return;
    }
    var shellEl = ensurePresenceAvatarShell(parts, usePlainCard);
    if (!usePlainCard || !shellEl || !shellEl.length) {
        return;
    }
    var statusSize = 14;
    setImportantStyles(parts.status, {
        display: "block",
        position: "absolute",
        left: "-1px",
        top: "-1px",
        width: statusSize + "px",
        height: statusSize + "px",
        "min-width": statusSize + "px",
        "min-height": statusSize + "px",
        margin: "0",
        padding: "1px",
        "border-radius": "999px",
        "background-color": "#fff",
        "box-shadow": "0 2px 8px rgba(15,23,42,0.18)",
        "z-index": "5",
        "object-fit": "contain"
    });
}
function syncPresenceAvatarFrame(parts, user, usePlainCard) {
    if (!parts || !parts.theme || !parts.theme.length) {
        return;
    }
    var themeEl = parts.theme.first();
    var shellEl = ensurePresenceAvatarShell(parts, usePlainCard);
    var hostEl = shellEl && shellEl.length ? shellEl : themeEl;
    var frameEl = hostEl.children(".u-avatar-frame").first();
    var frameSrc = String(getcover(user) || "").trim();
    var hasCustomFrame = !!frameSrc && frameSrc !== "cover/undefined";
    var shouldShow = !!usePlainCard && hasCustomFrame;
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
    setImportantStyles(frameEl, {
        display: "block",
        position: "absolute",
        left: "-5px",
        top: "-5px",
        width: "74px",
        height: "74px",
        "min-width": "74px",
        "min-height": "74px",
        "background-image": hasCustomFrame ? 'url("' + frameSrc + '")' : "none",
        "background-repeat": hasCustomFrame ? "no-repeat" : "",
        "background-position": hasCustomFrame ? "center center" : "",
        "background-size": hasCustomFrame ? "contain" : "",
        "pointer-events": "none",
        "z-index": "3"
    });
}
function ensurePresenceAvatarShell(parts, usePlainCard) {
    if (!parts || !parts.theme || !parts.theme.length || !parts.pic || !parts.pic.length) {
        return $();
    }
    var themeEl = parts.theme.first();
    var bodyEl = parts.body && parts.body.length ? parts.body.first() : $();
    var shellEl = themeEl.children(".u-avatar-shell").first();
    if (!usePlainCard) {
        if (shellEl.length) {
            var directChildren = shellEl.children().detach();
            if (bodyEl.length) {
                directChildren.insertBefore(bodyEl);
            } else {
                themeEl.prepend(directChildren);
            }
            shellEl.remove();
        }
        return $();
    }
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
    setImportantStyles(shellEl, {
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
function presenceLooksLikeCssColor(value) {
    var safe = String(value || "").trim();
    if (!safe) {
        return false;
    }
    return /^(#|rgb|rgba|hsl|hsla)/i.test(safe) || /^[a-z]+$/i.test(safe);
}
function getPresencePlainCardBackground(user) {
    var bg = String(user && (user.gcol || user.bg) || "").trim();
    if (presenceLooksLikeCssColor(bg) && bg.toLowerCase() !== "transparent") {
        return bg;
    }
    return "#ffffff";
}
function getPresencePlainCardTextColor(bgColor, fallback) {
    var bg = String(bgColor || "").trim().toLowerCase();
    if (!bg) {
        return String(fallback || "#1f2d3d");
    }
    if (bg === "#ffffff" || bg === "#fff" || bg === "white" || bg.indexOf("255") !== -1) {
        return "#1f2d3d";
    }
    return "#ffffff";
}
function applyPresencePlainCardLayout(card, user, usePlainCard) {
    if (!card || !card.length) {
        return;
    }
    var parts = getPresenceCardParts(card);
    var handleText = normalizePresencePlainHandle(user && user.topic);
    card.toggleClass("presence-plain-card", !!usePlainCard);
    if (card[0] && card[0].style) {
        if (usePlainCard) {
            var plainBg = getPresencePlainCardBackground(user);
            var plainText = getPresencePlainCardTextColor(plainBg, user && user.ucol);
            card[0].style.setProperty("--presence-card-bg", plainBg);
            card[0].style.setProperty("--presence-card-name-color", plainText);
            card[0].style.setProperty("--presence-card-handle-color", plainText === "#ffffff" ? "rgba(255,255,255,0.88)" : "#9aa4b2");
        } else {
            card[0].style.removeProperty("--presence-card-bg");
            card[0].style.removeProperty("--presence-card-name-color");
            card[0].style.removeProperty("--presence-card-handle-color");
        }
    }
    if (!usePlainCard) {
        syncPresenceStatusIndicator(parts, false);
        syncPresenceAvatarFrame(parts, user, false);
        syncPresenceVerifiedBadge(parts, user, false);
        if (parts.handle && parts.handle.length && parts.bottomTools && parts.bottomTools.length) {
            var plainSubline = parts.bottomTools.parent();
            if (plainSubline && plainSubline.length && parts.handle.parent()[0] === parts.bottomTools[0]) {
                parts.handle.insertBefore(parts.bottomTools);
            }
        }
        setImportantStyles(parts.theme, {
            display: "",
            "align-items": "",
            gap: "",
            padding: "",
            "min-height": "",
            "background-color": "",
            position: ""
        });
        setImportantStyles(parts.status, {
            display: "",
            position: "",
            left: "",
            top: "",
            bottom: "",
            width: "",
            height: "",
            "min-width": "",
            "min-height": "",
            margin: "",
            padding: "",
            "border-radius": "",
            "background-color": "",
            "box-shadow": "",
            "z-index": "",
            "object-fit": ""
        });
        setImportantStyles(parts.body, {
            display: "",
            flex: "",
            "flex-direction": "",
            "align-items": "",
            "justify-content": "",
            gap: "",
            "min-width": "",
            "margin-left": "69px"
        });
        setImportantStyles(parts.topicWrap, {
            display: "",
            "align-items": "",
            gap: "",
            "min-width": ""
        });
        setImportantStyles(parts.meta, {
            width: "",
            gap: "",
            "justify-content": "",
            overflow: ""
        });
        if (parts.handle && parts.handle.length) {
            setImportantStyles(parts.handle, {
                display: "none"
            });
        }
        return;
    }
    setImportantStyles(parts.theme, {
        display: "flex",
        "align-items": "center",
        gap: "14px",
        padding: "10px 12px",
        "min-height": "92px",
        "background-color": "var(--presence-card-bg, #ffffff)",
        position: "relative"
    });
    setImportantStyles(parts.status, {
        display: "block",
        position: "absolute",
        left: "7px",
        top: "1px",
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
    setImportantStyles(parts.pic, {
        float: "none",
        flex: "0 0 auto",
        position: "absolute",
        left: "0px",
        right: "auto",
        top: "0px",
        bottom: "auto",
        width: "64px",
        "min-width": "64px",
        "max-width": "64px",
        height: "64px",
        "min-height": "64px",
        "max-height": "64px",
        margin: "0",
        "box-sizing": "border-box",
        "border-radius": "999px",
        border: "2px solid rgba(255,255,255,0.92)",
        "box-shadow": "0 10px 24px rgba(15,23,42,0.18)",
        overflow: "hidden",
        "background-size": "cover",
        "background-position": "center center",
        "background-color": "rgba(255,255,255,0.25)",
        "object-fit": "cover",
        display: "block",
        "z-index": "1"
    });
    syncPresenceStatusIndicator(parts, true);
    syncPresenceAvatarFrame(parts, user, true);
    syncPresenceVerifiedBadge(parts, user, true);
    setImportantStyles(parts.body, {
        float: "none",
        flex: "1 1 auto",
        width: "auto",
        "max-width": "none",
        "min-width": "0",
        padding: "0",
        "padding-left": "0",
        margin: "0",
        "margin-left": "0",
        "margin-right": "0",
        "margin-top": "0",
        "margin-bottom": "0",
        display: "flex",
        "flex-direction": "column",
        "align-items": "flex-start",
        "justify-content": "center",
        gap: "6px",
        position: "relative"
    });
    setImportantStyles(parts.topicWrap, {
        width: "100%",
        "max-width": "100%",
        margin: "0",
        padding: "0",
        float: "none",
        display: "flex",
        "align-items": "center",
        gap: "6px",
        "min-width": "0"
    });
    setImportantStyles(parts.topic, {
        display: "inline-block",
        margin: "0",
        padding: "0",
        "text-align": "left",
        "max-width": "100%"
    });
    setImportantStyles(parts.meta, {
        width: "auto",
        display: "flex",
        "align-items": "center",
        "justify-content": "flex-end",
        gap: "8px",
        overflow: "visible"
    });
    if (parts.handle && parts.handle.length && parts.bottomTools && parts.bottomTools.length && parts.handle.parent()[0] !== parts.bottomTools[0]) {
        parts.bottomTools.append(parts.handle);
    }
    if (parts.handle && parts.handle.length) {
        parts.handle.text(handleText);
        setImportantStyles(parts.handle, {
            display: handleText ? "block" : "none"
        });
    }
}
function normalizeUserYoutubeUrl(value) {
    var info = extractYoutubeInfo(value);
    if (!info) {
        return "";
    }
    if (/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//i.test(info.url)) {
        return info.url;
    }
    if (info.id) {
        return "https://youtu.be/" + info.id;
    }
    return "";
}
function getUserProfileSongEmbedUrl(value) {
    var info = extractYoutubeInfo(value);
    if (!info || !info.id) {
        return "";
    }
    return "https://www.youtube.com/embed/" + info.id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
}
var __profileSongPlayerInitialized = false;
function ensureProfileSongPlayer() {
    var shell = $("#profile-song-player");
    if (shell.length) {
        return shell;
    }
    shell = $(
        '<div id="profile-song-player" style="display:none;position:fixed;right:14px;bottom:72px;width:320px;max-width:calc(100vw - 24px);background:#fff;border:1px solid #0e6d85;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,.25);z-index:2600;overflow:hidden;direction:rtl;">' +
        '<div class="psp-head" style="display:flex;align-items:center;justify-content:space-between;background:#0e6d85;color:#fff;padding:8px 10px;cursor:move;user-select:none;">' +
        '<span class="psp-title" style="font-weight:bold;font-size:13px;">أغنية البروفايل</span>' +
        '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="psp-min" style="width:26px;height:24px;border:0;border-radius:4px;background:#2d9cdb;color:#fff;font-weight:bold;cursor:pointer;">_</button>' +
        '<button type="button" class="psp-close" style="width:26px;height:24px;border:0;border-radius:4px;background:#d9534f;color:#fff;font-weight:bold;cursor:pointer;">×</button>' +
        '</div>' +
        '</div>' +
        '<div class="psp-body" style="padding:8px;background:#f6f8fb;">' +
        '<iframe class="psp-frame" width="100%" height="220" style="border:0;border-radius:6px;background:#111;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
        '</div>' +
        '</div>'
    );
    $("body").append(shell);
    if (__profileSongPlayerInitialized) {
        return shell;
    }
    __profileSongPlayerInitialized = true;
    var dragging = false;
    var dragOffsetX = 0;
    var dragOffsetY = 0;
    var head = shell.find(".psp-head");
    function startDrag(clientX, clientY) {
        var offset = shell.offset();
        dragging = true;
        shell.css({ left: offset.left + "px", top: offset.top + "px", right: "auto", bottom: "auto" });
        dragOffsetX = clientX - offset.left;
        dragOffsetY = clientY - offset.top;
    }
    function moveDrag(clientX, clientY) {
        if (!dragging) {
            return;
        }
        var maxLeft = Math.max(8, $(window).width() - shell.outerWidth() - 8);
        var maxTop = Math.max(8, $(window).height() - shell.outerHeight() - 8);
        var nextLeft = Math.min(maxLeft, Math.max(8, clientX - dragOffsetX));
        var nextTop = Math.min(maxTop, Math.max(8, clientY - dragOffsetY));
        shell.css({ left: nextLeft + "px", top: nextTop + "px" });
    }
    function endDrag() {
        dragging = false;
    }
    head.on("mousedown", function (ev) {
        if ($(ev.target).closest("button").length) {
            return;
        }
        startDrag(ev.clientX, ev.clientY);
        ev.preventDefault();
    });
    head.on("touchstart", function (ev) {
        if ($(ev.target).closest("button").length || !ev.originalEvent.touches.length) {
            return;
        }
        var touch = ev.originalEvent.touches[0];
        startDrag(touch.clientX, touch.clientY);
    });
    $(document).on("mousemove.profileSongPlayer", function (ev) {
        moveDrag(ev.clientX, ev.clientY);
    }).on("mouseup.profileSongPlayer", function () {
        endDrag();
    }).on("touchmove.profileSongPlayer", function (ev) {
        if (!ev.originalEvent.touches.length) {
            return;
        }
        var touch = ev.originalEvent.touches[0];
        moveDrag(touch.clientX, touch.clientY);
    }).on("touchend.profileSongPlayer touchcancel.profileSongPlayer", function () {
        endDrag();
    });
    shell.find(".psp-close").on("click", function (ev) {
        ev.preventDefault();
        shell.hide();
        shell.find(".psp-frame").attr("src", "about:blank");
    });
    shell.find(".psp-min").on("click", function (ev) {
        ev.preventDefault();
        var body = shell.find(".psp-body");
        var minimized = shell.attr("data-minimized") === "1";
        if (minimized) {
            shell.attr("data-minimized", "0");
            body.show();
            $(this).text("_");
        } else {
            shell.attr("data-minimized", "1");
            body.hide();
            $(this).text("□");
        }
    });
    return shell;
}
function openProfileSongPlayerForUser(userId, ev) {
    if (ev && typeof ev.preventDefault === "function") {
        ev.preventDefault();
    }
    if (ev && typeof ev.stopPropagation === "function") {
        ev.stopPropagation();
    }
    var user = getuser(userId);
    if (!user) {
        return false;
    }
    var embedUrl = getUserProfileSongEmbedUrl(user.yp || "");
    if (!embedUrl) {
        return false;
    }
    var shell = ensureProfileSongPlayer();
    shell.find(".psp-title").text("أغنية " + gettext($("<div>" + (user.topic || "") + "</div>")));
    shell.find(".psp-frame").attr("src", embedUrl);
    shell.attr("data-minimized", "0").show();
    shell.find(".psp-body").show();
    shell.find(".psp-min").text("_");
    return false;
}
function setImportantStyles(target, styles) {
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
                if (!el.style.getPropertyValue(cssName) && !el.style.getPropertyPriority(cssName)) {
                    return;
                }
                el.style.removeProperty(cssName);
                return;
            }
            var nextValue = String(value);
            if (el.style.getPropertyValue(cssName) === nextValue && el.style.getPropertyPriority(cssName) === "important") {
                return;
            }
            el.style.setProperty(cssName, nextValue, "important");
        });
    });
}
function loadPresenceThemeMetrics(themePath) {
    var safePath = String(themePath || "").trim();
    if (!safePath) {
        return Promise.resolve(null);
    }
    if (presenceThemeMetricsCache[safePath]) {
        return Promise.resolve(presenceThemeMetricsCache[safePath]);
    }
    if (presenceThemeMetricsPending[safePath]) {
        return presenceThemeMetricsPending[safePath];
    }
    presenceThemeMetricsPending[safePath] = new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () {
            var metrics = {
                width: Math.max(1, parseInt(img.naturalWidth, 10) || 1),
                height: Math.max(1, parseInt(img.naturalHeight, 10) || 1)
            };
            presenceThemeMetricsCache[safePath] = metrics;
            delete presenceThemeMetricsPending[safePath];
            resolve(metrics);
        };
        img.onerror = function () {
            delete presenceThemeMetricsPending[safePath];
            resolve(null);
        };
        img.src = safePath;
    });
    return presenceThemeMetricsPending[safePath];
}
function getPresenceThemeCardHeight(card, themePath) {
    var safePath = String(themePath || "").trim();
    if (!safePath) {
        return 100;
    }
    var metrics = presenceThemeMetricsCache[safePath];
    if (!metrics || !metrics.width || !metrics.height) {
        return 100;
    }
    var parts = getPresenceCardParts(card);
    var themeEl = parts.theme && parts.theme.length ? parts.theme.first() : $();
    var basisWidth = Math.max(
        parseInt(themeEl.outerWidth(), 10) || 0,
        parseInt(card && card.outerWidth ? card.outerWidth() : 0, 10) || 0,
        280
    );
    var scaledHeight = Math.round((basisWidth * metrics.height) / metrics.width);
    return Math.max(100, Math.min(240, scaledHeight));
}
function applyPresenceThemeHeight(card, themePath, hasBanner) {
    if (!card || !card.length) {
        return;
    }
    var parts = getPresenceCardParts(card);
    var themeEl = parts.theme;
    if (!themeEl || !themeEl.length) {
        return;
    }
    if (!hasBanner) {
        setImportantStyles(themeEl, {
            height: "0px"
        });
        return;
    }
    var safePath = String(themePath || "").trim();
    var fallbackHeight = "100px";
    setImportantStyles(themeEl, {
        height: fallbackHeight
    });
    loadPresenceThemeMetrics(safePath).then(function () {
        if (!card.length || !document.body.contains(card[0])) {
            return;
        }
        var nextHeight = getPresenceThemeCardHeight(card, safePath);
        setImportantStyles(themeEl, {
            height: nextHeight + "px"
        });
        syncPresenceCardSidebarHeight(card, false);
    }).catch(function () { });
}
function syncPresenceCardSidebarHeight(card, hasCover) {
    if (!card || !card.length) {
        return;
    }
    var parts = getPresenceCardParts(card);
    card = parts.card;
    var picEl = parts.pic;
    var statusEl = parts.status;
    var bodyEl = parts.body;
    if (!picEl.length || !statusEl.length) {
        return;
    }
    window.requestAnimationFrame(function () {
        if (card.hasClass("presence-plain-card")) {
            return;
        }
        var cardHeight = Math.max(card.outerHeight(), 0);
        if (!cardHeight) {
            return;
        }
        if (hasCover) {
            return;
        }
        var statusWidth = 4;
        var imageWidth = 65;
        var imageLeft = statusWidth;
        var contentOffset = imageLeft + imageWidth;
        setImportantStyles(statusEl, {
            width: statusWidth + "px",
            height: cardHeight + "px",
            left: "0px",
            top: "0px",
            bottom: ""
        });
        setImportantStyles(picEl, {
            width: imageWidth + "px",
            "min-width": imageWidth + "px",
            "max-width": imageWidth + "px",
            height: cardHeight + "px",
            top: "0px",
            bottom: "",
            left: imageLeft + "px"
        });
        setImportantStyles(bodyEl, {
            width: "calc(100% - " + contentOffset + "px)",
            "max-width": "calc(100% - " + contentOffset + "px)",
            "margin-top": "0",
            "margin-right": "0",
            "margin-bottom": "0",
            "margin-left": contentOffset + "px",
            "padding-left": "4px"
        });
    });
}
function applyPresenceCardVisualLayout(card, hasCover) {
    if (!card || !card.length) {
        return;
    }
    var parts = getPresenceCardParts(card);
    card = parts.card;
    var coverSize = 70;
    var coverInset = 14;
    var picSizeWithinCover = 56;
    var picInset = coverInset + Math.round((coverSize - picSizeWithinCover) / 2);
    var coverEl = parts.cover;
    var picEl = parts.pic;
    var statusEl = parts.status;
    var bodyEl = parts.body;
    var topicEl = parts.topic;
    var msgEl = parts.msg;
    var iconEl = parts.icon;
    var themEl = parts.theme;
    var metaEl = parts.meta;
    if (hasCover) {
        card.addClass("has-avatar-cover");
        themEl.addClass("has-avatar-cover");
        picEl.addClass("has-avatar-cover");
        coverEl.addClass("has-avatar-cover");
        setImportantStyles(card, {
            "min-height": "",
            "padding-top": "0",
            "overflow": "hidden",
            "border-radius": "0"
        });
        setImportantStyles(themEl, {
            "height": "100px",
            "position": "relative"
        });
        setImportantStyles(coverEl, {
            display: "block",
            position: "absolute",
            left: coverInset + "px",
            top: coverInset + "px",
            width: coverSize + "px",
            height: coverSize + "px",
            margin: "0",
            "object-fit": "contain",
            "border-radius": "50%",
            "z-index": "6",
            "pointer-events": "none"
        });
        setImportantStyles(statusEl, {
            width: "4px",
            height: "",
            margin: "0",
            left: "0px",
            top: "0px",
            bottom: "0px",
            position: "absolute",
            "border-radius": "0",
            "z-index": "3"
        });
        setImportantStyles(picEl, {
            position: "absolute",
            left: picInset + "px",
            top: picInset + "px",
            width: picSizeWithinCover + "px",
            height: picSizeWithinCover + "px",
            margin: "0",
            "border-radius": "50%",
            border: "0",
            "box-shadow": "none",
            "background-size": "cover",
            "z-index": "4",
            overflow: "hidden"
        });
        setImportantStyles(bodyEl, {
            width: "calc(100% - 92px)",
            "max-width": "calc(100% - 92px)",
            padding: "4px 4px 2px 4px",
            margin: "6px 0 0 88px",
            position: "relative",
            "z-index": "5"
        });
        setImportantStyles(topicEl, {
            margin: "0",
            "margin-top": "0",
            display: "",
            "max-width": ""
        });
        setImportantStyles(msgEl, {
            "margin-top": "2px",
            "padding-top": "0"
        });
        setImportantStyles(iconEl, { "margin-top": "2px" });
        setImportantStyles(metaEl, { "margin-top": "0" });
    } else {
        card.removeClass("has-avatar-cover");
        themEl.removeClass("has-avatar-cover");
        picEl.removeClass("has-avatar-cover");
        coverEl.removeClass("has-avatar-cover");
        setImportantStyles(card, {
            "min-height": "",
            "overflow": "",
            "border-radius": "0"
        });
        setImportantStyles(themEl, {
            height: themEl.css("height"),
            position: "relative"
        });
        setImportantStyles(coverEl, {
            display: "none",
            position: "absolute",
            left: "0",
            top: "0",
            width: "",
            height: "0px",
            margin: "0",
            "object-fit": "",
            "border-radius": "6px",
            "z-index": ""
        });
        setImportantStyles(statusEl, {
            width: "4px",
            height: "",
            margin: "0",
            left: "0",
            top: "0",
            bottom: "0",
            position: "absolute",
            "border-radius": "0",
            "z-index": ""
        });
        setImportantStyles(picEl, {
            position: "absolute",
            left: "4px",
            top: "0",
            bottom: "0",
            width: "65px",
            "min-width": "65px",
            "max-width": "65px",
            height: "100%",
            "min-height": "100%",
            "max-height": "none",
            margin: "0",
            "border-radius": "0",
            border: "",
            "box-shadow": "",
            "background-size": "cover",
            "background-position": "center center",
            "object-fit": "cover",
            "z-index": "",
            overflow: "hidden"
        });
        setImportantStyles(bodyEl, {
            width: "calc(100% - 69px)",
            "max-width": "calc(100% - 69px)",
            padding: "2px 4px",
            "margin-top": "0",
            "margin-right": "0",
            "margin-bottom": "0",
            "padding-left": "4px",
            position: "relative",
            "z-index": ""
        });
        setImportantStyles(topicEl, {
            margin: "0",
            display: "",
            "max-width": ""
        });
        setImportantStyles(msgEl, {
            "margin-top": "0",
            "padding-top": "0"
        });
        setImportantStyles(iconEl, { "margin-top": "0" });
        setImportantStyles(metaEl, { "margin-top": "0" });
    }
    syncPresenceCardSidebarHeight(card, hasCover);
}
function applyPresenceBannerTopicVisibility(card, hasBanner) {
    if (!card || !card.length) {
        return;
    }
    var parts = getPresenceCardParts(card);
    var topicEl = parts.topic;
    var badgeEls = card.find(".site-topic-badge, .room-owner-badge");
    if (hasBanner) {
        setImportantStyles(topicEl, {
            display: "none"
        });
        setImportantStyles(badgeEls, {
            display: "none"
        });
        return;
    }
    setImportantStyles(topicEl, {
        display: ""
    });
    setImportantStyles(badgeEls, {
        display: ""
    });
}
function applyPresenceCardMeta(card, user) {
    if (!card || !card.length || !user) {
        return;
    }
    var parts = getPresenceCardParts(card);
    var flagEl = parts.flag;
    var metaWrapEl = parts.meta;
    var countryCode = (user.co || "").toString().toLowerCase();
    if (!countryCode || countryCode === "--" || countryCode === "a1" || countryCode === "a2" || countryCode === "eu") {
        flagEl.hide().removeAttr("src");
        setImportantStyles(metaWrapEl, {
            width: "0px",
            margin: "0",
            padding: "0",
            display: "none",
            overflow: "hidden"
        });
    } else {
        flagEl.attr("src", "flag/" + (countryCode.replace("il", "ps") || "tn") + ".png").show();
        setImportantStyles(metaWrapEl, {
            width: "18px",
            margin: "0",
            padding: "0",
            display: "flex",
            "align-items": "center",
            "justify-content": "flex-start",
            overflow: "visible"
        });
    }
    var youtubeEl = parts.youtube;
    var hasSong = !!getUserProfileSongEmbedUrl(user.yp || "");
    if (hasSong) {
        youtubeEl.attr("title", "تشغيل أغنية البروفايل").css("display", "inline-flex");
        setImportantStyles(youtubeEl, {
            display: "inline-flex",
            float: "none",
            margin: "0"
        });
        setImportantStyles(parts.bottomTools, parts.card && parts.card.hasClass("presence-plain-card") ? {
            display: "flex",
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
        } : {
            display: "flex",
            "align-items": "center",
            "justify-content": "flex-end",
            gap: "6px",
            width: "100%",
            clear: "both",
            float: "none",
            margin: "4px 0 0 0"
        });
        youtubeEl.off("click").on("click", function (ev) {
            return openProfileSongPlayerForUser(user.id, ev);
        });
    } else {
        setImportantStyles(youtubeEl, {
            display: "none"
        });
        youtubeEl.hide().removeAttr("title").off("click");
    }
}
function buildPresenceUserCardSignature(u, computed) {
    return [
        computed.stat,
        computed.ico,
        computed.them,
        computed.cover,
        String(u.topic || ""),
        String(u.msg || ""),
        String(u.pic || ""),
        String(u.bg || ""),
        String(u.gcol || ""),
        String(u.ucol || ""),
        String(u.co || ""),
        String(u.yp || ""),
        String(u.idreg || ""),
        String(u.power || ""),
        String(u.site_badge_id || u.siteBadgeId || ""),
        String(u.site_badge || u.siteBadge || ""),
        String(getGiftIco(u) || ""),
        u.offline === true ? "1" : "0",
        String(parseInt(u.stat, 10) || 0),
        u.s ? "1" : "0",
        u.meiut ? "1" : "0",
        ismuted(u) ? "1" : "0",
        String((power && power.rank) || 0)
    ].join("\u001f");
}
function buildPresenceUserChatSignature(u, computed) {
    return [
        computed.stat,
        computed.ico,
        computed.them,
        String(u.topic || ""),
        String(u.bg || ""),
        String(u.gcol || ""),
        String(u.ucol || ""),
        String(u.pic || ""),
        String(u.site_badge_id || u.siteBadgeId || ""),
        String(u.site_badge || u.siteBadge || ""),
        String(getGiftIco(u) || "")
    ].join("\u001f");
}
function buildPresenceSelfSignature(u) {
    return [
        String(u.pic || ""),
        String(u.pich || ""),
        String(u.topic || ""),
        String(u.msg || ""),
        String(u.ucol || ""),
        String(u.mcol || ""),
        String(u.bg || ""),
        String(u.gcol || ""),
        String(u.yp || ""),
        String(u.coin || 0)
    ].join("\u001f");
}
function getSettingsPreviewTextColor(hexColor) {
    var raw = String(hexColor || "").trim().replace(/^#/, "");
    if (raw.length === 3) {
        raw = raw.replace(/(.)/g, "$1$1");
    }
    if (!/^[0-9a-fA-F]{6}$/.test(raw)) {
        return "#0f172a";
    }
    var r = parseInt(raw.slice(0, 2), 16);
    var g = parseInt(raw.slice(2, 4), 16);
    var b = parseInt(raw.slice(4, 6), 16);
    var luminance = ((0.299 * r) + (0.587 * g) + (0.114 * b)) / 255;
    return luminance > 0.62 ? "#0f172a" : "#ffffff";
}
function normalizeSettingsHexColor(value, fallback) {
    var raw = String(value || "").trim();
    if (!raw) {
        raw = String(fallback || "").trim();
    }
    raw = raw.replace(/^#/, "");
    if (raw.length === 3) {
        raw = raw.replace(/(.)/g, "$1$1");
    }
    if (!/^[0-9a-fA-F]{6}$/.test(raw)) {
        raw = String(fallback || "FFFFFF").trim().replace(/^#/, "");
        if (raw.length === 3) {
            raw = raw.replace(/(.)/g, "$1$1");
        }
        if (!/^[0-9a-fA-F]{6}$/.test(raw)) {
            raw = "FFFFFF";
        }
    }
    return "#" + raw.toUpperCase();
}
function getSettingsMembershipLabel(u) {
    var user = u || {};
    var powerInfo = getpower(user.power || "");
    var powerLabel = String((powerInfo && (powerInfo.label || powerInfo.name || powerInfo.power || "")) || "").trim();
    if (powerLabel && powerLabel !== "_") {
        return powerLabel;
    }
    return parseInt(user.type, 10) === 0 ? "زائر" : "عضو";
}
function applySettingsColorFieldState(fieldEl, value, fallback) {
    var field = $(fieldEl);
    if (!field.length) {
        return;
    }
    var safeValue = normalizeSettingsHexColor(value, fallback || field.attr("data-fallback") || "#FFFFFF");
    var textColor = getSettingsPreviewTextColor(safeValue);
    var input = field.find(".settings-color-input").first();
    var swatch = field.find(".settings-color-swatch").first();
    var nativePicker = field.find(".settings-color-native").first();
    input.val(safeValue);
    input.attr("data-color-value", safeValue);
    input[0].style.setProperty("background-color", safeValue, "important");
    input[0].style.setProperty("background-image", "none", "important");
    input[0].style.setProperty("color", textColor, "important");
    input[0].style.setProperty("border-color", safeValue, "important");
    input[0].style.setProperty("box-shadow", "inset 0 0 0 1px " + safeValue, "important");
    swatch.css("background-color", safeValue);
    swatch.css("box-shadow", "inset 0 0 0 1px rgba(255,255,255,0.55), 0 0 0 1px " + safeValue);
    nativePicker.val(safeValue);
    field.attr("data-color-current", safeValue);
}
function syncSettingsColorFieldFromInput(inputEl) {
    var input = $(inputEl);
    if (!input.length) {
        return;
    }
    var field = input.closest(".settings-color-field");
    if (!field.length) {
        return;
    }
    applySettingsColorFieldState(field, input.val(), field.attr("data-fallback"));
}
var __settingsColorFieldSyncTimer = null;
function startSettingsColorFieldLiveSync(inputEl) {
    if (__settingsColorFieldSyncTimer) {
        clearInterval(__settingsColorFieldSyncTimer);
        __settingsColorFieldSyncTimer = null;
    }
    syncSettingsColorFieldFromInput(inputEl);
    __settingsColorFieldSyncTimer = setInterval(function () {
        if (!inputEl || !document.body.contains(inputEl)) {
            clearInterval(__settingsColorFieldSyncTimer);
            __settingsColorFieldSyncTimer = null;
            return;
        }
        syncSettingsColorFieldFromInput(inputEl);
    }, 80);
}
function stopSettingsColorFieldLiveSync() {
    if (__settingsColorFieldSyncTimer) {
        clearInterval(__settingsColorFieldSyncTimer);
        __settingsColorFieldSyncTimer = null;
    }
}
window.__syncSettingsColorField = function (inputEl) {
    syncSettingsColorFieldFromInput(inputEl);
};
var __settingsColorFieldBindingsReady = false;
function ensureSettingsColorFieldBindings() {
    if (__settingsColorFieldBindingsReady) {
        return;
    }
    __settingsColorFieldBindingsReady = true;
    $(document).on("input change", "#settings .settings-color-input", function () {
        var field = $(this).closest(".settings-color-field");
        applySettingsColorFieldState(field, $(this).val(), field.attr("data-fallback"));
    });
    $(document).on("focus click mousedown touchstart", "#settings .settings-color-input", function () {
        startSettingsColorFieldLiveSync(this);
    });
    $(document).on("blur", "#settings .settings-color-input", function () {
        var currentInput = this;
        setTimeout(function () {
            syncSettingsColorFieldFromInput(currentInput);
            stopSettingsColorFieldLiveSync();
        }, 120);
    });
    $(document).on("input change", "#settings .settings-color-native", function () {
        var field = $(this).closest(".settings-color-field");
        applySettingsColorFieldState(field, $(this).val(), field.attr("data-fallback"));
    });
}
function setSettingsColorPreviewInput(selector, value, fallback) {
    var safeValue = normalizeSettingsHexColor(value, fallback);
    ensureSettingsColorFieldBindings();
    $(selector).each(function () {
        var field = $(this).closest(".settings-color-field");
        if (field.length) {
            applySettingsColorFieldState(field, safeValue, fallback);
            return;
        }
        var textColor = getSettingsPreviewTextColor(safeValue);
        this.style.setProperty("background-color", safeValue, "important");
        this.style.setProperty("background-image", "none", "important");
        this.style.setProperty("color", textColor, "important");
        this.style.setProperty("border-color", safeValue, "important");
        this.style.setProperty("box-shadow", "inset 0 0 0 1px " + safeValue, "important");
        $(this).val(safeValue);
    });
}
function renderUserUiNow(id, uuu) {
    var u = uuu || getuser(id);
    if (u == null) {
        return;
    }
    var ico = getico(u);
    var them = getthem(u);
    var cover = getcover(u);
    var hasValidTheme = !!them && them !== "them/undefined";
    var hasValidCover = !!cover && cover !== "cover/undefined";
    var usePresencePlainCard = true;
    var stat = "imgs/s" + u.stat + ".png?2";
    if (u.offline === true || parseInt(u.stat, 10) === 3) {
        stat = "imgs/s3.png?2";
    }
    if (u.s) {
        stat = "imgs/s4.png?2";
    }
    if (u.id == myid) {
        ensureSettingsColorFieldBindings();
        $(".spic").css("background-image", 'url("' + u.pic + '")');
        $(".spic2").css("background-image", 'url("' + u.pich + '")');
        $(".settings-profile-name").text(gettext($("<div>" + (u.topic || "") + "</div>")) || "بدون اسم");
        $(".stopic").val(gettext($("<div>" + u.topic + "</div>")));
        $(".smsg").val(gettext($("<div>" + u.msg + "</div>")));
        setSettingsColorPreviewInput(".scolor", u.ucol, "#7D7D7D");
        setSettingsColorPreviewInput(".mcolor", u.mcol || "#050505", "#050505");
        setSettingsColorPreviewInput(".sbg", u.bg, "#FFFFFF");
        setSettingsColorPreviewInput(".gcolor", u.gcol || "#518577", "#518577");
        $(".yp").val(gettext($("<div>" + u.yp + "</div>")));
        $(".iscoin").text(formatCoinNumber(u.coin || 0));
        $(".settings-membership-value").text(getSettingsMembershipLabel(u));
    }
    if (u.msg == "") {
        u.msg = "..";
    }
    var displayMsg = String(u.msg || "..");
    var userPicPath = removegifpic(u.pic);
    var userThemePath = removegifpic(u.them);
    var selfSignature = buildPresenceSelfSignature(u);
    var cardSignature = buildPresenceUserCardSignature(u, {
        stat: stat,
        ico: ico,
        them: them,
        cover: cover
    });
    var chatSignature = buildPresenceUserChatSignature(u, {
        stat: stat,
        ico: ico,
        them: them
    });
    var shouldUpdateSelf = u.id == myid && presenceSelfSignatureCache !== selfSignature;
    if (shouldUpdateSelf) {
        presenceSelfSignatureCache = selfSignature;
    }
    var uh = ux[id];
    var mainCardParts = null;
    var usersPanelVisible = isUsersPanelVisiblyActive();
    var shouldUpdateCard = !!(uh && uh.length) && presenceUserCardSignatureCache[id] !== cardSignature;
    if (shouldUpdateCard && !usersPanelVisible) {
        deferredPresenceUserCardUpdates[String(id || "")] = u;
        shouldUpdateCard = false;
    } else if (shouldUpdateCard) {
        delete deferredPresenceUserCardUpdates[String(id || "")];
        presenceUserCardSignatureCache[id] = cardSignature;
    }
    var chatCard = $("#c" + id);
    var shouldUpdateChat = !!(chatCard && chatCard.length) && presenceUserChatSignatureCache[id] !== chatSignature;
    if (shouldUpdateChat) {
        presenceUserChatSignatureCache[id] = chatSignature;
    }
    if (!shouldUpdateSelf && !shouldUpdateCard && !shouldUpdateChat) {
        return;
    }
    if (!uh || !uh.length) {
        if (!shouldUpdateChat) {
            return;
        }
        uh = $();
    }

    if (shouldUpdateCard) {
        mainCardParts = getPresenceCardParts(id);
        uh = mainCardParts.card;
        if (them != "") {
            if (them == "them/undefined") {
                mainCardParts.theme.css("height", '0px');
                mainCardParts.theme.css("background-image", '');
            }
            else {
                mainCardParts.theme.css("background-image", 'url("' + them + '")');
                mainCardParts.theme.css("width", '100%');
                mainCardParts.theme.css("background-size", 'cover');
                mainCardParts.theme.css("background-position", 'center center');
            }
        } else {
            mainCardParts.theme.css("height", '0px');
            mainCardParts.theme.css("background-image", '');
        }
        var hasValidBanner = hasValidTheme;
        mainCardParts.cover.removeAttr("src");
        applyPresenceCardVisualLayout(uh, false);
        applyPresenceThemeHeight(uh, them, hasValidBanner);
        applyPresenceBannerTopicVisibility(uh, false);
        mainCardParts.status.attr("src", stat);
        applyPresenceCardMeta(uh, u);
        if (ismuted(u)) {
            mainCardParts.muted.toggleClass("fa-ban", true);
        } else {
            mainCardParts.muted.toggleClass("fa-ban", false);
        }
        if (u.meiut) {
            mainCardParts.muteds.toggleClass("fa-ban", true);
        } else {
            mainCardParts.muteds.toggleClass("fa-ban", false);
        }
        uh.attr("v", getpower(u.power).rank);
        if (ico != "") {
            mainCardParts.icon.attr("src", ico);
            setImportantStyles(mainCardParts.icon, {
                display: "",
                width: "auto",
                margin: "0 2px 0 0"
            });
        } else {
            mainCardParts.icon.removeAttr("src");
            setImportantStyles(mainCardParts.icon, {
                display: "none",
                width: "0px",
                margin: "0"
            });
        }
        setCachedNodeText(mainCardParts.hash, "hashText", u.idreg, u.idreg);
        setCachedTopicDisplay(mainCardParts.topic, u.topic, u.bg, u.ucol);
        setImportantStyles(mainCardParts.topicWrap, {
            width: "auto",
            "max-width": "100%",
            margin: "0",
            padding: "0",
            float: "left"
        });
        setImportantStyles(mainCardParts.topic, {
            display: "inline-block",
            margin: "0",
            "margin-left": "0",
            padding: "0",
            "text-align": "left"
        });
        applySiteBadgeToTopicWrap(uh, u);
        setCachedNodeHtmlLazy(mainCardParts.msg, "messageHtml", displayMsg, function (nextMsg) {
            return emo(nextMsg);
        });
        setCachedBackgroundImage(mainCardParts.pic, "profilePic", userPicPath);
        applyPresencePlainCardLayout(uh, u, usePresencePlainCard);
    }
    if (shouldUpdateChat && chatCard.length) {
        uh = chatCard;
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
            setImportantStyles(uh.find(".u-ico"), {
                display: "",
                width: "auto",
                margin: "0 2px 0 0"
            });
        } else {
            uh.find(".u-ico").removeAttr("src");
            setImportantStyles(uh.find(".u-ico"), {
                display: "none",
                width: "0px",
                margin: "0"
            });
        }

        uh.find(".ustat").attr("src", stat);
        var chatTopicEl = uh.find(".u-topic");
        setCachedTopicDisplay(chatTopicEl, u.topic, u.bg, u.ucol);
        setImportantStyles(chatTopicEl.parent(), {
            width: "auto",
            "max-width": "100%",
            margin: "0",
            padding: "0",
            float: "left"
        });
        setImportantStyles(chatTopicEl, {
            display: "inline-block",
            margin: "0",
            "margin-left": "0",
            padding: "0",
            "text-align": "left"
        });
        applySiteBadgeToTopicWrap(uh, u);
        applyPresenceBannerTopicVisibility(uh, !!u.them && u.them !== "them/undefined");
        setCachedBackgroundImage(uh.find(".u-pic"), "profilePic", userPicPath);
        setCachedBackgroundImage(uh.find(".u-them"), "profileTheme", userThemePath);
        uh = $(".w" + id).find(".head .uzr");
        uh.find(".ustat").attr("src", stat);
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
        }
        applySiteBadgeToTopicWrap(uh, u);
    }
    if (shouldUpdateCard) {
        stealthit(u);
    }
    if (shouldUpdateCard && lastus) {
        applyUserSearchVisibilityForUser(u);
    }

    return;
}
function flushQueuedUserUiUpdates() {
    queuedUserUiFlushHandle = 0;
    var order = queuedUserUiOrder.slice(0);
    queuedUserUiOrder = [];
    for (var i = 0; i < order.length; i++) {
        var safeId = order[i];
        delete queuedUserUiUpdateFlags[safeId];
        var queuedUser = queuedUserUiUpdates[safeId];
        delete queuedUserUiUpdates[safeId];
        renderUserUiNow(safeId, queuedUser || getuser(safeId));
    }
}
function updateu(id, uuu) {
    var safeId = String(id || "");
    if (!safeId) {
        return;
    }
    queuedUserUiUpdates[safeId] = uuu || getuser(safeId) || null;
    if (!queuedUserUiUpdateFlags[safeId]) {
        queuedUserUiUpdateFlags[safeId] = true;
        queuedUserUiOrder.push(safeId);
    }
    if (queuedUserUiFlushHandle) {
        return;
    }
    var scheduleFn = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    queuedUserUiFlushHandle = scheduleFn(flushQueuedUserUiUpdates);
}
// function updateu(id, uuu) {
//     var u = uuu || getuser(id);
//     if (u == null) {
//         return;
//     }
//     var ico = getico(u);
//     var stat = "imgs/s" + u.stat + ".png?2";
//     if (u.s) {
//         stat = "imgs/s4.png?2";
//     }
//     if (u.id == myid) {
//         $(".spic").css("background-image", 'url("' + u.pic + '")');
//         $(".spic2").css("background-image", 'url("' + u.pich + '")');
//         $(".stopic").val(gettext($("<div>" + u.topic + "</div>")));
//         $(".smsg").val(gettext($("<div>" + u.msg + "</div>")));
//         $(".scolor").val(u.ucol).css("background-color", u.ucol).trigger("change");
//         $(".mcolor").val(u.mcol || "#000").css("background-color", u.mcol || "#000");
//         $(".sbg").val(u.bg).css("background-color", u.bg);
//         $(".yp").val(gettext($("<div>" + u.yp + "</div>")));
//     }
//     if (u.msg == "") {
//         u.msg = "..";
//     }
//     var uh = ux[id];

//     uh.find(".ustat").attr("src", stat);
//     if (u.co == "--" || u.co == null || u.co == "A1" || u.co == "A2" || u.co == "EU") {
//         uh.find(".co").remove();
//     } else {
//         uh.find(".co").attr("src", "flag/" + (u.co.toLowerCase().replace("il", "ps") || "tn") + ".png");
//     }
//     if (ismuted(u)) {
//         uh.find(".muted").toggleClass("fa-ban", true);
//     } else {
//         uh.find(".muted").toggleClass("fa-ban", false);
//     }
//     if (u.meiut) {
//         uh.find(".muteds").toggleClass("fa-ban", true);
//     } else {
//         uh.find(".muteds").toggleClass("fa-ban", false);
//     }
//     uh.attr("v", getpower(u.power).rank);
//     if (ico != "") {
//         uh.find(".u-ico").attr("src", ico);
//     } else {
//         uh.find(".u-ico").removeAttr("src");
//     }
//     uh.find(".uhash").text(u.idreg);
//     uh.find(".u-topic").html(u.topic).css({
//         "background-color": u.bg,
//         color: u.ucol
//     });
//     uh.find(".u-msg").html(emo(u.msg));
//     uh.find(".u-pic").css("background-image", 'url("' + removegifpic(u.pic) + '")');
//     uh = $("#c" + id);
//     if (uh.length) {
//         if (ico != "") {
//             uh.find(".u-ico").attr("src", ico);
//         }
//         uh.find(".ustat").attr("src", stat);
//         uh.find(".u-topic").html(u.topic).css({
//             "background-color": u.bg,
//             color: u.ucol
//         });
//         uh.find(".u-pic").css("background-image", 'url("' + removegifpic(u.pic) + '")');
//         uh = $(".w" + id).find(".head .uzr");
//         uh.find(".ustat").attr("src", stat);
//         if (ico != "") {
//             uh.find(".u-ico").attr("src", ico);
//         }
//     }
//     stealthit(u);
//     return;
// }
var needUpdate = false;
var lastus = "";
var userSearchTimer = 0;
function normalizeUserSearchText(value) {
    return String(value || "").split("ظ€").join("").toLowerCase();
}
function applyUserSearchVisibilityForUser(userObj) {
    if (!userObj || !userObj.id || !ux[userObj.id]) {
        return;
    }
    if (!lastus) {
        ux[userObj.id].css("display", "");
        return;
    }
    var normalizedQuery = normalizeUserSearchText(lastus);
    var normalizedTopic = normalizeUserSearchText(userObj.topic || "");
    var userIdreg = String(userObj.idreg || "");
    var shouldHide = normalizedTopic.indexOf(normalizedQuery) === -1 && userIdreg.indexOf(lastus) != 0 && userIdreg.indexOf(lastus) != 1;
    ux[userObj.id].css("display", shouldHide ? "none" : "");
}
function usearch(force) {
    var searchInput = $("#usearch");
    if (!searchInput.length) {
        return;
    }
    var nextValue = searchInput.val();
    if (!force && nextValue == lastus) {
        return;
    }
    lastus = nextValue;
    if (lastus != "") {
        searchInput.removeClass("bg");
    } else {
        searchInput.addClass("bg");
    }
    resetPresenceUsersRenderWindow();
    markPresenceUsersRenderPending();
    if (renderPendingPresenceUsersForVisiblePanel()) {
        return;
    }
    $("#users .uzr").css("display", "");
}
$(document).off("input.userSearch", "#usearch").on("input.userSearch", "#usearch", function () {
    clearTimeout(userSearchTimer);
    userSearchTimer = setTimeout(function () {
        usearch(false);
    }, 120);
});
usearch(true);
function getUserSortIdentity(node) {
    if (!node) {
        return "";
    }
    var className = String(node.className || "");
    var userIdMatch = className.match(/\buid([^\s]+)/);
    if (userIdMatch && userIdMatch[1]) {
        return "uid:" + userIdMatch[1];
    }
    if (node.classList && node.classList.contains("ninr")) {
        return "ninr";
    }
    return className;
}
function getUserSortTopic(node) {
    if (!node || !node.querySelector) {
        return "";
    }
    var topicNode = node.querySelector(".u-topic");
    return topicNode ? String(topicNode.textContent || "") : "";
}
function getPresenceNodeUserId(node) {
    if (!node) {
        return "";
    }
    var directId = String(node.getAttribute("data-presence-card-id") || "").trim();
    if (directId) {
        return directId;
    }
    var className = String(node.className || "");
    var userIdMatch = className.match(/\buid([^\s]+)/);
    return userIdMatch && userIdMatch[1] ? String(userIdMatch[1]) : "";
}
function getPresenceSortRoomTopic(roomId) {
    var safeRoomId = normalizeRoomId(roomId);
    if (!safeRoomId) {
        return "";
    }
    var room = getroom(safeRoomId);
    if (room && room.topic) {
        return String(room.topic || "");
    }
    return safeRoomId;
}
function isPresenceRegisteredUser(user) {
    var idreg = String(user && user.idreg || "").trim();
    return idreg !== "" && idreg !== "0" && idreg !== "#0";
}
function getPresenceUserRank(user) {
    return parseInt((user && getpower(user.power).rank) || 0, 10) || 0;
}
function buildPresenceUserSortSnapshot(user, explicitId) {
    var safeId = String(explicitId || user && user.id || "");
    var stat = parseInt(user && user.stat, 10) || 0;
    var roomId = normalizeRoomId(user && user.roomid);
    var currentRoomId = normalizeRoomId(myroom);
    var offline = !user || user.s != null || user.offline === true || stat === 3;
    var group = 0;
    if (!offline) {
        if (roomId && currentRoomId && roomId === currentRoomId) {
            group = 30;
        } else if (roomId) {
            group = 20;
        } else {
            group = 10;
        }
    }
    return {
        id: safeId,
        group: group,
        rank: getPresenceUserRank(user),
        registered: isPresenceRegisteredUser(user) ? 1 : 0,
        roomTopic: group === 20 ? getPresenceSortRoomTopic(roomId) : "",
        topic: String(user && user.topic || ""),
        metaTs: Math.max(0, parseInt(user && user.meta_ts, 10) || 0)
    };
}
function getPresenceNodeSortSnapshot(node) {
    if (!node) {
        return buildPresenceUserSortSnapshot(null, "");
    }
    if (node.classList && node.classList.contains("ninr")) {
        return {
            id: "ninr",
            group: 25,
            rank: 0,
            registered: 0,
            roomTopic: "",
            topic: getUserSortTopic(node),
            metaTs: 0
        };
    }
    var safeId = getPresenceNodeUserId(node);
    var user = safeId ? getuser(safeId) : null;
    if (user) {
        return buildPresenceUserSortSnapshot(user, safeId);
    }
    return {
        id: getUserSortIdentity(node),
        group: 0,
        rank: parseInt(node.getAttribute("v") || 0, 10) || 0,
        registered: 0,
        roomTopic: "",
        topic: getUserSortTopic(node),
        metaTs: 0
    };
}
function buildPresenceNodeSortSignature(snapshot) {
    var sortSnapshot = snapshot || {};
    return [
        String(sortSnapshot.id || ""),
        String(sortSnapshot.group || 0),
        String(sortSnapshot.rank || 0),
        String(sortSnapshot.registered || 0),
        String(sortSnapshot.roomTopic || ""),
        String(sortSnapshot.topic || ""),
        String(sortSnapshot.metaTs || 0)
    ].join("^");
}
var _arCollator = (typeof Intl !== "undefined" && Intl.Collator) ? new Intl.Collator("ar") : null;
function comparePresenceUserNodes(a, b) {
    var as = a.snapshot || getPresenceNodeSortSnapshot(a);
    var bs = b.snapshot || getPresenceNodeSortSnapshot(b);
    if (as.group !== bs.group) {
        return bs.group - as.group;
    }
    if (as.rank !== bs.rank) {
        return bs.rank - as.rank;
    }
    if (as.registered !== bs.registered) {
        return bs.registered - as.registered;
    }
    if (as.roomTopic !== bs.roomTopic) {
        return _arCollator ? _arCollator.compare(String(as.roomTopic || ""), String(bs.roomTopic || "")) : String(as.roomTopic || "").localeCompare(String(bs.roomTopic || ""), "ar");
    }
    if (as.topic !== bs.topic) {
        return _arCollator ? _arCollator.compare(String(as.topic || ""), String(bs.topic || "")) : String(as.topic || "").localeCompare(String(bs.topic || ""), "ar");
    }
    if (as.metaTs !== bs.metaTs) {
        return bs.metaTs - as.metaTs;
    }
    return String(as.id || "").localeCompare(String(bs.id || ""));
}
function buildUsersSortSignature(nodesMap) {
    var parts = [];
    $("#users").find(".uzr").each(function () {
        var snapshot = (nodesMap && nodesMap.has(this)) ? nodesMap.get(this) : getPresenceNodeSortSnapshot(this);
        parts.push(buildPresenceNodeSortSignature(snapshot));
    });
    return parts.join("|");
}
function sortUsersListIfNeeded(forceSort) {
    var usersRoot = $("#users");
    if (!usersRoot.length) {
        return;
    }
    var usersMap = Object.create(null);
    for (var i = 0, len = users.length; i < len; i++) {
        var u = users[i];
        if (u && u.id) {
            usersMap[u.id] = u;
        }
    }
    var originalGetUser = window.getuser;
    window.getuser = function(uid) {
        return usersMap[uid] || null;
    };
    var nodes = usersRoot.find(".uzr").get();
    var nodeSnapshots = new Map();
    for (var j = 0; j < nodes.length; j++) {
        var node = nodes[j];
        nodeSnapshots.set(node, getPresenceNodeSortSnapshot(node));
    }
    var nextSignature = "";
    if (forceSort !== true) {
        nextSignature = buildUsersSortSignature(nodeSnapshots);
        if (nextSignature === lastUsersSortSignature) {
            window.getuser = originalGetUser;
            return;
        }
    }
    var mapped = nodes.map(function(node) {
        return { node: node, snapshot: nodeSnapshots.get(node) };
    });
    mapped.sort(comparePresenceUserNodes);
    var fragment = document.createDocumentFragment();
    for (var k = 0; k < mapped.length; k++) {
        fragment.appendChild(mapped[k].node);
    }
    usersRoot[0].appendChild(fragment);
    if (forceSort === true) {
        lastUsersSortSignature = buildUsersSortSignature(nodeSnapshots);
    } else {
        lastUsersSortSignature = nextSignature;
    }
    window.getuser = originalGetUser;
}
function updateusers() {
    if (needUpdate == false && needSort !== true) {
        return;
    }
    renderPendingPresenceUsersForVisiblePanel();
    flushDeferredPresenceUserCardUpdates();
    refreshInRoomMarkers();
    if (isUsersPanelVisiblyActive()) {
        sortUsersListIfNeeded(needSort === true);
    }
    $.each($.grep(users, function (e) {
        return e.s != null;
    }), function (i, e) {
        stealthit(e);
    });
}
function sendpm(d) {
    ensureAppSendPmLoaded().then(function () {
        if (sendpm !== window.__sendpmDeferredLoader) {
            sendpm(d);
        }
    }).catch(function () { });
}
function pmsg1() {
    ensureAppSendWallLoaded().then(function () {
        if (pmsg1 !== window.__pmsg1DeferredLoader) {
            pmsg1();
        }
    }).catch(function () { });
}
function sendstor(wfile) {
    ensureAppSendWallLoaded().then(function () {
        if (sendstor !== window.__sendstorDeferredLoader) {
            sendstor(wfile);
        }
    }).catch(function () { });
}
function pmsg() {
    ensureAppSendWallLoaded().then(function () {
        if (pmsg !== window.__pmsgDeferredLoader) {
            pmsg();
        }
    }).catch(function () { });
}
window.__sendpmDeferredLoader = sendpm;
window.__pmsg1DeferredLoader = pmsg1;
window.__sendstorDeferredLoader = sendstor;
window.__pmsgDeferredLoader = pmsg;
function noteRoomMessageAck(data) {
    ensureAppSendRoomLoaded().then(function () {
        if (noteRoomMessageAck !== window.__noteRoomMessageAckDeferredLoader) {
            noteRoomMessageAck(data);
        }
    }).catch(function () { });
}
window.__noteRoomMessageAckDeferredLoader = noteRoomMessageAck;
function noteRoomMessageRenderComplete(cid, meta) {
    ensureAppSendRoomLoaded().then(function () {
        if (noteRoomMessageRenderComplete !== window.__noteRoomMessageRenderCompleteDeferredLoader) {
            noteRoomMessageRenderComplete(cid, meta);
        }
    }).catch(function () { });
}
window.__noteRoomMessageRenderCompleteDeferredLoader = noteRoomMessageRenderComplete;
function Tsend() {
    ensureAppSendRoomLoaded().then(function () {
        if (Tsend !== window.__TsendDeferredLoader) {
            Tsend();
        }
    }).catch(function () { });
}
window.__TsendDeferredLoader = Tsend;
function getpower(n) {
    var pname = n;
    if (pname == "") {
        pname = "_";
    }
    if (powers[pname] != null) {
        return powers[pname];
    }
    for (var i = 0; i < powers.length; i++) {
        if (powers[i].name == n) {
            return powers[i];
        }
    }
    var p = JSON.parse(JSON.stringify(powers[0]));
    var pkeys = Object.keys(p);
    for (var i = 0; i < pkeys.length; i++) {
        switch (true) {
            case typeof p[pkeys[i]] == "number":
                p[pkeys[i]] = 0;
                break;
            case typeof p[pkeys[i]] == "string":
                p[pkeys[i]] = "";
                break;
            case typeof p[pkeys[i]] == "boolean":
                p[pkeys[i]] = false;
                break;
        }
    }
    return p;
}

function getico(u) {
    if (u.ico != null && u.ico != "" && u.ico.includes("sico")) {
        return u.ico;
    }
    var ico = "";
    ico = (getpower(u.power) || {
        ico: ""
    }).ico;
    if (ico != "") {
        ico = "sico/" + ico;
    }
    if (ico == "" && (u.ico || "") != "" && u.ico.includes("dro3")) {
        ico = u.ico;
    }
    return ico;
}
function getthem(u) {
    if (u.them != null && u.them != "" && u.them.includes("them")) {
        return u.them;
    }
    var them = "";
    them = (getpower(u.power) || {
        them: ""
    }).them;
    if (them != "") {
        them = "them/" + them;
    }
    if (them == "" && (u.them || "") != "" && u.them.includes("them")) {
        them = u.them;
    }
    return them;
}
function getcover(u) {
    if (u.cover != null && u.cover != "" && u.cover.includes("cover")) {
        return u.cover;
    }
    var cover = "";
    cover = (getpower(u.power) || {
        cover: ""
    }).cover;
    if (cover != "") {
        cover = "cover/" + cover;
    }
    if (cover == "" && (u.cover || "") != "" && u.cover.includes("cover")) {
        cover = u.cover;
    }
    return cover;
}
function stealthit(u) {
    if (ux[u.id] == null) {
        return;
    }
    var power2 = getpower(u.power);
    if (u.s && power2.rank > power.rank) {
        ux[u.id].addClass("hid");
    } else {
        ux[u.id].removeClass("hid");
    }
}
var uhtml = "*";
var rhtml = "*";
function rjoin(rid) {
    ensureAppRoomsLoaded().then(function () {
        if (typeof window.__appRealRoomJoin === "function") {
            window.__appRealRoomJoin(rid);
        }
    }).catch(function () { });
}
function rjoinAdmin(rid, pass) {
    ensureAppRoomsLoaded().then(function () {
        if (typeof window.__appRealRoomJoinAdmin === "function") {
            window.__appRealRoomJoinAdmin(rid, pass);
        }
    }).catch(function () { });
}
var umsg = "*";
var EMO_TOKEN_PATTERN = /(^| )(?:\u0641|ظپ)(\d{1,3})(?= |$|\n)/g;
var GIFT_TOKEN_PATTERN = /:g([0-9]{1,3}):/g;
var EMO_RENDER_CACHE_LIMIT = 400;
var emoRenderCache = Object.create(null);
var emoRenderCacheOrder = [];
var emoRenderCacheVersionToken = "";

function buildEmoRenderCacheVersionToken() {
    var emoCount = $.isArray(emos) ? emos.length : 0;
    var giftCount = $.isArray(giftsGit) ? giftsGit.length : 0;
    var firstEmo = emoCount ? String(emos[0] || "") : "";
    var lastEmo = emoCount ? String(emos[emoCount - 1] || "") : "";
    var firstGift = giftCount && giftsGit[0] && giftsGit[0].file ? String(giftsGit[0].file || "") : "";
    var lastGift = giftCount && giftsGit[giftCount - 1] && giftsGit[giftCount - 1].file ? String(giftsGit[giftCount - 1].file || "") : "";
    return [emoCount, firstEmo, lastEmo, giftCount, firstGift, lastGift].join("|");
}

function resetEmoRenderCache() {
    emoRenderCache = Object.create(null);
    emoRenderCacheOrder = [];
    emoRenderCacheVersionToken = buildEmoRenderCacheVersionToken();
}

function getCachedEmoRender(cacheKey) {
    if (!cacheKey || !Object.prototype.hasOwnProperty.call(emoRenderCache, cacheKey)) {
        return null;
    }
    return emoRenderCache[cacheKey];
}

function setCachedEmoRender(cacheKey, value) {
    if (!cacheKey) {
        return value;
    }
    if (!Object.prototype.hasOwnProperty.call(emoRenderCache, cacheKey)) {
        emoRenderCacheOrder.push(cacheKey);
        if (emoRenderCacheOrder.length > EMO_RENDER_CACHE_LIMIT) {
            var oldestCacheKey = emoRenderCacheOrder.shift();
            if (oldestCacheKey) {
                delete emoRenderCache[oldestCacheKey];
            }
        }
    }
    emoRenderCache[cacheKey] = value;
    return value;
}

function emo(data) {
    if (typeof data !== "string" || (data.indexOf("ف") === -1 && data.indexOf("ظپ") === -1 && data.indexOf(":g") === -1)) {
        return data;
    }

    var currentVersionToken = buildEmoRenderCacheVersionToken();
    if (currentVersionToken !== emoRenderCacheVersionToken) {
        resetEmoRenderCache();
        currentVersionToken = emoRenderCacheVersionToken;
    }

    var cacheKey = currentVersionToken + "::" + data;
    var cached = getCachedEmoRender(cacheKey);
    if (cached !== null) {
        return cached;
    }

    var rendered = data;
    if (rendered.indexOf("ف") !== -1 || rendered.indexOf("ظپ") !== -1) {
        var emojiReplaceCount = 0;
        rendered = rendered.replace(EMO_TOKEN_PATTERN, function (match, prefix, num) {
            if (emojiReplaceCount >= 5) {
                return match;
            }
            var inx = parseInt(num, 10) - 1;
            if (inx < 0 || inx >= emos.length) {
                return match;
            }
            emojiReplaceCount += 1;
            return prefix + '<img src="emo/' + emos[inx] + '" alt="\u0641' + num + '" title="\u0641' + num + '" class="emoi">';
        });
    }

    if (rendered.indexOf(":g") !== -1 && $.isArray(giftsGit) && giftsGit.length) {
        rendered = rendered.replace(GIFT_TOKEN_PATTERN, function (match, num) {
            var inx = parseInt(num, 10) - 1;
            if (inx < 0 || inx >= giftsGit.length) {
                return match;
            }
            var g = giftsGit[inx];
            if (!g || !g.file) {
                return match;
            }
            return '<img src="gifts_git/' + g.file + '" alt="' + match + '" title="' + match + '" class="emoi">';
        });
    }

    return setCachedEmoRender(cacheKey, rendered);
}
function updateTimes() {
    ensureAppLayoutLoaded().then(function () {
        if (typeof window.__appLayoutUpdateTimes === "function") {
            window.__appLayoutUpdateTimes();
        }
    }).catch(function () { });
}
function addstor(params) {
    ensureAppSocialLoaded().then(function () {
        if (addstor !== window.__addstorDeferredLoader) {
            addstor(params);
        }
    }).catch(function () { });
}
window.__addstorDeferredLoader = addstor;
function agoo(d) {
    var safeTs = parseInt(d, 10);
    if (!safeTs || !isFinite(safeTs)) {
        return "الآن";
    }
    var dd = new Date().getTime() - safeTs;
    var v = Math.abs(dd) / 1000;
    if (v < 59) {
        return "الآن";
    }
    v = v / 60;
    if (v < 59) {
        return parseInt(v) + "د";
    }
    v = v / 60;
    if (v < 24) {
        return parseInt(v) + "س";
    }
    v = v / 24;
    if (v < 30) {
        return parseInt(v) + "ي";
    }
    v = v / 30;
    return parseInt(v) + "\u0634";
}
function ytVidId(url) {
    var info = extractYoutubeInfo(url);
    if (!info || !info.id) {
        return [];
    }
    return [
        info.id.split("<").join("&#x3C;").split("'").join("").split('"').join("").split("&").join(""),
        info.matchedText
    ];
}
function getRoomFeedAutoscrollThresholdPx(options) {
    var customThreshold = parseInt(options && options.thresholdPx, 10);
    if (customThreshold >= 0) {
        return customThreshold;
    }
    return shouldUseMobileLightRoomRender()
        ? ROOM_FEED_AUTOSCROLL_MOBILE_THRESHOLD_PX
        : ROOM_FEED_AUTOSCROLL_THRESHOLD_PX;
}
function captureRoomFeedScrollState(feed, options) {
    if (!feed || !feed.length || !feed[0]) {
        return {
            shouldAutoScroll: true,
            distanceToLatest: 0,
            thresholdPx: getRoomFeedAutoscrollThresholdPx(options)
        };
    }
    var el = feed[0];
    var thresholdPx = getRoomFeedAutoscrollThresholdPx(options);
    var distanceToLatest = Math.max(0, el.scrollHeight - el.clientHeight - el.scrollTop);
    return {
        shouldAutoScroll: !!(options && options.force) || distanceToLatest <= thresholdPx || el.scrollHeight <= el.clientHeight + thresholdPx,
        distanceToLatest: distanceToLatest,
        thresholdPx: thresholdPx
    };
}
function scrollRoomFeedToLatest(feed, options) {
    options = options || {};
    if (!feed || !feed.length || !feed[0]) {
        return false;
    }
    var el = feed[0];
    var scrollState = options.preCapturedScrollState || captureRoomFeedScrollState(feed, options);
    if (!options.force && (!scrollState || scrollState.shouldAutoScroll !== true)) {
        return false;
    }
    var apply = function () {
        el.scrollTop = el.scrollHeight;
    };
    if (options.immediate) {
        apply();
        return true;
    }
    if (window.requestAnimationFrame) {
        window.requestAnimationFrame(apply);
    } else {
        apply();
    }
    return true;
}
function shouldUseKeyboardStableRoomScroll(options) {
    if (options && options.keyboardStable === true) {
        return true;
    }
    return isRoomInputFocused() && shouldUseMobileLightRoomRender();
}
function getReliableRoomScrollAttempts(options) {
    if (options && Array.isArray(options.attempts) && options.attempts.length) {
        return options.attempts;
    }
    return shouldUseKeyboardStableRoomScroll(options)
        ? [0, 16, 96]
        : [0, 16, 48, 120, 260, 520];
}
function forceRoomFeedToLatestReliable(feed, options) {
    options = options || {};
    if (!feed || !feed.length || !feed[0]) {
        return false;
    }
    var el = feed[0];
    var attempts = getReliableRoomScrollAttempts(options);
    var token = Date.now() + ":" + Math.random();
    el.__roomForceScrollToken = token;
    function apply() {
        if (el.__roomForceScrollToken !== token) {
            return;
        }
        el.scrollTop = el.scrollHeight;
        if (typeof resetRoomNewMessagesIndicator === "function") {
            resetRoomNewMessagesIndicator();
        }
    }
    for (var i = 0; i < attempts.length; i++) {
        (function (delay) {
            if (delay <= 0) {
                apply();
                if (window.requestAnimationFrame) {
                    window.requestAnimationFrame(apply);
                }
                return;
            }
            setTimeout(apply, delay);
        })(parseInt(attempts[i], 10) || 0);
    }
    var messageEl = options.messageEl && options.messageEl.jquery ? options.messageEl : $(options.messageEl || []);
    if (messageEl.length) {
        messageEl.find("img,video,iframe,audio").each(function () {
            $(this).one("load loadedmetadata loadeddata canplay", apply);
        });
    }
    return true;
}
function captureWallFeedScrollState(feed) {
    if (!feed || !feed.length || !feed[0]) {
        return {
            stickToTop: true,
            scrollTop: 0,
            scrollHeight: 0
        };
    }
    var el = feed[0];
    return {
        stickToTop: (el.scrollTop || 0) <= 12,
        scrollTop: el.scrollTop || 0,
        scrollHeight: el.scrollHeight || 0
    };
}
function keepWallFeedViewportStable(feed, options) {
    options = options || {};
    if (!feed || !feed.length || !feed[0]) {
        return false;
    }
    var el = feed[0];
    var scrollState = options.preCapturedScrollState || captureWallFeedScrollState(feed);
    var nextScrollHeight = el.scrollHeight || 0;
    if (scrollState.stickToTop) {
        el.scrollTop = 0;
        return true;
    }
    var delta = Math.max(0, nextScrollHeight - (scrollState.scrollHeight || 0));
    if (delta > 0) {
        el.scrollTop = (scrollState.scrollTop || 0) + delta;
    }
    return false;
}
function getRoomNewMessagesIndicator() {
    if (cachedRoomNewMessagesIndicator && cachedRoomNewMessagesIndicator.length && document.documentElement.contains(cachedRoomNewMessagesIndicator[0])) {
        return cachedRoomNewMessagesIndicator;
    }
    cachedRoomNewMessagesIndicator = $("#roomNewMessagesIndicator");
    return cachedRoomNewMessagesIndicator;
}
function getWallNewMessagesIndicator() {
    if (cachedWallNewMessagesIndicator && cachedWallNewMessagesIndicator.length && document.documentElement.contains(cachedWallNewMessagesIndicator[0])) {
        return cachedWallNewMessagesIndicator;
    }
    cachedWallNewMessagesIndicator = $("#wallNewMessagesIndicator");
    return cachedWallNewMessagesIndicator;
}
function formatRoomNewMessagesIndicatorText(count) {
    var safeCount = Math.max(0, parseInt(count, 10) || 0);
    if (safeCount <= 1) {
        return "يوجد رسالة جديدة";
    }
    if (safeCount > 99) {
        return "يوجد 99+ رسالة جديدة";
    }
    return "يوجد " + safeCount + " رسائل جديدة";
}
function formatWallNewMessagesIndicatorText(count) {
    var safeCount = Math.max(0, parseInt(count, 10) || 0);
    if (safeCount <= 1) {
        return "لديك رسالة جديدة في الحائط";
    }
    if (safeCount > 99) {
        return "لديك 99+ رسالة جديدة في الحائط";
    }
    return "لديك " + safeCount + " رسائل جديدة في الحائط";
}
function renderRoomNewMessagesIndicator() {
    var indicator = getRoomNewMessagesIndicator();
    if (!indicator.length) {
        return;
    }
    if (roomNewMessagesPendingCount <= 0) {
        indicator.hide();
        return;
    }
    indicator.find(".room-new-messages-text").text(formatRoomNewMessagesIndicatorText(roomNewMessagesPendingCount));
    indicator.css("display", "inline-flex");
}
function renderWallNewMessagesIndicator() {
    var indicator = getWallNewMessagesIndicator();
    if (!indicator.length) {
        return;
    }
    if (wallNewMessagesPendingCount <= 0) {
        indicator.hide();
        return;
    }
    indicator.find(".wall-new-messages-text").text(formatWallNewMessagesIndicatorText(wallNewMessagesPendingCount));
    indicator.css("display", "inline-flex");
}
function resetRoomNewMessagesIndicator() {
    roomNewMessagesPendingCount = 0;
    renderRoomNewMessagesIndicator();
}
function resetWallNewMessagesIndicator() {
    wallNewMessagesPendingCount = 0;
    renderWallNewMessagesIndicator();
}
function noteRoomNewMessagesWhileAway(delta) {
    var step = Math.max(1, parseInt(delta, 10) || 1);
    roomNewMessagesPendingCount = Math.min(999, roomNewMessagesPendingCount + step);
    renderRoomNewMessagesIndicator();
}
function noteWallNewMessagesWhileAway(delta) {
    var step = Math.max(1, parseInt(delta, 10) || 1);
    wallNewMessagesPendingCount = Math.min(999, wallNewMessagesPendingCount + step);
    renderWallNewMessagesIndicator();
}
function bindRoomNewMessagesUi() {
    if (roomNewMessagesUiBound) {
        return;
    }
    var indicator = getRoomNewMessagesIndicator();
    var feed = $("#d2");
    if (!indicator.length || !feed.length) {
        return;
    }
    roomNewMessagesUiBound = true;
    indicator.off("click.roomNewMessages").on("click.roomNewMessages", function () {
        if (typeof flushPausedRoomMessageBacklog === "function") {
            flushPausedRoomMessageBacklog();
        }
        scrollRoomFeedToLatest(feed, {
            immediate: true,
            force: true
        });
        resetRoomNewMessagesIndicator();
    });
    feed.off("scroll.roomNewMessages").on("scroll.roomNewMessages", function () {
        var scrollState = captureRoomFeedScrollState(feed);
        if (scrollState && scrollState.shouldAutoScroll) {
            resetRoomNewMessagesIndicator();
        }
    });
}
function bindWallNewMessagesUi() {
    if (wallNewMessagesUiBound) {
        return;
    }
    var indicator = getWallNewMessagesIndicator();
    var feed = $("#d2bc");
    if (!indicator.length || !feed.length) {
        return;
    }
    wallNewMessagesUiBound = true;
    indicator.off("click.wallNewMessages").on("click.wallNewMessages", function () {
        if (feed[0]) {
            feed[0].scrollTop = 0;
        }
        resetWallNewMessagesIndicator();
    });
    feed.off("scroll.wallNewMessages").on("scroll.wallNewMessages", function () {
        var scrollState = captureWallFeedScrollState(feed);
        if (scrollState && scrollState.stickToTop) {
            resetWallNewMessagesIndicator();
        }
    });
}
window.__appCaptureRoomFeedScrollState = captureRoomFeedScrollState;
window.__appCaptureWallFeedScrollState = captureWallFeedScrollState;
window.__appKeepWallFeedViewportStable = keepWallFeedViewportStable;
window.__appScrollRoomFeedToLatest = scrollRoomFeedToLatest;
var __activeInlineMediaSession = null;
var __lastWallFloatingViewportTraceAt = 0;
var __wallInlineMediaStageGap = 8;
var __wallMediaVisibilitySyncTimer = null;
var __lastTabTargetSelector = "";
function syncWallInlineMediaStageLayout() {
    var stage = getWallInlineMediaStageHost();
    var detachedHost = getWallDetachedMediaHost();
    var session = __activeInlineMediaSession;
    var usingDetachedStage = !!(session && session.triggerInsideWall && session.wallPortal && !session.wallSuspended);
    if (!stage.length) {
        return;
    }
    stage.toggleClass("is-active", !!(stage.children().length || usingDetachedStage));
    if (!detachedHost.length) {
        return;
    }
    if (!usingDetachedStage || !stage.hasClass("is-active")) {
        detachedHost.css({
            top: "",
            left: "",
            width: "",
            height: ""
        });
        return;
    }
    var rect = stage[0].getBoundingClientRect();
    detachedHost.css({
        top: Math.max(0, Math.round(rect.top)) + "px",
        left: Math.max(0, Math.round(rect.left)) + "px",
        width: Math.max(0, Math.round(rect.width)) + "px",
        height: Math.max(0, Math.round(rect.height)) + "px"
    });
}
function setWallInlineMediaRendering(active, options) {
    var wall = $("#wall");
    var opts = options || {};
    if (!wall.length) {
        return;
    }
    wall.toggleClass("wall-inline-media-active", !!active);
    wall.toggleClass("wall-inline-media-external-stage", !!(active && opts.externalStage));
    wall.toggleClass("video-active", !!active);
    syncWallInlineMediaStageLayout();
}
function shouldUseWallFloatingMedia(trigger, kind) {
    if (!trigger || !trigger.length || !trigger.closest("#wall").length) {
        return false;
    }
    if (kind !== "youtube" && kind !== "tiktok") {
        return false;
    }
    if (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) {
        return true;
    }
    return false;
}
function shouldUseWallHeaderMedia(trigger, kind) {
    return !!(trigger && trigger.length && trigger.closest("#wall").length && ["youtube", "video", "tiktok", "audio"].indexOf(String(kind || "").toLowerCase()) !== -1);
}
function shouldUseRoomHeaderMedia(trigger, kind) {
    var safeKind = String(kind || "").toLowerCase();
    return !!(
        trigger &&
        trigger.length &&
        trigger.closest("#room").length &&
        !trigger.closest("#wall").length &&
        ["youtube", "video"].indexOf(safeKind) !== -1
    );
}
function shouldDetachWallFloatingMedia(kind) {
    return false;
}
function getWallInlineMediaStageHost() {
    return $("#wall > .wall-inline-media-stage").first();
}
function getRoomInlineMediaStageHost() {
    var host = $("#room > .room-inline-media-stage").first();
    if (host.length) {
        return host;
    }
    var room = $("#room").first();
    if (!room.length) {
        return $();
    }
    host = $('<div class="room-inline-media-stage" aria-live="polite"></div>');
    var roomHeader = room.children("#roomHeader").first();
    if (roomHeader.length) {
        host.insertBefore(roomHeader);
    } else {
        room.prepend(host);
    }
    return host;
}
function getWallDetachedMediaHost() {
    var host = $("body > #wallDetachedMediaRoot").first();
    if (host.length) {
        return host;
    }
    $("#wallDetachedMediaRoot").filter(function () {
        return this.parentNode !== document.body;
    }).remove();
    host = $('<div id="wallDetachedMediaRoot" class="wall-panel-media-stage" aria-live="polite"></div>');
    $(document.body).append(host);
    return host;
}
function shouldUseDetachedWallMedia(trigger, kind) {
    if (!trigger || !trigger.length || !trigger.closest("#wall").length) {
        return false;
    }
    return String(kind || "").toLowerCase() === "youtube";
}
function isWallInputFocused() {
    var active = document.activeElement;
    return !!(active && active.closest && active.closest("#wall") && /^(INPUT|TEXTAREA)$/i.test(active.tagName));
}
function isWallTabVisible() {
    var wall = $("#wall");
    if (!wall.length || !wall.hasClass("active") || !wall.is(":visible")) {
        return false;
    }
    if (__lastTabTargetSelector && __lastTabTargetSelector !== "#wall") {
        return false;
    }
    var panel = wall.closest(".dpnl");
    if (panel.length && !panel.is(":visible")) {
        return false;
    }
    var wallNode = wall[0];
    if (!wallNode || !wallNode.getBoundingClientRect) {
        return false;
    }
    var rect = wallNode.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
}
function setWallMediaSessionSuspended(session, suspended) {
    if (!session || !session.triggerInsideWall) {
        return;
    }
    session.wallSuspended = !!suspended;
    if (session.hostEl) {
        $(session.hostEl).css({
            visibility: suspended ? "hidden" : "",
            opacity: suspended ? "0" : "",
            pointerEvents: suspended ? "none" : "",
            display: ""
        });
    }
    syncWallInlineMediaStageLayout();
}
function syncWallMediaSessionVisibility() {
    var session = __activeInlineMediaSession;
    if (!session || !session.triggerInsideWall) {
        return;
    }
    if (!isWallTabVisible()) {
        setWallMediaSessionSuspended(session, true);
        return;
    }
    if (session.wallSuspended) {
        setWallMediaSessionSuspended(session, false);
    }
    syncWallInlineMediaStageLayout();
}
function scheduleWallMediaSessionVisibilitySync() {
    // Re-run after tab switches because the wall stage can report zero size briefly.
    var delays = [0, 40, 120, 260, 420];
    if (__wallMediaVisibilitySyncTimer) {
        clearTimeout(__wallMediaVisibilitySyncTimer);
        __wallMediaVisibilitySyncTimer = null;
    }
    delays.forEach(function (delay, index) {
        if (index === 0) {
            syncWallMediaSessionVisibility();
            return;
        }
        __wallMediaVisibilitySyncTimer = setTimeout(function () {
            syncWallMediaSessionVisibility();
            if (index === delays.length - 1) {
                __wallMediaVisibilitySyncTimer = null;
            }
        }, delay);
    });
}
function syncWallFloatingMediaTypingState() {
    var session = __activeInlineMediaSession;
    var typing = isWallInputFocused();
    var shouldCompactWhileTyping = !!(session && session.wallFloating && session.kind !== "youtube");
    if (session && session.wallFloating && session.hostEl) {
        $(session.hostEl).toggleClass("is-typing", !!(typing && shouldCompactWhileTyping));
        if (session.kind === "youtube" && session.lastTypingState !== typing) {
            session.lastTypingState = typing;
            emitServerClientTrace("wall_youtube_typing_state", {
                typing: !!typing,
                wallFloating: true
            });
        }
    }
    $("#wall").toggleClass("wall-inline-media-typing", !!(typing && shouldCompactWhileTyping));
}
function closeInlineMediaSession(session, options) {
    var targetSession = session || __activeInlineMediaSession;
    var opts = options || {};
    if (!targetSession) {
        return;
    }
    if (targetSession.youtubeQualityTimer) {
        clearInterval(targetSession.youtubeQualityTimer);
        targetSession.youtubeQualityTimer = null;
    }
    if (targetSession.youtubePlayer && typeof targetSession.youtubePlayer.destroy === "function") {
        try {
            targetSession.youtubePlayer.destroy();
        } catch (playerDestroyErr) { }
    }
    if (targetSession.mediaEl) {
        try {
            if (typeof targetSession.mediaEl.pause === "function") {
                targetSession.mediaEl.pause();
            }
        } catch (pauseErr) { }
        try {
            if (targetSession.mediaEl.tagName === "IFRAME") {
                targetSession.mediaEl.src = "about:blank";
            } else {
                targetSession.mediaEl.removeAttribute("src");
                if (typeof targetSession.mediaEl.load === "function") {
                    targetSession.mediaEl.load();
                }
            }
        } catch (resetErr) { }
    }
    if (targetSession.hostEl && targetSession.hostEl.parentNode) {
        targetSession.hostEl.parentNode.removeChild(targetSession.hostEl);
    }
    if (opts.restoreTrigger && targetSession.triggerEl) {
        if (targetSession.wallPortal) {
            $(targetSession.triggerEl).removeClass("is-media-open");
        } else {
            $(targetSession.triggerEl).show();
        }
    }
    if (__activeInlineMediaSession === targetSession) {
        __activeInlineMediaSession = null;
    }
    if (targetSession && targetSession.kind === "youtube" && targetSession.triggerInsideWall) {
        emitServerClientTrace("wall_youtube_player_close", {
            wallFloating: !!targetSession.wallFloating,
            wallHeader: !!targetSession.wallHeader,
            detachedWallFloating: !!targetSession.detachedWallFloating,
            typing: !!targetSession.lastTypingState
        });
    }
    setWallInlineMediaRendering(false, {
        externalStage: !!(targetSession.wallHeader || targetSession.wallPortal)
    });
    syncWallFloatingMediaTypingState();
}
function createInlineMediaPlayerShell(kind, options) {
    var opts = options || {};
    var shell = $('<div class="inline-media-player inline-media-player--' + kind + '"></div>');
    var tools = $('<div class="inline-media-player__tools"></div>');
    var closeBtn = $('<button type="button" class="inline-media-player__close fa fa-times" title="إغلاق المشغل"></button>');
    var body = $('<div class="inline-media-player__body"></div>');
    if (opts.wallFloating) {
        shell.addClass("inline-media-player--wall-floating");
    }
    if (opts.wallHeader) {
        shell.addClass("inline-media-player--wall-head");
    }
    if (opts.roomHeader) {
        shell.addClass("inline-media-player--room-head");
    }
    if (opts.wallPortal) {
        shell.addClass("inline-media-player--wall-portal");
    }
    closeBtn.on("click", function () {
        var session = shell.data("inlineMediaSession");
        closeInlineMediaSession(session, {
            restoreTrigger: true
        });
    });
    tools.append(closeBtn);
    shell.append(tools).append(body);
    return {
        shell: shell,
        body: body
    };
}
function mountManagedInlineMedia(triggerEl, mediaEl, kind) {
    var trigger = $(triggerEl);
    var detachedWallPortal = shouldUseDetachedWallMedia(trigger, kind);
    var wallHeader = !detachedWallPortal && shouldUseWallHeaderMedia(trigger, kind);
    var roomHeader = !detachedWallPortal && !wallHeader && shouldUseRoomHeaderMedia(trigger, kind);
    var wallFloating = !detachedWallPortal && !wallHeader && !roomHeader && shouldUseWallFloatingMedia(trigger, kind);
    var detachedWallFloating = !detachedWallPortal && !!(wallFloating && shouldDetachWallFloatingMedia(kind));
    var built = createInlineMediaPlayerShell(kind, {
        wallFloating: wallFloating,
        wallHeader: wallHeader,
        roomHeader: roomHeader,
        wallPortal: detachedWallPortal
    });
    var mountHost = detachedWallPortal ? getWallDetachedMediaHost() : (wallHeader ? getWallInlineMediaStageHost() : (roomHeader ? getRoomInlineMediaStageHost() : (wallFloating ? (detachedWallFloating ? $(document.body) : $()) : $())));
    if (__activeInlineMediaSession) {
        closeInlineMediaSession(__activeInlineMediaSession, {
            restoreTrigger: true
        });
    }
    if (detachedWallFloating) {
        built.shell.addClass("inline-media-player--wall-detached");
    }
    built.body.append(mediaEl);
    if ((detachedWallPortal || wallHeader || roomHeader || wallFloating) && mountHost.length) {
        mountHost.append(built.shell);
    } else {
        built.shell.insertAfter(trigger);
    }
    if (detachedWallPortal) {
        trigger.addClass("is-media-open");
    } else {
        trigger.hide();
    }
    var session = {
        triggerEl: trigger[0],
        hostEl: built.shell[0],
        mediaEl: mediaEl,
        wallFloating: wallFloating,
        wallHeader: wallHeader,
        roomHeader: roomHeader,
        wallPortal: detachedWallPortal,
        detachedWallFloating: detachedWallFloating,
        kind: kind,
        triggerInsideWall: trigger.closest("#wall").length > 0,
        lastTypingState: false,
        wallSuspended: false,
        lowBandwidthMode: false,
        bufferingMarks: []
    };
    built.shell.data("inlineMediaSession", session);
    __activeInlineMediaSession = session;
    if (session.kind === "youtube") {
        setWallYoutubeAdaptiveLiteMode(false);
    }
    setWallInlineMediaRendering(trigger.closest("#wall").length > 0 && (!detachedWallFloating || wallHeader || detachedWallPortal), {
        externalStage: !!detachedWallPortal
    });
    if (session.kind === "youtube" && session.triggerInsideWall) {
        emitServerClientTrace("wall_youtube_player_open", {
            wallFloating: !!session.wallFloating,
            wallHeader: !!session.wallHeader,
            detachedWallFloating: !!session.detachedWallFloating,
            triggerTag: String((trigger[0] && trigger[0].tagName) || "").toLowerCase()
        });
        bindWallYoutubePlayerTrace(session);
    }
    syncWallFloatingMediaTypingState();
}
$(document).on("focusin focusout", "#wall input, #wall textarea", function () {
    setTimeout(syncWallFloatingMediaTypingState, 0);
});
$(document).on("click", '[data-toggle="tab"]', function () {
    __lastTabTargetSelector = String($(this).attr("data-target") || "").trim();
    scheduleWallMediaSessionVisibilitySync();
});
$(document).on("click", "#d2, .room-footer", function () {
    setTimeout(scheduleWallMediaSessionVisibilitySync, 0);
});
$(window).on("resize", function () {
    var session = __activeInlineMediaSession;
    var now = Date.now();
    scheduleWallMediaSessionVisibilitySync();
    if (!session || session.kind !== "youtube" || !session.wallFloating) {
        return;
    }
    if ((now - __lastWallFloatingViewportTraceAt) < 700) {
        return;
    }
    __lastWallFloatingViewportTraceAt = now;
    emitServerClientTrace("wall_youtube_window_resize", {
        wallFloating: true,
        detachedWallFloating: !!session.detachedWallFloating,
        typing: !!session.lastTypingState
    });
});
if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
    window.visualViewport.addEventListener("resize", function () {
        var session = __activeInlineMediaSession;
        var now = Date.now();
        scheduleWallMediaSessionVisibilitySync();
        if (!session || session.kind !== "youtube" || !session.wallFloating) {
            return;
        }
        if ((now - __lastWallFloatingViewportTraceAt) < 700) {
            return;
        }
        __lastWallFloatingViewportTraceAt = now;
        emitServerClientTrace("wall_youtube_viewport_resize", {
            wallFloating: true,
            detachedWallFloating: !!session.detachedWallFloating,
            typing: !!session.lastTypingState
        });
    });
}
function ytube(lnk, e) {
    var safeSrc = ensureYoutubeEmbedApiParams(lnk);
    var iframe = document.createElement("iframe");
    iframe.width = "95%";
    iframe.height = "200";
    iframe.style.maxWidth = "320px";
    iframe.loading = "eager";
    iframe.src = safeSrc;
    iframe.frameBorder = "0";
    iframe.allowFullscreen = true;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.addEventListener("load", function () {
        emitServerClientTrace("wall_youtube_iframe_load", {
            src: String(safeSrc || "").slice(0, 220)
        });
    });
    iframe.addEventListener("error", function () {
        emitServerClientTrace("wall_youtube_iframe_error", {
            src: String(safeSrc || "").slice(0, 220)
        });
    });
    mountManagedInlineMedia(e, iframe, "youtube");
}
function shouldPreferLiteYoutubeEmbed() {
    var width = 0;
    if (window.visualViewport && window.visualViewport.width) {
        width = Math.round(window.visualViewport.width);
    } else {
        width = Math.round(window.innerWidth || $(window).width() || 0);
    }
    return !!(width && width <= 768);
}
function buildOptimizedYoutubeEmbedUrl(videoId, options) {
    var params;
    var opts = options || {};
    if (!videoId) {
        return "";
    }
    params = [
        "rel=0",
        "modestbranding=1",
        "playsinline=1"
    ];
    if (opts.autoplay) {
        params.unshift("autoplay=1");
    }
    params.push("enablejsapi=1");
    params.push("origin=" + encodeURIComponent(location.origin));
    return "https://www.youtube.com/embed/" + videoId + "?" + params.join("&");
}
function createInlineYoutubeMessageCard(videoInfo) {
    if (!videoInfo || !videoInfo.id) {
        return $();
    }
    var isShort = !!videoInfo.isShort;
    var embedUrl = buildOptimizedYoutubeEmbedUrl(videoInfo.id, {
        autoplay: true
    });
    var thumbUrl = "https://img.youtube.com/vi/" + videoInfo.id + "/hqdefault.jpg";
    var button = $('<button type="button" class="inline-youtube-card btn"></button>');
    var meta = $('<span class="inline-youtube-card__meta"></span>');
    var thumbWrap = $('<span class="inline-youtube-card__thumb-wrap"></span>');
    var titleText = "";
    var rawText = String(videoInfo.raw || "").trim();
    var matchedText = String(videoInfo.matchedText || "").trim();
    if (rawText && matchedText && rawText !== matchedText) {
        titleText = rawText.replace(matchedText, "").replace(/\s+/g, " ").trim();
    }
    if (!titleText) {
        titleText = isShort ? "مقطع Shorts من يوتيوب" : "فيديو من يوتيوب";
    }
    button.attr("data-youtube-id", videoInfo.id);
    if (isShort) {
        button.addClass("inline-youtube-card--shorts");
    }
    button.attr("title", isShort ? "تشغيل الشورت أعلى الحائط" : "تشغيل الفيديو أعلى الحائط");
    meta.append(
        '<span class="inline-youtube-card__eyebrow' + (isShort ? ' is-shorts' : '') + '">' +
        (isShort ? '<span class="inline-youtube-card__shorts-icon" aria-hidden="true"></span>' : '') +
        (isShort ? 'YouTube Shorts' : 'YouTube') +
        '</span>'
    );
    meta.append($('<span class="inline-youtube-card__title"></span>').text(titleText));
    meta.append($('<span class="inline-youtube-card__hint"></span>').text(isShort ? "اضغط لتشغيل الشورت أعلى الحائط" : "اضغط لتشغيل الفيديو أعلى الحائط"));
    thumbWrap.append($('<img class="inline-youtube-card__thumb" alt="[YouTube]">').attr("src", thumbUrl));
    thumbWrap.append('<span class="inline-youtube-card__play fa fa-play"></span>');
    button.append(meta);
    button.append(thumbWrap);
    button.on("click", function () {
        ytube(embedUrl, this);
    });
    return button;
}
function extractTikTokInfo(value) {
    var raw = (value == null ? "" : String(value)).trim();
    if (!raw) {
        return null;
    }
    if (typeof gettext === "function") {
        raw = gettext($("<div>" + raw + "</div>")).trim();
    }
    raw = raw.replace(/<[^>]*>/g, "").trim();
    if (!raw) {
        return null;
    }
    var text = raw.replace(/["'<>]+/g, " ").trim();
    var urlMatch = text.match(/((?:https?:\/\/)?(?:www\.|m\.|vm\.|vt\.)?tiktok\.com\/[^\s]+)/i);
    var matchedText = urlMatch ? urlMatch[1] : text;
    var safeRaw = matchedText.replace(/[)\],.!?]+$/g, "").trim();
    if (!safeRaw) {
        return null;
    }
    var normalizedUrl = safeRaw;
    if (!/^https?:\/\//i.test(normalizedUrl) && /^(?:www\.|m\.|vm\.|vt\.)?tiktok\.com\//i.test(normalizedUrl)) {
        normalizedUrl = "https://" + normalizedUrl.replace(/^\/+/, "");
    }
    var videoId = "";
    var handle = "";
    var hostName = "";
    var isShortLink = false;
    try {
        if (/^https?:\/\//i.test(normalizedUrl)) {
            var parsedUrl = new URL(normalizedUrl);
            var host = parsedUrl.hostname.toLowerCase().replace(/^www\./, "");
            hostName = host;
            var pathParts = parsedUrl.pathname.split("/").filter(Boolean);
            if (host === "tiktok.com" || host === "m.tiktok.com") {
                if (pathParts[0] && /^@/.test(pathParts[0]) && pathParts[1] === "video") {
                    handle = pathParts[0];
                    videoId = pathParts[2] || "";
                } else if (pathParts[0] === "v") {
                    videoId = pathParts[1] || "";
                } else if (pathParts[0] === "embed" && pathParts[1] === "v2") {
                    videoId = pathParts[2] || "";
                }
            } else if (host === "vm.tiktok.com" || host === "vt.tiktok.com") {
                isShortLink = true;
            }
        }
    } catch (e) { }
    if (!videoId) {
        var fallbackIdMatch = text.match(/tiktok\.com\/(?:@[^\/]+\/video\/|v\/|embed\/v2\/)(\d{8,24})/i);
        if (fallbackIdMatch) {
            videoId = fallbackIdMatch[1];
        }
    }
    videoId = String(videoId || "").replace(/[^\d]/g, "");
    return {
        raw: text,
        url: normalizedUrl,
        id: videoId,
        matchedText: safeRaw,
        handle: handle,
        host: hostName,
        isShortLink: isShortLink
    };
}
function buildInlineTikTokKey(videoInfo) {
    if (!videoInfo) {
        return "";
    }
    if (videoInfo.id) {
        return "id-" + String(videoInfo.id);
    }
    return "url-" + String(videoInfo.url || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 120);
}
function buildTikTokEmbedUrl(videoInfo) {
    if (!videoInfo || !videoInfo.id) {
        return "";
    }
    return "https://www.tiktok.com/embed/v2/" + videoInfo.id;
}
var pendingTikTokInlineResolutions = Object.create(null);
var tikTokInlineResolveSeq = 0;
function requestTikTokInlineResolution(videoInfo, triggerEl) {
    if (!videoInfo || !videoInfo.url) {
        return false;
    }
    var trigger = $(triggerEl);
    var requestId = "tt_" + Date.now().toString(36) + "_" + (++tikTokInlineResolveSeq);
    pendingTikTokInlineResolutions[requestId] = {
        triggerEl: trigger && trigger.length ? trigger[0] : null,
        videoInfo: Object.assign({}, videoInfo)
    };
    if (trigger && trigger.length) {
        trigger.attr("data-tiktok-resolving", "1").css("opacity", "0.75");
    }
    send("resolve_tiktok", {
        url: videoInfo.url,
        requestId: requestId
    });
    return true;
}
function handleTikTokResolveResult(data) {
    var payload = data && typeof data === "object" ? data : {};
    var requestId = String(payload.requestId || "").trim();
    if (!requestId || !pendingTikTokInlineResolutions[requestId]) {
        return;
    }
    var pending = pendingTikTokInlineResolutions[requestId];
    delete pendingTikTokInlineResolutions[requestId];
    var trigger = pending && pending.triggerEl ? $(pending.triggerEl) : $();
    if (trigger.length) {
        trigger.removeAttr("data-tiktok-resolving").css("opacity", "");
    }
    var result = payload.result && typeof payload.result === "object" ? payload.result : null;
    var merged = Object.assign({}, pending.videoInfo || {}, result || {});
    if (merged && merged.id && pending && pending.triggerEl) {
        tiktokInline(merged, pending.triggerEl);
        return;
    }
    if (merged && merged.url) {
        window.open(merged.url, "_blank", "noopener");
    }
}
window.__handleTikTokResolveResult = handleTikTokResolveResult;
function tiktokInline(videoInfo, e) {
    if (!videoInfo) {
        return;
    }
    var embedUrl = buildTikTokEmbedUrl(videoInfo);
    if (!embedUrl) {
        if (videoInfo.url && requestTikTokInlineResolution(videoInfo, e)) {
            return;
        }
        if (videoInfo.url) {
            window.open(videoInfo.url, "_blank", "noopener");
        }
        return;
    }
    var iframe = document.createElement("iframe");
    iframe.width = "100%";
    iframe.height = "620";
    iframe.style.width = "100%";
    iframe.style.maxWidth = "360px";
    iframe.style.height = "620px";
    iframe.style.border = "0";
    iframe.style.background = "#fff";
    iframe.loading = "eager";
    iframe.src = embedUrl;
    iframe.frameBorder = "0";
    iframe.allowFullscreen = true;
    iframe.allow = "autoplay; fullscreen";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    mountManagedInlineMedia(e, iframe, "tiktok");
}
function createInlineTikTokMessageCard(videoInfo) {
    if (!videoInfo || (!videoInfo.id && !videoInfo.url)) {
        return $();
    }
    var button = $('<button type="button" class="inline-youtube-card inline-tiktok-card btn"></button>');
    var handleText = String(videoInfo.handle || "").trim();
    button.attr("data-tiktok-key", buildInlineTikTokKey(videoInfo));
    button.attr("title", videoInfo.id ? "تشغيل فيديو TikTok داخل الشات" : "فتح رابط TikTok");
    button.append('<span class="inline-youtube-card__brand inline-tiktok-card__brand"><i class="fa fa-music"></i><span>TikTok</span></span>');
    button.append($('<span class="inline-tiktok-card__thumb"></span>').text(handleText || (videoInfo.isShortLink ? "رابط مختصر" : "تشغيل")));
    button.on("click", function () {
        tiktokInline(videoInfo, this);
    });
    return button;
}
function getLinkPathnameParts(value) {
    var raw = String(value || "").trim();
    var normalized = raw;
    if (!normalized) {
        return {
            path: "",
            ext: ""
        };
    }
    try {
        if (/^https?:\/\//i.test(normalized)) {
            normalized = new URL(normalized, window.location.origin).pathname || "";
        } else {
            normalized = new URL(normalized, window.location.origin).pathname || normalized;
        }
    } catch (e) {
        normalized = normalized.split("#")[0].split("?")[0];
    }
    var ext = normalized.split(".").pop().toLowerCase();
    if (ext === normalized.toLowerCase()) {
        ext = "";
    }
    return {
        path: normalized,
        ext: ext
    };
}
function isLocalUploadedMediaLink(value) {
    var raw = String(value || "").trim();
    var parts = getLinkPathnameParts(raw);
    var path = String(parts.path || "");
    if (!path) {
        return false;
    }
    return /(?:^|\/)(?:uploads?|upl)(?:\/|$)/i.test(path) || (!/^https?:\/\//i.test(raw) && /^\/?(?:uploads?|upl)\//i.test(path));
}
function isYoutubeLinkCandidate(value) {
    var raw = String(value || "").trim();
    return /(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/|youtu\.be\/)/i.test(raw);
}
function isTikTokLinkCandidate(value) {
    var raw = String(value || "").trim();
    return /(?:https?:\/\/)?(?:www\.|m\.|vm\.|vt\.)?tiktok\.com\//i.test(raw);
}
function extractLooseYoutubeInfo(value) {
    var raw = String(value || "");
    if (!raw) {
        return null;
    }
    var match = raw.match(/(?:youtube\.com\/shorts\/|youtube\.com\/embed\/|youtube\.com\/watch\?(?:[^\s"'<>]*?&)?v=|youtu\.be\/|img\.youtube\.com\/vi\/)([A-Za-z0-9_-]{11})/i);
    if (!match || !match[1]) {
        return null;
    }
    return {
        id: match[1],
        url: "https://youtu.be/" + match[1],
        isShort: /youtube\.com\/shorts\//i.test(raw)
    };
}
function filteredArray(arr, key, value) {
    const newArray = [];
    for (i = 0, l = arr.length; i < l; i++) {
        if (arr[i][key] == value) {
            newArray.push(arr[i]);
        }
    }
    return newArray;
}
function norpl() {
    const reply = $(".isreply");
    reply.html("");
    reply.css("display", "none");
    fixSize();
    isreplydone = null;
}
function normalizeRoomReplyPayload(data) {
    var source = data && typeof data === "object" ? data : {};
    var topic = String(source.topic || "").trim();
    var msg = String(source.msg || "").trim();
    if (typeof gettext === "function") {
        topic = gettext($("<div>" + topic + "</div>")).trim();
        msg = gettext($("<div>" + msg + "</div>")).trim();
    }
    topic = topic.slice(0, 80);
    msg = msg.replace(/\s+/g, " ").slice(0, 180);
    return {
        id: String(source.id || ""),
        topic: topic || "رسالة",
        msg: msg
    };
}
function buildRoomComposerReplyPreview(data) {
    var replyData = normalizeRoomReplyPayload(data);
    return '<div class="room-composer-reply-card">' +
        '<button type="button" onclick="norpl();return false;" class="room-composer-reply-card__close fa fa-close" title="إلغاء الرد"></button>' +
        '<div class="room-composer-reply-card__body">' +
        '<div class="room-composer-reply-card__title"><i class="fa fa-reply"></i><span>رد على ' + escapeHtml(replyData.topic) + '</span></div>' +
        '<div class="room-composer-reply-card__text">' + escapeHtml(replyData.msg || "") + '</div>' +
        '</div>' +
        '</div>';
}
function normalizeRoomMentionName(value) {
    var name = String(value || "").trim();
    // Lightweight text cleaning without DOM creation (performance critical)
    name = name.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x3C;/g, "<").replace(/&#x3E;/g, ">").trim();
    return name.replace(/\s+/g, " ").slice(0, 80);
}
// --- Cached Mention Users System ---
var _mentionUsersCache = null;
var _mentionUsersCacheRoomId = null;
var _mentionUsersCacheUsersLen = -1;
var _mentionUsersCacheTimestamp = 0;
var MENTION_CACHE_TTL_MS = 2000; // refresh every 2s max

function invalidateRoomMentionUsersCache() {
    _mentionUsersCache = null;
}

function getRoomMentionUsers() {
    var roomId = typeof myroom !== "undefined" ? String(myroom || "") : "";
    var usersLen = (typeof users !== "undefined" && Array.isArray(users)) ? users.length : 0;
    var now = Date.now();
    // Return cached list if still valid
    if (_mentionUsersCache && _mentionUsersCacheRoomId === roomId &&
        _mentionUsersCacheUsersLen === usersLen &&
        (now - _mentionUsersCacheTimestamp) < MENTION_CACHE_TTL_MS) {
        return _mentionUsersCache;
    }
    var list = [];
    var seen = Object.create(null);
    if (!usersLen) {
        _mentionUsersCache = list;
        _mentionUsersCacheRoomId = roomId;
        _mentionUsersCacheUsersLen = usersLen;
        _mentionUsersCacheTimestamp = now;
        return list;
    }
    for (var i = 0, len = users.length; i < len; i++) {
        var user = users[i];
        if (!user) {
            continue;
        }
        if (roomId && String(user.idroom || "") !== roomId) {
            continue;
        }
        if (typeof myid !== "undefined" && String(user.id || "") === String(myid || "")) {
            continue;
        }
        var name = normalizeRoomMentionName(user.topic || user.username || "");
        if (!name || seen[name]) {
            continue;
        }
        seen[name] = true;
        list.push({
            id: user.id || "",
            name: name,
            pic: user.pic || ""
        });
    }
    list.sort(function (a, b) {
        return _arCollator ? _arCollator.compare(a.name, b.name) : a.name.localeCompare(b.name, "ar");
    });
    _mentionUsersCache = list;
    _mentionUsersCacheRoomId = roomId;
    _mentionUsersCacheUsersLen = usersLen;
    _mentionUsersCacheTimestamp = now;
    return list;
}
function ensureRoomMentionSuggestionsBox() {
    var box = $("#roomMentionSuggestions");
    if (box.length) {
        return box;
    }
    box = $('<div id="roomMentionSuggestions" class="room-mention-suggestions" style="display:none;"></div>');
    var reply = $(".isreply").first();
    if (reply.length) {
        box.insertAfter(reply);
    } else {
        box.insertBefore(".room-footer");
    }
    return box;
}
function getRoomMentionTokenInfo(inputEl) {
    var value = String(inputEl && inputEl.value || "");
    var caret = inputEl && typeof inputEl.selectionStart === "number" ? inputEl.selectionStart : value.length;
    var beforeCaret = value.slice(0, caret);
    var match = beforeCaret.match(/(^|\s)@([^\s@]*)$/);
    if (!match) {
        return null;
    }
    return {
        start: caret - match[2].length - 1,
        end: caret,
        query: normalizeRoomMentionName(match[2])
    };
}
function hideRoomMentionSuggestions() {
    $("#roomMentionSuggestions").hide().empty().removeAttr("data-active-index");
}
function chooseRoomMentionSuggestion(name) {
    var input = $("#tbox");
    if (!input.length) {
        return false;
    }
    var el = input[0];
    var token = getRoomMentionTokenInfo(el);
    var mentionName = normalizeRoomMentionName(name);
    if (!token || !mentionName) {
        return addRoomMentionToComposer(mentionName);
    }
    var value = String(el.value || "");
    var replacement = "@" + mentionName + " ";
    var nextValue = value.slice(0, token.start) + replacement + value.slice(token.end);
    el.value = nextValue;
    var caret = token.start + replacement.length;
    try {
        el.focus();
        if (typeof el.setSelectionRange === "function") {
            el.setSelectionRange(caret, caret);
        }
    } catch (e) { }
    hideRoomMentionSuggestions();
    return false;
}
function updateRoomMentionSuggestions() {
    var inputEl = document.getElementById("tbox");
    if (!inputEl) {
        hideRoomMentionSuggestions();
        return;
    }
    var token = getRoomMentionTokenInfo(inputEl);
    if (!token) {
        hideRoomMentionSuggestions();
        return;
    }
    var query = token.query.toLowerCase();
    var allUsers = getRoomMentionUsers();
    var matches = [];
    for (var i = 0, len = allUsers.length; i < len && matches.length < 8; i++) {
        if (!query || allUsers[i].name.toLowerCase().indexOf(query) !== -1) {
            matches.push(allUsers[i]);
        }
    }
    var box = ensureRoomMentionSuggestionsBox();
    if (!matches.length) {
        hideRoomMentionSuggestions();
        return;
    }
    // Build all items in a DocumentFragment to minimize reflows
    var fragment = document.createDocumentFragment();
    for (var j = 0; j < matches.length; j++) {
        var user = matches[j];
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "room-mention-suggestions__item" + (j === 0 ? " is-active" : "");
        btn.setAttribute("data-index", String(j));
        btn.setAttribute("data-name", user.name);
        btn.innerHTML = '<span class="room-mention-suggestions__avatar" style="background-image:url(\'' + removegifpic(user.pic || "") + '\')"></span>' +
            '<span class="room-mention-suggestions__name">@' + escapeHtml(user.name) + '</span>';
        btn.addEventListener("mousedown", function (event) {
            event.preventDefault();
            chooseRoomMentionSuggestion(this.getAttribute("data-name"));
        });
        fragment.appendChild(btn);
    }
    box[0].innerHTML = "";
    box[0].appendChild(fragment);
    box.attr("data-active-index", "0");
    box.show();
}
function moveRoomMentionSuggestion(step) {
    var box = $("#roomMentionSuggestions:visible");
    if (!box.length) {
        return false;
    }
    var items = box.children(".room-mention-suggestions__item");
    if (!items.length) {
        return false;
    }
    var current = parseInt(box.attr("data-active-index"), 10) || 0;
    var next = current + step;
    if (next < 0) {
        next = items.length - 1;
    } else if (next >= items.length) {
        next = 0;
    }
    box.attr("data-active-index", String(next));
    items.removeClass("is-active").eq(next).addClass("is-active");
    return true;
}
function pickActiveRoomMentionSuggestion() {
    var box = $("#roomMentionSuggestions:visible");
    if (!box.length) {
        return false;
    }
    var index = parseInt(box.attr("data-active-index"), 10) || 0;
    var item = box.children(".room-mention-suggestions__item").eq(index);
    if (!item.length) {
        return false;
    }
    return chooseRoomMentionSuggestion(item.attr("data-name"));
}
function addRoomMentionToComposer(name) {
    var mentionName = normalizeRoomMentionName(name);
    if (!mentionName) {
        return false;
    }
    var input = $("#tbox");
    if (!input.length) {
        return false;
    }
    var token = "@" + mentionName;
    var current = String(input.val() || "");
    var needsSpaceBefore = current && !/\s$/.test(current);
    var nextValue = current + (needsSpaceBefore ? " " : "") + token + " ";
    input.val(nextValue);
    try {
        input.focus();
        var el = input[0];
        if (el && typeof el.setSelectionRange === "function") {
            el.setSelectionRange(nextValue.length, nextValue.length);
        }
    } catch (e) { }
    return false;
}
function insertRoomMentionFromMessage(node) {
    var target = $(node);
    var name = target.attr("data-mention-topic") || target.text();
    return addRoomMentionToComposer(name);
}
// Debounced mention suggestions - prevents expensive user list processing on every keystroke
var _mentionInputDebounceTimer = 0;
function debouncedUpdateRoomMentionSuggestions() {
    if (_mentionInputDebounceTimer) {
        clearTimeout(_mentionInputDebounceTimer);
    }
    _mentionInputDebounceTimer = setTimeout(function () {
        _mentionInputDebounceTimer = 0;
        updateRoomMentionSuggestions();
    }, 150);
}
$(document)
    .on("input", "#tbox", debouncedUpdateRoomMentionSuggestions)
    .on("focus", "#tbox", updateRoomMentionSuggestions)
    .on("keydown", "#tbox", function (event) {
        if (!$("#roomMentionSuggestions:visible").length) {
            return;
        }
        if (event.key === "ArrowDown") {
            event.preventDefault();
            moveRoomMentionSuggestion(1);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            moveRoomMentionSuggestion(-1);
        } else if (event.key === "Enter") {
            event.preventDefault();
            pickActiveRoomMentionSuggestion();
        } else if (event.key === "Escape") {
            hideRoomMentionSuggestions();
        }
    })
    .on("blur", "#tbox", function () {
        setTimeout(hideRoomMentionSuggestions, 160);
    });
function replaymsg(data) {
    var replyData = normalizeRoomReplyPayload(data);
    if (!replyData.msg) {
        return;
    }
    isreplydone = replyData;
    const reply = $(".isreply");
    reply.css("display", "block");
    reply.html(buildRoomComposerReplyPreview(replyData));
    fixSize();
    try {
        $("#tbox").focus();
    } catch (e) { }
}
function StartLove() {
    var love = setInterval(function () {
        var r_num = Math.floor(Math.random() * 40) + 1;
        var r_size = Math.floor(Math.random() * 65) + 10;
        var r_left = Math.floor(Math.random() * 60) + 1;
        var r_bg = Math.floor(Math.random() * 25) + 100;
        var r_time = Math.floor(Math.random() * 5) + 5;
        $("#d2").append("<div class='heart' style='width:" +
            r_size +
            "px;height:" +
            r_size +
            "px;left:" +
            r_left +
            "%;background:rgba(255," +
            (r_bg - 25) +
            "," +
            r_bg +
            ",1);-webkit-animation:love " +
            r_time +
            "s ease;-moz-animation:love " +
            r_time +
            "s ease;-ms-animation:love " +
            r_time +
            "s ease;animation:love " +
            r_time +
            "s ease'></div>");
        $("#d2").append("<div class='heart' style='width:" +
            (r_size - 10) +
            "px;height:" +
            (r_size - 10) +
            "px;left:" +
            (r_left + r_num) +
            "%;background:rgba(255," +
            (r_bg - 25) +
            "," +
            (r_bg + 25) +
            ",1);-webkit-animation:love " +
            (r_time + 5) +
            "s ease;-moz-animation:love " +
            (r_time + 5) +
            "s ease;-ms-animation:love " +
            (r_time + 5) +
            "s ease;animation:love " +
            (r_time + 5) +
            "s ease'></div>");
        $(".heart").each(function () {
            var top = $(this).css("top").replace(/[^-\d\.]/g, "");
            var width = $(this).css("width").replace(/[^-\d\.]/g, "");
            if (top <= -100 || width >= 150) {
                $(this).detach();
            }
        });
    }, 500);
    setTimeout(function () {
        $("#d2").find(".heart").remove();
        clearInterval(love);
    }, 5000);
}
var msglist = [];
var msglistById = Object.create(null);
function normalizeRoomMessageMetaId(mi) {
    return String(mi == null ? "" : mi).trim();
}
function getRoomMessageMeta(mi) {
    var safeMi = normalizeRoomMessageMetaId(mi);
    if (!safeMi) {
        return null;
    }
    return msglistById[safeMi] || null;
}
function ensureRoomMessageMeta(mi) {
    var safeMi = normalizeRoomMessageMetaId(mi);
    if (!safeMi) {
        return null;
    }
    if (msglistById[safeMi]) {
        return msglistById[safeMi];
    }
    var entry = {
        mi: safeMi,
        like: [],
        likeIndex: Object.create(null)
    };
    msglistById[safeMi] = entry;
    msglist.push(entry);
    return entry;
}
function removeRoomMessageMeta(mi) {
    var safeMi = normalizeRoomMessageMetaId(mi);
    if (!safeMi || !msglistById[safeMi]) {
        return;
    }
    delete msglistById[safeMi];
    msglist = msglist.filter(function (entry) {
        return String(entry && entry.mi || "") !== safeMi;
    });
}
function addRoomMessageLike(mi, userId) {
    var safeMi = normalizeRoomMessageMetaId(mi);
    var entry = getRoomMessageMeta(safeMi);
    var safeUserId = String(userId == null ? "" : userId);
    if (!entry) {
        if (!$(".mi" + safeMi).length) {
            return null;
        }
        entry = ensureRoomMessageMeta(safeMi);
    }
    if (!entry) {
        return null;
    }
    if (safeUserId && !entry.likeIndex[safeUserId]) {
        entry.likeIndex[safeUserId] = true;
        entry.like.push(userId);
    }
    return entry;
}
function removeRoomMessageMetaForElements(elements) {
    if (!elements || !elements.length) {
        return;
    }
    elements.each(function () {
        var mi = "";
        try {
            mi = normalizeRoomMessageMetaId(this.getAttribute("data-mi"));
        } catch (e) {
            mi = "";
        }
        if (!mi) {
            var className = String(this.className || "");
            var match = className.match(/\bmi([^\s]+)/);
            if (match && match[1]) {
                mi = normalizeRoomMessageMetaId(match[1]);
            }
        }
        if (mi) {
            removeRoomMessageMeta(mi);
        }
    });
}
function ensureInlineImagePreviewModal() {
    var modal = $("#inlineImagePreviewModal");
    if (modal.length) {
        return modal;
    }
    modal = $(
        '<div class="modal" id="inlineImagePreviewModal" role="dialog" style="z-index:100120 !important;">' +
        '<div class="modal-dialog inline-image-preview-modal__dialog">' +
        '<div class="modal-content inline-image-preview-modal__content">' +
        '<div class="modal-header inline-image-preview-modal__header">' +
        '<label class="modal-title">معاينة الصورة</label>' +
        '<div class="inline-image-preview-modal__header-actions">' +
        '<a class="btn btn-primary inline-image-preview-modal__download" href="#" download target="_blank" rel="noopener" title="تحميل الصورة" aria-label="تحميل الصورة"><i class="fa fa-download"></i></a>' +
        '<button type="button" class="inline-image-preview-modal__close" data-dismiss="modal" aria-label="إغلاق"><i class="fa fa-times"></i></button>' +
        '</div>' +
        '</div>' +
        '<div class="modal-body inline-image-preview-modal__body">' +
        '<img class="inline-image-preview-modal__image" src="" alt="معاينة الصورة" />' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>'
    );
    $("body").append(modal);
    return modal;
}
function openInlineImagePreviewModal(src) {
    var safeSrc = String(src || "").trim();
    if (!safeSrc) {
        return;
    }
    var modal = ensureInlineImagePreviewModal();
    modal.find(".inline-image-preview-modal__image").attr("src", safeSrc);
    modal.find(".inline-image-preview-modal__download").attr({
        href: safeSrc,
        download: safeSrc.split("/").pop().split("?")[0] || "image"
    });
    modal.modal("show");
}
function createInlineImagePreviewCard(src) {
    var safeSrc = String(src || "").trim();
    if (!safeSrc) {
        return $();
    }
    var card = $('<div class="inline-image-preview-card"></div>');
    var imageButton = $('<button type="button" class="inline-image-preview-card__image-btn" title="عرض الصورة بحجم أكبر"></button>');
    var image = $('<img class="inline-image-preview-card__image fitimg" alt="معاينة الصورة" />').attr("src", safeSrc);
    var actions = $('<div class="inline-image-preview-card__actions"></div>');
    var downloadLink = $('<a class="btn btn-primary inline-image-preview-card__download" target="_blank" rel="noopener" title="تحميل الصورة" aria-label="تحميل الصورة"><i class="fa fa-download"></i></a>');
    imageButton.append(image).on("click", function () {
        openInlineImagePreviewModal(safeSrc);
    });
    downloadLink.attr({
        href: safeSrc,
        download: safeSrc.split("/").pop().split("?")[0] || "image"
    });
    actions.append(downloadLink);
    card.append(imageButton).append(actions);
    return card;
}
function createInlineLocalMediaCard(kind, src) {
    var safeKind = String(kind || "").trim().toLowerCase();
    var safeSrc = String(src || "").trim();
    if (!safeSrc) {
        return $();
    }
    var titleMap = {
        image: "صورة",
        video: "فيديو",
        audio: "صوت"
    };
    var hintMap = {
        image: "اضغط لعرض الصورة",
        video: "اضغط لتشغيل الفيديو",
        audio: "اضغط لتشغيل المقطع"
    };
    var iconMap = {
        image: "fa-image",
        video: "fa-play",
        audio: "fa-volume-up"
    };
    var card = $('<button type="button" class="inline-local-media-card inline-local-media-card--' + safeKind + ' btn"></button>');
    var preview = $('<span class="inline-local-media-card__preview"></span>');
    var meta = $('<span class="inline-local-media-card__meta"></span>');
    var fileName = safeSrc.split("/").pop().split("?")[0] || titleMap[safeKind] || "ملف";
    var action = $('<span class="inline-local-media-card__action"><i class="fa ' + (iconMap[safeKind] || "fa-file") + '"></i></span>');
    if (safeKind === "image") {
        preview.append($('<img class="inline-local-media-card__image fitimg" alt="">').attr("src", safeSrc));
    } else if (safeKind === "video") {
        preview.append('<span class="inline-local-media-card__video-bg"></span>');
        preview.append('<span class="inline-local-media-card__video-icon fa fa-play-circle"></span>');
    } else {
        preview.append('<span class="inline-local-media-card__audio-bg"></span>');
        preview.append('<span class="inline-local-media-card__audio-icon fa fa-music"></span>');
    }
    meta.append($('<span class="inline-local-media-card__title"></span>').text(titleMap[safeKind] || "ملف"));
    meta.append($('<span class="inline-local-media-card__name"></span>').text(fileName));
    meta.append($('<span class="inline-local-media-card__hint"></span>').text(hintMap[safeKind] || "اضغط للفتح"));
    card.append(preview).append(meta).append(action);
    return card;
}
function enhanceMessageMediaLinks(msg) {
    var msgBody = msg.find(".u-msg").first();
    var cleanupHost = msgBody.length ? msgBody : msg;
    var brokenYoutubeTextPattern = /(?:^|[\s"'<>])(clas|class|targe|target|onclick)(?:[\s"'<>]|$)|youtube\.com\/embed|img\.youtube\.com/i;
    function replaceBareLocalUploadUrlsWithAnchors(host) {
        var root = host && host.length ? host[0] : null;
        if (!root) {
            return;
        }
        function shouldSkipNode(parentNode) {
            if (!parentNode || parentNode.nodeType !== 1) {
                return false;
            }
            var tagName = String(parentNode.tagName || "").toLowerCase();
            return tagName === "a" || tagName === "button" || tagName === "script" || tagName === "style";
        }
        function walk(node) {
            if (!node) {
                return;
            }
            if (node.nodeType === 3) {
                if (shouldSkipNode(node.parentNode)) {
                    return;
                }
                var text = String(node.nodeValue || "");
                if (!text || text.indexOf("http") === -1) {
                    return;
                }
                var urlPattern = /https?:\/\/[^\s<>"']+/gi;
                var match;
                var lastIndex = 0;
                var found = false;
                var fragment = document.createDocumentFragment();
                while ((match = urlPattern.exec(text)) !== null) {
                    var rawUrl = String(match[0] || "").trim();
                    var parts = getLinkPathnameParts(rawUrl);
                    var ext = parts.ext;
                    var mim = mime[ext] || "";
                    if (!isLocalUploadedMediaLink(rawUrl) || !mim.match(/image|video|audio/i)) {
                        continue;
                    }
                    found = true;
                    if (match.index > lastIndex) {
                        fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
                    }
                    var anchor = document.createElement("a");
                    anchor.setAttribute("href", rawUrl);
                    anchor.setAttribute("class", "uplink");
                    anchor.appendChild(document.createTextNode(rawUrl));
                    fragment.appendChild(anchor);
                    lastIndex = match.index + rawUrl.length;
                }
                if (!found) {
                    return;
                }
                if (lastIndex < text.length) {
                    fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
                }
                if (node.parentNode) {
                    node.parentNode.replaceChild(fragment, node);
                }
                return;
            }
            if (node.nodeType !== 1 || shouldSkipNode(node)) {
                return;
            }
            var children = Array.prototype.slice.call(node.childNodes || []);
            children.forEach(walk);
        }
        walk(root);
    }
    function cleanupBrokenYoutubeArtifacts(host) {
        var root = host && host.length ? host : cleanupHost;
        root.contents().filter(function () {
            return this.nodeType === 3 && brokenYoutubeTextPattern.test(String(this.nodeValue || ""));
        }).remove();
        root.find("*").contents().filter(function () {
            return this.nodeType === 3 && brokenYoutubeTextPattern.test(String(this.nodeValue || ""));
        }).remove();
        root.find("a").each(function () {
            var anchor = $(this);
            var href = String(anchor.attr("href") || "");
            var outer = String(anchor.prop("outerHTML") || "");
            if (/<button|onclick=|class=|target=|youtube\.com\/embed|img\.youtube\.com/i.test(href) ||
                /<button|onclick=|class=|target=|youtube\.com\/embed|img\.youtube\.com/i.test(outer)) {
                anchor.replaceWith(anchor.contents());
            }
        });
    }
    var legacyYoutubeButtons = cleanupHost.find("button.fa-youtube");
    legacyYoutubeButtons.each(function () {
        var legacyBtn = $(this);
        var legacyInfo = extractLooseYoutubeInfo(legacyBtn.attr("onclick")) ||
            extractLooseYoutubeInfo(legacyBtn.html()) ||
            extractLooseYoutubeInfo(legacyBtn.find("img").attr("src"));
        if (!legacyInfo || !legacyInfo.id) {
            return;
        }
        if (cleanupHost.find('.inline-youtube-card[data-youtube-id="' + legacyInfo.id + '"]').length) {
            legacyBtn.remove();
            return;
        }
        var modernCard = createInlineYoutubeMessageCard(legacyInfo);
        if (!modernCard.length) {
            return;
        }
        modernCard.insertAfter(legacyBtn);
        legacyBtn.remove();
    });
    replaceBareLocalUploadUrlsWithAnchors(cleanupHost);
    var links = cleanupHost.find("a");
    if (!links.length) {
        cleanupBrokenYoutubeArtifacts(cleanupHost);
        return;
    }
    links.each(function () {
        var linkEl = $(this);
        var lnk = linkEl.attr("href") || "";
        var linkParts = getLinkPathnameParts(lnk);
        var ext = linkParts.ext;
        var mim = mime[ext] || "";
        var isLocalUpload = isLocalUploadedMediaLink(lnk);
        var button = null;
        if (isLocalUpload && mim.match(/image|video|audio/i)) {
            if (mim.match(/image/i)) {
                button = createInlineLocalMediaCard("image", lnk);
                button.on("click", function () {
                    createInlineImagePreviewCard(lnk).insertAfter(button);
                    button.remove();
                });
            } else if (mim.match(/video/i)) {
                button = createInlineLocalMediaCard("video", lnk);
                button.on("click", function () {
                    var video = document.createElement("video");
                    video.style.width = "95%";
                    video.style.maxHeight = "220px";
                    video.controls = true;
                    video.preload = "metadata";
                    video.playsInline = true;
                    video.setAttribute("playsinline", "playsinline");
                    video.setAttribute("webkit-playsinline", "webkit-playsinline");
                    video.src = lnk;
                    mountManagedInlineMedia(button[0], video, "video");
                    video.play().catch(function () { });
                });
            } else if (mim.match(/audio/i)) {
                button = createInlineLocalMediaCard("audio", lnk);
                button.on("click", function () {
                    var audio = document.createElement("audio");
                    audio.style.width = "100%";
                    audio.controls = true;
                    audio.preload = "metadata";
                    audio.src = lnk;
                    mountManagedInlineMedia(button[0], audio, "audio");
                    audio.play().catch(function () { });
                });
            }
            if (button) {
                button.insertAfter(linkEl);
                linkEl.remove();
                return;
            }
        }
        var linkText = String(linkEl.text() || "").trim();
        var youtubeInfo = null;
        if (isYoutubeLinkCandidate(lnk) || isYoutubeLinkCandidate(linkText)) {
            youtubeInfo = extractYoutubeInfo(lnk) ||
                extractLooseYoutubeInfo(linkText) ||
                extractLooseYoutubeInfo(lnk);
        }
        if (youtubeInfo && youtubeInfo.id) {
            if (cleanupHost.find('.inline-youtube-card[data-youtube-id="' + youtubeInfo.id + '"]').length) {
                linkEl.remove();
                cleanupBrokenYoutubeArtifacts(cleanupHost);
                return;
            }
            var youtubeCard = createInlineYoutubeMessageCard(youtubeInfo);
            if (youtubeCard.length) {
                linkEl.replaceWith(youtubeCard);
                cleanupBrokenYoutubeArtifacts(youtubeCard.parent());
                youtubeCard.parent().find("button.fa-youtube").remove();
                return;
            }
        }
        var tikTokInfo = null;
        if (isTikTokLinkCandidate(lnk) || isTikTokLinkCandidate(linkText)) {
            tikTokInfo = extractTikTokInfo(lnk) ||
                extractTikTokInfo(linkText) ||
                extractTikTokInfo(lnk);
        }
        if (tikTokInfo && (tikTokInfo.id || tikTokInfo.url)) {
            var tikTokKey = buildInlineTikTokKey(tikTokInfo);
            if (tikTokKey && cleanupHost.find('.inline-tiktok-card[data-tiktok-key="' + tikTokKey + '"]').length) {
                linkEl.remove();
                cleanupBrokenYoutubeArtifacts(cleanupHost);
                return;
            }
            var tikTokCard = createInlineTikTokMessageCard(tikTokInfo);
            if (tikTokCard.length) {
                linkEl.replaceWith(tikTokCard);
                cleanupBrokenYoutubeArtifacts(tikTokCard.parent());
                return;
            }
        }
        if (mim.match(/image/i)) {
            button = createInlineLocalMediaCard("image", lnk);
            button.on("click", function () {
                createInlineImagePreviewCard(lnk).insertAfter(button);
                button.remove();
            });
        } else if (mim.match(/video/i)) {
            button = createInlineLocalMediaCard("video", lnk);
            button.on("click", function () {
                var video = document.createElement("video");
                video.style.width = "95%";
                video.style.maxHeight = "220px";
                video.controls = true;
                video.preload = "metadata";
                video.playsInline = true;
                video.setAttribute("playsinline", "playsinline");
                video.setAttribute("webkit-playsinline", "webkit-playsinline");
                video.src = lnk;
                mountManagedInlineMedia(button[0], video, "video");
                video.play().catch(function () { });
            });
        } else if (mim.match(/audio/i)) {
            button = createInlineLocalMediaCard("audio", lnk);
            button.on("click", function () {
                var audio = document.createElement("audio");
                audio.style.width = "100%";
                audio.controls = true;
                audio.preload = "metadata";
                audio.src = lnk;
                mountManagedInlineMedia(button[0], audio, "audio");
                audio.play().catch(function () { });
            });
        }
        if (button) {
            button.insertAfter(linkEl);
            linkEl.remove();
        }
    });
    cleanupBrokenYoutubeArtifacts(cleanupHost);
}

function trimMessageList(container, isBroadcast) {
    var maxItems = isBroadcast ? 100 : 36;
    var items = container.children(".mm");
    var extra = items.length - maxItems;
    if (extra <= 0) {
        return;
    }
    var removedItems;
    if (isBroadcast) {
        removedItems = items.slice(-extra);
    } else {
        removedItems = items.slice(0, extra);
    }
    removeRoomMessageMetaForElements(removedItems);
    removedItems.remove();
}

function keepMessageViewportStable(container, msg, isBroadcast, options) {
    options = options || {};
    if (isBroadcast) {
        var didStickToTop = keepWallFeedViewportStable(container, {
            preCapturedScrollState: options.preCapturedScrollState || null
        });
        if (didStickToTop) {
            resetWallNewMessagesIndicator();
        } else {
            noteWallNewMessagesWhileAway(options.newWallMessagesCount || 1);
        }
        return;
    }
    var didScroll = scrollRoomFeedToLatest(container, {
        immediate: !!options.syncViewportUpdate,
        force: !!options.forceViewportUpdate,
        preCapturedScrollState: options.preCapturedScrollState || null
    });
    if (container && container.length && container[0] && container[0].id === "d2") {
        if (didScroll) {
            resetRoomNewMessagesIndicator();
        } else {
            noteRoomNewMessagesWhileAway(options.newRoomMessagesCount || 1);
        }
    }
}

function applyOptimisticProfileLike(targetId) {
    var user = getuser(targetId);
    if (!user) {
        return;
    }
    user.rep = Math.max(0, parseInt(user.rep, 10) || 0) + 1;
    updateu(targetId, user);
    var profileModal = $("#upro");
    if (profileModal.length && String(profileModal.attr("data-profile-user-id") || "") === String(targetId)) {
        profileModal.find(".ulike").text(abbreviateNumber(user.rep || 0) + "");
        profileModal.find(".upro-likes-value").text(abbreviateNumber(user.rep || 0) + "");
        profileModal.find(".pointtop").text((user.evaluation || 0) + " : النقاط | " + (user.rep || 0) + " : اللايكات | " + formatCoinNumber(user.coin || 0) + " : كوين");
    }
}

function wallLikeClick(el, bid, state, ev) {
    if (ev && typeof ev.preventDefault === "function") {
        ev.preventDefault();
    }
    if (ev && typeof ev.stopPropagation === "function") {
        ev.stopPropagation();
    }
    var btn = $(el);
    if (!btn.length || btn.attr("data-like-pending") === "1" || btn.attr("data-liked") === "1") {
        return false;
    }
    btn.attr("data-like-pending", "1").addClass("disabled").css("opacity", "0.8");
    var currentCount = getWallActionCount(btn);
    btn.attr("data-liked", "1").addClass("liked");
    setWallActionCount(btn, currentCount + 1, "الإعجابات");
    setWallPostStatCount(btn.closest(".bid" + bid), "likes", currentCount + 1);
    send("likebc", {
        state: state,
        bid: bid
    });
    setTimeout(function () {
        btn.removeAttr("data-like-pending").css("opacity", "");
    }, 1200);
    return false;
}

function getWallActionCount(btn) {
    var button = $(btn);
    if (!button.length) {
        return 0;
    }
    var countNode = button.find(".wall-post-action__count").first();
    if (countNode.length) {
        return parseInt($.trim(countNode.text()), 10) || 0;
    }
    return parseInt($.trim(button.text()), 10) || 0;
}

function setWallActionCount(btn, count, titlePrefix) {
    var button = $(btn);
    if (!button.length) {
        return;
    }
    var normalizedCount = Math.max(0, parseInt(count, 10) || 0);
    var countNode = button.find(".wall-post-action__count").first();
    if (countNode.length) {
        countNode.html(normalizedCount > 0 ? String(normalizedCount) : "&nbsp;");
    } else {
        button.text(normalizedCount > 0 ? normalizedCount : "\u00A0");
    }
    if (titlePrefix) {
        button.attr("title", titlePrefix + ": " + normalizedCount);
    }
}

function setWallPostStatCount(row, statName, count) {
    var stat = $(row).find(".wall-post-stat--" + statName + " .wall-post-stat__value").first();
    if (stat.length) {
        stat.text(Math.max(0, parseInt(count, 10) || 0));
    }
}

function syncWallCommentControls() {
    $(".d2bc > div, .d2bc > .u-msg").each(function () {
        var row = $(this);
        var className = String(row.attr("class") || "");
        var match = className.match(/\bbid([^ \t\r\n]+)/);
        if (!match || !match[1]) {
            return;
        }
        var bid = match[1];
        var commentsWrap = row.find(".bccos").first();
        var commentCount = commentsWrap.length ? commentsWrap.children().length : 0;
        var toggle = row.find(".wall-comment-toggle, #cooment").first();
        var box = row.find(".wall-comment-box, .sco").first();
        var actionsRow = row.find(".wall-post-actions").first();
        var shell = row.find(".wall-post-shell").first();
        var giftButton = row.find("#giftbc, .wall-post-action--gift").first();

        if (cooment) {
            if (!toggle.length) {
                toggle = $('<a id="cooment" title="التعليقات: 0" onclick="return toggleWallComments(this,event)" class="wall-comment-toggle wall-post-action wall-post-action--comment btn minix btn-primary"><i class="fa fa-comment-o wall-post-action__icon" aria-hidden="true"></i><span class="wall-post-action__label">تعليق</span><span class="wall-post-action__count">&nbsp;</span></a>');
                if (giftButton.length) {
                    giftButton.after(toggle);
                } else if (actionsRow.length) {
                    actionsRow.append(toggle);
                } else if (shell.length) {
                    shell.append(toggle);
                } else {
                    row.append(toggle);
                }
            }
            setWallActionCount(toggle, commentCount, "التعليقات");
            setWallPostStatCount(row, "comments", commentCount);
            toggle.show();
            if (!box.length) {
                box = $('<div class="sco wall-comment-box" style="display:none;"><div class="wall-comment-composer"><input class="wall-comment-input" placeholder="اكتب تعليقك هنا" type="text"><button class="sndbc wall-comment-send btn btn-primary"><i class="fa fa-send"></i><span>إرسال</span></button></div></div>');
                box.find("button").attr("onclick", "send('sco',{bid:'" + bid + "',c:$(this).parent().children('input').val()});$(this).closest('.wall-comment-box').stop(true,true).slideUp(180)");
                if (commentsWrap.length) {
                    commentsWrap.before(box);
                } else if (shell.length) {
                    shell.append(box);
                } else {
                    row.append(box);
                }
            }
            if (commentsWrap.length) {
                commentsWrap.hide();
            }
        } else {
            toggle.remove();
            box.remove();
        }
    });
}
window.syncWallCommentControls = syncWallCommentControls;

var pendingWallLikeCounts = {};

function parseArrayPayload(value) {
    if ($.isArray(value)) {
        return value;
    }
    if (typeof value === "string" && value.trim() !== "") {
        try {
            var parsed = JSON.parse(value);
            return $.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }
    return [];
}

function getCurrentWallLikeIdentityKeys() {
    var user = getuser(myid);
    if (!user) {
        return [];
    }
    var keys = [];
    var lid = String(user.lid || "").trim();
    var uid = String(user.uid || "").trim();
    var idreg = normalizeOwnerIdValue(user.idreg || "");
    var sid = String(user.id || myid || "").trim();
    if (lid) {
        keys.push("lid:" + lid);
    }
    if (uid) {
        keys.push("uid:" + uid);
    }
    if (idreg) {
        keys.push("idreg:" + idreg);
    }
    if (sid) {
        keys.push("id:" + sid);
    }
    return keys;
}

function wallLikesContainsCurrentUser(likesList) {
    var keys = getCurrentWallLikeIdentityKeys();
    if (!keys.length || !$.isArray(likesList)) {
        return false;
    }
    for (var i = 0; i < likesList.length; i++) {
        var row = likesList[i] || {};
        var rowKeys = [];
        var identity = String(row.identity || "").trim();
        var lid = String(row.lid || "").trim();
        var uid = String(row.uid || "").trim();
        var idreg = normalizeOwnerIdValue(row.idreg || row.id || "");
        if (identity) {
            rowKeys.push(identity);
        }
        if (lid) {
            rowKeys.push("lid:" + lid);
        }
        if (uid) {
            rowKeys.push("uid:" + uid);
        }
        if (idreg) {
            rowKeys.push("idreg:" + idreg);
        }
        for (var j = 0; j < rowKeys.length; j++) {
            if ($.inArray(rowKeys[j], keys) !== -1) {
                return true;
            }
        }
    }
    return false;
}

function syncWallLikeButtonState(row, likesList) {
    var heartBtn = row.find(".like2");
    if (!heartBtn.length) {
        return;
    }
    if (wallLikesContainsCurrentUser(likesList)) {
        heartBtn.attr("data-liked", "1").addClass("disabled liked").css("opacity", "0.85");
    } else {
        heartBtn.removeAttr("data-liked").removeClass("disabled liked").css("opacity", "");
    }
}

function applyWallLikeCounts(bid, likesPayload) {
    var bidStr = String(bid || "");
    if (!bidStr) {
        return false;
    }
    var row = $(".bid" + bidStr);
    if (!row.length) {
        pendingWallLikeCounts[bidStr] = likesPayload;
        return false;
    }
    var likesList = parseArrayPayload(likesPayload);
    var heartBtn = row.find(".like2");
    if (heartBtn.length) {
        var heartCount = filteredArray(likesList, "state", 2).length;
        setWallActionCount(heartBtn, heartCount, "الإعجابات");
        setWallPostStatCount(row, "likes", heartCount);
    }
    syncWallLikeButtonState(row, likesList);
    delete pendingWallLikeCounts[bidStr];
    return true;
}

function applyWallLikeCountsFromData(data) {
    if (!data || !data.bid) {
        return false;
    }
    var bidStr = String(data.bid);
    var row = $(".bid" + bidStr);
    if (!row.length) {
        pendingWallLikeCounts[bidStr] = data.likes;
        if (typeof data.like2_count !== "undefined") {
            pendingWallLikeCounts[bidStr + ":count"] = data.like2_count;
        }
        return false;
    }
    var likesList = parseArrayPayload(data.likes);
    var heartBtn = row.find(".like2");
    if (heartBtn.length) {
        var heartCount = resolveWallHeartCount(data, likesList);
        setWallActionCount(heartBtn, heartCount, "الإعجابات");
        setWallPostStatCount(row, "likes", heartCount);
    }
    syncWallLikeButtonState(row, likesList);
    delete pendingWallLikeCounts[bidStr];
    delete pendingWallLikeCounts[bidStr + ":count"];
    return true;
}

function resolveWallHeartCount(data, likesList) {
    if (data && typeof data.like2_count !== "undefined" && data.like2_count !== null && data.like2_count !== "") {
        return Math.max(0, parseInt(data.like2_count, 10) || 0);
    }
    return filteredArray(likesList || [], "state", 2).length;
}

var pendingMessageRenderQueues = {};
var pendingMessageRenderScheduled = false;
var ROOM_MESSAGE_QUEUE_HARD_LIMIT = 72;
var ROOM_MESSAGE_FLUSH_BATCH_LIMIT = 18;
var ROOM_PAUSED_MESSAGE_BACKLOG_LIMIT = 36;
var pausedRoomMessageBacklog = [];

function isRoomFeedRenderingPaused() {
    if (typeof document === "undefined") {
        return false;
    }
    if (document.body && document.body.classList && document.body.classList.contains("carrom-overlay-open")) {
        return true;
    }
    var overlay = document.getElementById("actualCarromProjectOverlay");
    if (overlay && overlay.style && overlay.style.display !== "none" && overlay.offsetParent !== null) {
        return true;
    }
    var profileModal = document.getElementById("upro");
    return !!(profileModal && (profileModal.classList.contains("in") || profileModal.style.display === "block"));
}

function isOwnRoomMessageEntry(entry) {
    return !!(entry && entry.data && String(entry.data.uid || "") === String(myid || ""));
}

function compactRoomMessageEntries(items, limit) {
    var safeItems = Array.isArray(items) ? items : [];
    var safeLimit = Math.max(1, parseInt(limit, 10) || ROOM_MESSAGE_FLUSH_BATCH_LIMIT);
    if (safeItems.length <= safeLimit) {
        return safeItems;
    }
    var ownEntries = [];
    var latestOtherEntries = [];
    for (var i = safeItems.length - 1; i >= 0; i--) {
        var entry = safeItems[i];
        if (isOwnRoomMessageEntry(entry)) {
            ownEntries.unshift(entry);
            continue;
        }
        if (latestOtherEntries.length < safeLimit) {
            latestOtherEntries.unshift(entry);
        }
    }
    var merged = ownEntries.concat(latestOtherEntries);
    if (merged.length > safeLimit) {
        merged = merged.slice(merged.length - safeLimit);
    }
    return merged;
}

function compactPendingRoomMessageQueue(target) {
    if (target !== "#d2") {
        return;
    }
    var items = pendingMessageRenderQueues[target];
    if (!items || items.length <= ROOM_MESSAGE_QUEUE_HARD_LIMIT) {
        return;
    }
    pendingMessageRenderQueues[target] = compactRoomMessageEntries(items, ROOM_MESSAGE_QUEUE_HARD_LIMIT);
}

function flushPausedRoomMessageBacklog() {
    if (!pausedRoomMessageBacklog.length || isRoomFeedRenderingPaused()) {
        return false;
    }
    var items = pausedRoomMessageBacklog.splice(0, pausedRoomMessageBacklog.length);
    items = compactRoomMessageEntries(items, ROOM_PAUSED_MESSAGE_BACKLOG_LIMIT);
    if (!items.length) {
        return false;
    }
    if (!pendingMessageRenderQueues["#d2"]) {
        pendingMessageRenderQueues["#d2"] = [];
    }
    pendingMessageRenderQueues["#d2"] = pendingMessageRenderQueues["#d2"].concat(items);
    compactPendingRoomMessageQueue("#d2");
    schedulePendingMessageRender();
    return true;
}
window.__appFlushPausedRoomMessageBacklog = flushPausedRoomMessageBacklog;
var profileRoomFeedPauseFlushBound = false;
function bindProfileRoomFeedPauseFlush() {
    if (profileRoomFeedPauseFlushBound || typeof $ !== "function") {
        return;
    }
    profileRoomFeedPauseFlushBound = true;
    $(document)
        .off("hidden.bs.modal.roomFeedPause", "#upro")
        .on("hidden.bs.modal.roomFeedPause", "#upro", function () {
            if (typeof window.__appFlushPausedRoomMessageBacklog === "function") {
                setTimeout(window.__appFlushPausedRoomMessageBacklog, 0);
            }
        });
}

function queueMessageRender(target, data, afterRender, options) {
    if (!target || !data) {
        return;
    }
    if (target === "#d2" && isRoomFeedRenderingPaused() && String(data.uid || "") !== String(myid || "")) {
        pausedRoomMessageBacklog.push({
            data: data,
            afterRender: afterRender,
            options: options || null
        });
        if (pausedRoomMessageBacklog.length > ROOM_PAUSED_MESSAGE_BACKLOG_LIMIT) {
            pausedRoomMessageBacklog.splice(0, pausedRoomMessageBacklog.length - ROOM_PAUSED_MESSAGE_BACKLOG_LIMIT);
        }
        if (typeof noteRoomNewMessagesWhileAway === "function") {
            noteRoomNewMessagesWhileAway(1);
        }
        return;
    }
    if (!pendingMessageRenderQueues[target]) {
        pendingMessageRenderQueues[target] = [];
    }
    pendingMessageRenderQueues[target].push({
        data: data,
        afterRender: afterRender,
        options: options || null
    });
    compactPendingRoomMessageQueue(target);
    schedulePendingMessageRender();
}

function hasPendingMessageRenderTarget(target) {
    if (!target) {
        return false;
    }
    var items = pendingMessageRenderQueues[target];
    return !!(items && items.length);
}

function getPendingMessageRenderTargetCount(target) {
    if (!target) {
        return 0;
    }
    var items = pendingMessageRenderQueues[target];
    return items && items.length ? items.length : 0;
}

function canFastRenderMessage(target) {
    return typeof window.__appRealAddMsg === "function" && !hasPendingMessageRenderTarget(target);
}

function renderMessageNow(target, data, afterRender, options) {
    if (!target || !data || typeof window.__appRealAddMsg !== "function") {
        return null;
    }
    var rendered = AddMsg(target, data, options);
    if (typeof afterRender === "function") {
        try {
            afterRender(rendered, data);
        } catch (e) { }
    }
    return rendered;
}

function schedulePendingMessageRender() {
    if (pendingMessageRenderScheduled) {
        return;
    }
    pendingMessageRenderScheduled = true;
    var scheduleFn = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    scheduleFn(flushPendingMessageRenderQueues);
}

function flushPendingMessageRenderQueues() {
    pendingMessageRenderScheduled = false;
    var queueMap = pendingMessageRenderQueues;
    pendingMessageRenderQueues = {};
    var targets = Object.keys(queueMap);
    for (var ti = 0; ti < targets.length; ti++) {
        var target = targets[ti];
        var items = queueMap[target] || [];
        if (!items.length) {
            continue;
        }
        if (target === "#d2") {
            items = compactRoomMessageEntries(items, ROOM_MESSAGE_FLUSH_BATCH_LIMIT);
        }
        var lastRendered = null;
        for (var i = 0; i < items.length; i++) {
            var entry = items[i];
            var renderOptions = entry.options ? Object.assign({}, entry.options) : {};
            if (target === "#d2") {
                renderOptions.deferEnhancements = false;
                renderOptions.atomicRoomRender = true;
                renderOptions.skipTrim = true;
            }
            if (target === "#d2" || i !== items.length - 1) {
                renderOptions.skipViewportUpdate = true;
            } else if (target === "#d2") {
                renderOptions.newRoomMessagesCount = items.length;
            }
            var rendered = AddMsg(target, entry.data, {
                skipViewportUpdate: !!renderOptions.skipViewportUpdate,
                deferEnhancements: !!renderOptions.deferEnhancements,
                atomicRoomRender: !!renderOptions.atomicRoomRender,
                suppressInitialAnimation: !!renderOptions.suppressInitialAnimation,
                syncViewportUpdate: !!renderOptions.syncViewportUpdate,
                forceViewportUpdate: !!renderOptions.forceViewportUpdate,
                newRoomMessagesCount: renderOptions.newRoomMessagesCount || 0,
                skipTrim: !!renderOptions.skipTrim
            });
            lastRendered = rendered || lastRendered;
            if (typeof entry.afterRender === "function") {
                try {
                    entry.afterRender(rendered, entry.data);
                } catch (e) { }
            }
        }
        if (target === "#d2") {
            var roomFeed = $("#d2");
            if (typeof trimMessageList === "function") {
                trimMessageList(roomFeed, false);
            }
            if (typeof keepMessageViewportStable === "function") {
                keepMessageViewportStable(roomFeed, lastRendered, false, {
                    newRoomMessagesCount: items.length
                });
            }
        }
    }
}

function flushPendingMessageRenderTargetNow(target, maxItems) {
    if (!target) {
        return false;
    }
    var items = pendingMessageRenderQueues[target];
    if (!items || !items.length) {
        return false;
    }
    if (typeof maxItems === "number" && maxItems > 0 && items.length > maxItems) {
        return false;
    }
    if (target === "#d2") {
        items = compactRoomMessageEntries(items, maxItems || ROOM_MESSAGE_FLUSH_BATCH_LIMIT);
    }
    delete pendingMessageRenderQueues[target];
    var lastRendered = null;
    for (var i = 0; i < items.length; i++) {
        var entry = items[i];
        var renderOptions = entry.options ? Object.assign({}, entry.options) : {};
        if (target === "#d2") {
            renderOptions.deferEnhancements = false;
            renderOptions.atomicRoomRender = true;
            renderOptions.skipTrim = true;
        }
        if (target === "#d2" || i !== items.length - 1) {
            renderOptions.skipViewportUpdate = true;
        } else if (target === "#d2") {
            renderOptions.newRoomMessagesCount = items.length;
        }
        var rendered = AddMsg(target, entry.data, {
            skipViewportUpdate: !!renderOptions.skipViewportUpdate,
            deferEnhancements: !!renderOptions.deferEnhancements,
            atomicRoomRender: !!renderOptions.atomicRoomRender,
            suppressInitialAnimation: !!renderOptions.suppressInitialAnimation,
            syncViewportUpdate: !!renderOptions.syncViewportUpdate,
            forceViewportUpdate: !!renderOptions.forceViewportUpdate,
            newRoomMessagesCount: renderOptions.newRoomMessagesCount || 0,
            skipTrim: !!renderOptions.skipTrim
        });
        lastRendered = rendered || lastRendered;
        if (typeof entry.afterRender === "function") {
            try {
                entry.afterRender(rendered, entry.data);
            } catch (e) { }
        }
    }
    if (target === "#d2") {
        var roomFeed = $("#d2");
        if (typeof trimMessageList === "function") {
            trimMessageList(roomFeed, false);
        }
        if (typeof keepMessageViewportStable === "function") {
            keepMessageViewportStable(roomFeed, lastRendered, false, {
                newRoomMessagesCount: items.length
            });
        }
    }
    return true;
}
window.__appFlushPendingMessageRenderTargetNow = flushPendingMessageRenderTargetNow;
window.__appGetPendingMessageRenderTargetCount = getPendingMessageRenderTargetCount;
bindProfileRoomFeedPauseFlush();
bindRoomNewMessagesUi();

function initChatPerformanceLab() {
    var enabled = false;
    try {
        enabled = /(?:\?|&)chatperf=1(?:&|$)/.test(String(window.location.search || ""));
    } catch (e) {
        enabled = false;
    }
    if (!enabled || window.__chatPerfLab) {
        return;
    }

    var state = {
        startedAt: Date.now(),
        viewportEvents: [],
        inputEvents: [],
        focusEvents: [],
        longTasks: [],
        snapshots: [],
        latestViewport: null,
        maxRoomInputFrameMs: 0,
        maxPmInputFrameMs: 0,
        maxViewportDeltaPx: 0
    };
    var panelRenderTimer = 0;
    var panelRenderPending = false;

    function nowMs() {
        return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    }

    function trim(list, limit) {
        while (list.length > limit) {
            list.shift();
        }
    }

    function getVisiblePmInputCount() {
        return $(".pm-window-composer__input:visible").length;
    }

    function getVisiblePmWindowCount() {
        return $(".pm-window:visible, .pm-window-stage:visible").length;
    }

    function getViewportSnapshot(source) {
        var vv = window.visualViewport || null;
        return {
            source: source || "snapshot",
            ts: Date.now(),
            iw: Math.round(window.innerWidth || 0),
            ih: Math.round(window.innerHeight || 0),
            vw: vv && vv.width ? Math.round(vv.width) : null,
            vh: vv && vv.height ? Math.round(vv.height) : null,
            scale: vv && vv.scale ? Number(vv.scale) : null,
            roomFocused: isRoomInputFocused(),
            pmFocused: !!document.activeElement && $(document.activeElement).hasClass("pm-window-composer__input")
        };
    }

    function captureSnapshot(label) {
        var nav = null;
        try {
            nav = performance && performance.getEntriesByType ? performance.getEntriesByType("navigation")[0] : null;
        } catch (e) {
            nav = null;
        }
        var snapshot = {
            label: label || "manual",
            ts: Date.now(),
            usersTotal: $.isArray(users) ? users.length : 0,
            usersRendered: $("#users .uhtml, #users .uzr").length,
            roomsRendered: $("#rooms .room-card-v2, #rooms .uzr").length,
            pmVisibleInputs: getVisiblePmInputCount(),
            pmVisibleWindows: getVisiblePmWindowCount(),
            roomMessagesRendered: $("#d2 .mm").length,
            viewport: getViewportSnapshot(label || "manual"),
            navDomContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd || 0) : null,
            navLoadMs: nav ? Math.round(nav.loadEventEnd || 0) : null,
            maxRoomInputFrameMs: Math.round(state.maxRoomInputFrameMs || 0),
            maxPmInputFrameMs: Math.round(state.maxPmInputFrameMs || 0),
            maxViewportDeltaPx: Math.round(state.maxViewportDeltaPx || 0),
            longTaskCount: state.longTasks.length
        };
        state.snapshots.push(snapshot);
        trim(state.snapshots, 40);
        schedulePanelRender(0);
        return snapshot;
    }

    function recordInput(kind, startedAt, valueLength) {
        var schedule = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
        schedule(function () {
            var frameMs = Math.max(0, nowMs() - startedAt);
            var event = {
                ts: Date.now(),
                kind: kind,
                frameMs: Math.round(frameMs * 10) / 10,
                valueLength: Math.max(0, parseInt(valueLength, 10) || 0),
                usersTotal: $.isArray(users) ? users.length : 0,
                roomMessagesRendered: $("#d2 .mm").length,
                viewport: getViewportSnapshot(kind + "-input")
            };
            state.inputEvents.push(event);
            trim(state.inputEvents, 120);
            if (kind === "room") {
                state.maxRoomInputFrameMs = Math.max(state.maxRoomInputFrameMs, frameMs);
            } else {
                state.maxPmInputFrameMs = Math.max(state.maxPmInputFrameMs, frameMs);
            }
            schedulePanelRender(180);
        });
    }

    function recordViewport(source) {
        var next = getViewportSnapshot(source);
        var prev = state.latestViewport;
        if (prev && prev.vh != null && next.vh != null) {
            state.maxViewportDeltaPx = Math.max(state.maxViewportDeltaPx, Math.abs(next.vh - prev.vh));
        }
        state.latestViewport = next;
        state.viewportEvents.push(next);
        trim(state.viewportEvents, 120);
        schedulePanelRender(180);
    }

    function recordFocus(kind, phase) {
        state.focusEvents.push({
            ts: Date.now(),
            kind: kind,
            phase: phase,
            viewport: getViewportSnapshot(kind + "-" + phase)
        });
        trim(state.focusEvents, 80);
        schedulePanelRender(180);
    }

    function buildPanel() {
        var panel = $("#chatPerfLabPanel");
        if (panel.length) {
            return panel;
        }
        panel = $(
            '<section id="chatPerfLabPanel" dir="rtl" style="' +
            'position:fixed;right:10px;bottom:10px;z-index:4000;width:min(360px,calc(100vw - 20px));' +
            'padding:10px;border:1px solid rgba(15,23,42,.16);border-radius:12px;background:rgba(255,255,255,.96);' +
            'box-shadow:0 18px 40px rgba(15,23,42,.18);color:#0f172a;font:12px/1.6 Tahoma,Arial,sans-serif;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
            '<strong>مختبر أداء الشات</strong>' +
            '<div style="display:flex;gap:6px;">' +
            '<button type="button" data-chatperf="toggle" aria-label="تصغير اللوحة" title="تصغير اللوحة" style="border:0;border-radius:8px;padding:4px 8px;background:#0f766e;color:#fff;">تصغير</button>' +
            '<button type="button" data-chatperf="snapshot" style="border:0;border-radius:8px;padding:4px 8px;background:#2563eb;color:#fff;">لقطة</button>' +
            '<button type="button" data-chatperf="copy" style="border:0;border-radius:8px;padding:4px 8px;background:#7c3aed;color:#fff;">نسخ التقرير</button>' +
            '<button type="button" data-chatperf="clear" style="border:0;border-radius:8px;padding:4px 8px;background:#475569;color:#fff;">مسح</button>' +
            '</div></div>' +
            '<div class="chatperf-body"></div>' +
            '<div class="chatperf-status" aria-live="polite" style="display:none;margin-top:6px;padding:6px 8px;border-radius:8px;background:#ecfeff;color:#155e75;"></div>' +
            '</section>'
        );
        $("body").append(panel);
        if (window.matchMedia && window.matchMedia("(max-width: 640px)").matches) {
            panel.css({
                top: "10px",
                bottom: "auto",
                right: "8px",
                width: "calc(100vw - 16px)"
            });
        }
        panel.on("click", "[data-chatperf='toggle']", function () {
            var body = panel.find(".chatperf-body");
            var collapsed = panel.attr("data-collapsed") === "1";
            panel.attr("data-collapsed", collapsed ? "0" : "1");
            body.toggle(collapsed);
            $(this)
                .text(collapsed ? "تصغير" : "توسيع")
                .attr("title", collapsed ? "تصغير اللوحة" : "توسيع اللوحة")
                .attr("aria-label", collapsed ? "تصغير اللوحة" : "توسيع اللوحة");
        });
        panel.on("click", "[data-chatperf='snapshot']", function () {
            captureSnapshot("panel");
            setPanelStatus("تم حفظ اللقطة رقم " + state.snapshots.length + ".");
        });
        panel.on("click", "[data-chatperf='copy']", function () {
            copyPerformanceReport();
        });
        panel.on("click", "[data-chatperf='clear']", function () {
            state.viewportEvents = [];
            state.inputEvents = [];
            state.focusEvents = [];
            state.longTasks = [];
            state.snapshots = [];
            state.maxRoomInputFrameMs = 0;
            state.maxPmInputFrameMs = 0;
            state.maxViewportDeltaPx = 0;
            schedulePanelRender(0);
        });
        return panel;
    }

    function schedulePanelRender(delay) {
        if (panelRenderTimer) {
            panelRenderPending = true;
            return;
        }
        panelRenderTimer = setTimeout(function () {
            var rerenderAfterFlush = panelRenderPending;
            panelRenderTimer = 0;
            panelRenderPending = false;
            renderPanel();
            if (rerenderAfterFlush) {
                schedulePanelRender(180);
            }
        }, Math.max(0, parseInt(delay, 10) || 0));
    }

    function setPanelStatus(message) {
        var panel = buildPanel();
        var status = panel.find(".chatperf-status");
        status.text(message || "").toggle(!!message);
    }

    function copyPerformanceReport() {
        var report = JSON.stringify(state, null, 2);
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(report).then(function () {
                setPanelStatus("تم نسخ التقرير. أرسله هنا.");
            }).catch(function () {
                fallbackCopyPerformanceReport(report);
            });
            return;
        }
        fallbackCopyPerformanceReport(report);
    }

    function fallbackCopyPerformanceReport(report) {
        var helper = $("<textarea readonly></textarea>")
            .val(report)
            .css({
                position: "fixed",
                top: "-9999px",
                left: "-9999px"
            })
            .appendTo("body");
        helper[0].focus();
        helper[0].select();
        try {
            document.execCommand("copy");
            setPanelStatus("تم نسخ التقرير. أرسله هنا.");
        } catch (e) {
            setPanelStatus("تعذر النسخ التلقائي. استخدم console: __chatPerfLab.export()");
        }
        helper.remove();
    }

    function renderPanel() {
        var panel = buildPanel();
        var lastViewport = state.viewportEvents.length ? state.viewportEvents[state.viewportEvents.length - 1] : getViewportSnapshot("initial");
        var lastInput = state.inputEvents.length ? state.inputEvents[state.inputEvents.length - 1] : null;
        panel.find(".chatperf-body").html(
            '<div>الأعضاء: <b>' + ($.isArray(users) ? users.length : 0) + '</b> | عناصر المعروضين: <b>' + $("#users .uhtml, #users .uzr").length + '</b></div>' +
            '<div>الغرف/الرسائل: <b>' + $("#rooms .room-card-v2, #rooms .uzr").length + '</b> / <b>' + $("#d2 .mm").length + '</b></div>' +
            '<div>أقصى تأخر كتابة الغرفة: <b>' + Math.round(state.maxRoomInputFrameMs || 0) + 'ms</b></div>' +
            '<div>أقصى تأخر كتابة الخاص: <b>' + Math.round(state.maxPmInputFrameMs || 0) + 'ms</b></div>' +
            '<div>أكبر تغير viewport: <b>' + Math.round(state.maxViewportDeltaPx || 0) + 'px</b></div>' +
            '<div>مهام طويلة: <b>' + state.longTasks.length + '</b></div>' +
            '<div>اللقطات المحفوظة: <b>' + state.snapshots.length + '</b></div>' +
            '<div>آخر viewport: <b>' + (lastViewport.vh == null ? "-" : lastViewport.vh + "px") + '</b> | آخر إدخال: <b>' + (lastInput ? lastInput.kind + " " + lastInput.frameMs + "ms" : "-") + '</b></div>'
        );
    }

    $(document)
        .on("input.chatPerfLab", "#tbox", function () {
            recordInput("room", nowMs(), String(this.value || "").length);
        })
        .on("input.chatPerfLab", ".pm-window-composer__input", function () {
            recordInput("pm", nowMs(), String(this.value || "").length);
        })
        .on("focusin.chatPerfLab", "#tbox", function () {
            recordFocus("room", "focus");
        })
        .on("focusout.chatPerfLab", "#tbox", function () {
            recordFocus("room", "blur");
        })
        .on("focusin.chatPerfLab", ".pm-window-composer__input", function () {
            recordFocus("pm", "focus");
        })
        .on("focusout.chatPerfLab", ".pm-window-composer__input", function () {
            recordFocus("pm", "blur");
        });

    $(window).on("resize.chatPerfLab", function () {
        recordViewport("window-resize");
    });
    if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
        window.visualViewport.addEventListener("resize", function () {
            recordViewport("visual-viewport-resize");
        });
    }
    if (typeof PerformanceObserver === "function") {
        try {
            var observer = new PerformanceObserver(function (list) {
                list.getEntries().forEach(function (entry) {
                    state.longTasks.push({
                        ts: Date.now(),
                        duration: Math.round(entry.duration || 0)
                    });
                });
                trim(state.longTasks, 120);
                schedulePanelRender(240);
            });
            observer.observe({ entryTypes: ["longtask"] });
        } catch (e) { }
    }

    window.__chatPerfLab = {
        state: state,
        snapshot: captureSnapshot,
        clear: function () {
            state.viewportEvents = [];
            state.inputEvents = [];
            state.focusEvents = [];
            state.longTasks = [];
            state.snapshots = [];
            state.maxRoomInputFrameMs = 0;
            state.maxPmInputFrameMs = 0;
            state.maxViewportDeltaPx = 0;
            schedulePanelRender(0);
        },
        export: function () {
            return JSON.stringify(state, null, 2);
        }
    };

    recordViewport("init");
    captureSnapshot("init");
}
initChatPerformanceLab();
bindWallNewMessagesUi();

function summarizePmMessageForChatList(data) {
    if (!data || typeof data.msg !== "string") {
        return "";
    }
    if ((data.msg.includes("gif") || data.msg.includes("jpg") || data.msg.includes("jpeg") || data.msg.includes("tiff") || data.msg.includes("tif") || data.msg.includes("png") || data.msg.includes("webp") || data.msg.includes("bmp") || data.msg.includes("svg")) && data.msg.includes("emo/") == false) {
        return "<div><i class='fa fa-picture-o'></i> صورة</div>";
    }
    if (data.msg.includes("wav")) {
        return "<div><i class='fa fa-microphone'></i> تسجيل صوتي</div>";
    }
    if (data.msg.includes("mov") || data.msg.includes("mp4") || data.msg.includes("webm") || data.msg.includes("3gpp")) {
        return "<div><i class='fa fa-file-audio-o'></i> مقطع فيديو</div>";
    }
    if (data.msg.includes("x-wav") || data.msg.includes("acc") || data.msg.includes("m4a") || data.msg.includes("mpeg") || data.msg.includes("mp3") || data.msg.includes("midi")) {
        return "<div><i class='fa fa-file-video-o'></i> مقطع صوت</div>";
    }
    return null;
}

function AddMsg(wid, data, options) {
    if (typeof window.__appRealAddMsg === "function") {
        return window.__appRealAddMsg(wid, data, options);
    }
    ensureAppMessageRenderLoaded().catch(function () { });
    return null;
}
function gift(id, dr3, coin) {
    ensureAppSocialLoaded().then(function () {
        if (gift !== window.__giftDeferredLoader) {
            gift(id, dr3, coin);
        }
    }).catch(function () { });
}
function giftIcon(id, dr3) {
    ensureAppSocialLoaded().then(function () {
        if (giftIcon !== window.__giftIconDeferredLoader) {
            giftIcon(id, dr3);
        }
    }).catch(function () { });
}
function resolveWallGiftTargetId(targetLid, fallbackId) {
    if (window.__appSocialReady && typeof window.resolveWallGiftTargetId === "function" && window.resolveWallGiftTargetId !== resolveWallGiftTargetId) {
        return window.resolveWallGiftTargetId(targetLid, fallbackId);
    }
    return "";
}
function wallGiftPop(trigger, targetLid, fallbackId, ev) {
    ensureAppSocialLoaded().then(function () {
        if (wallGiftPop !== window.__wallGiftPopDeferredLoader) {
            wallGiftPop(trigger, targetLid, fallbackId, ev);
        }
    }).catch(function () { });
    return false;
}
window.__giftDeferredLoader = gift;
window.__giftIconDeferredLoader = giftIcon;
window.__wallGiftPopDeferredLoader = wallGiftPop;
function ubnr(id, bnr) {
    if (bnr == null) {
        return;
    }
    if (bnr == "") {
        send("bnr-", {
            u2: id
        });
    } else {
        send("bnr", {
            u2: id,
            bnr: bnr
        });
    }
}
function uthem(id, uthem) {
    if (uthem == null) {
        return;
    }
    if (uthem == "") {
        send("uthem-", {
            u2: id
        });
    } else {
        send("uthem", {
            u2: id,
            uthem: uthem
        });
    }
}
function ucover(id, ucover) {
    if (ucover == null) {
        return;
    }
    if (ucover == "") {
        send("ucover-", {
            u2: id
        });
    } else {
        send("ucover", {
            u2: id,
            ucover: ucover
        });
    }
}
function close(i) {
    if (isclose) {
        return;
    }
    isclose = true;
    window.onbeforeunload = null;
    prs();
    setTimeout(function() {
        if (!socket || !socket.connected) {
            isclose = false;
            if (typeof handleReconnectFailed === "function") {
                handleReconnectFailed();
            } else {
                if (typeof retry === "function") {
                    retry();
                } else {
                    location.href = "/";
                }
            }
        } else {
            isclose = false;
        }
    }, i || 3000);
    lstat("info", "يتم إعاده الإتصال");
}
function loadblocked() {
    var d = getv("blocklist");
    if (d != null && d != "") {
        try {
            d = JSON.parse(d);
            if (Array.isArray(d)) {
                blocked = d;
            }
        } catch (er) { }
    }
    rebuildBlockedByLidIndex();
}
function normalizePresenceLidKey(value) {
    var safeValue = String(value == null ? "" : value).trim();
    return safeValue;
}
function bumpBlockedRevision() {
    blockedRevision += 1;
    window.__blockedRevision = blockedRevision;
}
function rebuildBlockedByLidIndex() {
    blockedByLid = Object.create(null);
    for (var i = 0; i < blocked.length; i++) {
        var safeLid = normalizePresenceLidKey(blocked[i] && blocked[i].lid);
        if (!safeLid) {
            continue;
        }
        blockedByLid[safeLid] = true;
    }
    bumpBlockedRevision();
}
function rebuildUsersByLidIndex() {
    usersByLid = Object.create(null);
    for (var i = 0; i < users.length; i++) {
        var userRow = users[i];
        var safeLid = normalizePresenceLidKey(userRow && userRow.lid);
        if (!safeLid || !userRow) {
            continue;
        }
        usersByLid[safeLid] = userRow;
    }
}
function cachePresenceUserByLid(user) {
    var safeLid = normalizePresenceLidKey(user && user.lid);
    if (!safeLid || !user) {
        return;
    }
    usersByLid[safeLid] = user;
}
function removePresenceUserByLidIndex(user) {
    var safeLid = normalizePresenceLidKey(user && user.lid);
    var safeId = String(user && user.id || "");
    if (!safeLid || !safeId) {
        return;
    }
    var cached = usersByLid[safeLid];
    if (!cached || String(cached.id || "") !== safeId) {
        return;
    }
    delete usersByLid[safeLid];
    for (var i = 0; i < users.length; i++) {
        var userRow = users[i];
        if (!userRow || String(userRow.id || "") === safeId) {
            continue;
        }
        if (normalizePresenceLidKey(userRow.lid) !== safeLid) {
            continue;
        }
        usersByLid[safeLid] = userRow;
        return;
    }
}
function saveblocked() {
    var d = JSON.stringify(blocked);
    setv("blocklist", d);
}
function unmute(u) {
    for (var i = 0; i < blocked.length; i++) {
        var bl = blocked[i];
        if (bl.lid == u.lid) {
            blocked.splice(i, 1);
            updateu(u.id);
        }
    }
    rebuildBlockedByLidIndex();
    saveblocked();
}
function muteit(u) {
    if (u.id == myid) {
        return;
    }
    for (var i = 0; i < blocked.length; i++) {
        var bl = blocked[i];
        if (bl.lid == u.lid) {
            return;
        }
    }
    blocked.push({
        lid: u.lid
    });
    rebuildBlockedByLidIndex();
    updateu(u.id);
    saveblocked();
}
function ismuted(u) {
    var safeLid = normalizePresenceLidKey(u && u.lid);
    return !!(safeLid && blockedByLid[safeLid] === true);
}
Number.prototype.time = function () {
    var t = this;
    var d = 0;
    var h = 0;
    var m = 0;
    var s = 0;
    var ret = "";
    d = parseInt(t / (1000 * 60 * 60 * 24));
    t = t - parseInt(1000 * 60 * 60 * 24 * d);
    h = parseInt(t / (1000 * 60 * 60));
    t = t - parseInt(1000 * 60 * 60 * h);
    m = parseInt(t / (1000 * 60));
    t = t - parseInt(1000 * 60 * m);
    s = parseInt(t / 1000);
    if (h > 9) {
        ret += h + ":";
    } else {
        ret += "0" + h + ":";
    }
    if (m > 9) {
        ret += m + ":";
    } else {
        ret += "0" + m + ":";
    }
    if (s > 9) {
        ret += s;
    } else {
        ret += "0" + s;
    }
    return ret;
};
var SI_SYMBOL = ["", "k", "M", "G", "T", "P", "E"];
function abbreviateNumber(number) {
    var tier = (Math.log10(Math.abs(number)) / 3) | 0;
    if (tier == 0) return number;
    var suffix = SI_SYMBOL[tier];
    var scale = Math.pow(10, tier * 3);
    var scaled = number / scale;
    return scaled.toFixed(1) + suffix;
}
function formatCoinNumber(value) {
    var n = Math.max(0, parseInt(value, 10) || 0);
    return n.toLocaleString("en-US");
}
function upro(id) {
    ensureAppUsersLoaded().then(function () {
        if (typeof window.__appRealOpenProfile === "function") {
            window.__appRealOpenProfile(id);
        }
    }).catch(function () { });
}
function updaterooms() {
    ensureAppRoomsLoaded().then(function () {
        if (typeof window.__appRealUpdateRooms === "function") {
            window.__appRealUpdateRooms();
        }
    }).catch(function () { });
}
function updater(r) {
    ensureAppRoomsLoaded().then(function () {
        if (typeof window.__appRealUpdateRoom === "function") {
            window.__appRealUpdateRoom(r);
        }
    }).catch(function () { });
}
function addroom(r) {
    ensureAppRoomsLoaded().then(function () {
        if (typeof window.__appRealAddRoom === "function") {
            window.__appRealAddRoom(r);
        }
    }).catch(function () { });
}
function ChangePassword() {
    ensureAppRoomAdminLoaded().then(function () {
        if (typeof window.__appRealChangePassword === "function") {
            window.__appRealChangePassword();
        }
    }).catch(function () { });
}
function redit(e) {
    ensureAppRoomAdminLoaded().then(function () {
        if (typeof window.__appRealEditRoom === "function") {
            window.__appRealEditRoom(e);
        }
    }).catch(function () { });
}
function getuserbylid(id) {
    var safeLid = normalizePresenceLidKey(id);
    if (!safeLid) {
        return undefined;
    }
    var cached = usersByLid[safeLid];
    if (cached) {
        return cached;
    }
    for (var i = 0; i < users.length; i++) {
        var userRow = users[i];
        if (!userRow) {
            continue;
        }
        if (normalizePresenceLidKey(userRow.lid) !== safeLid) {
            continue;
        }
        usersByLid[safeLid] = userRow;
        return userRow;
    }
    return undefined;
}
function getPresenceIdentityKeyClient(user) {
    if (!user) {
        return "";
    }
    if (user.lid) {
        return "lid:" + String(user.lid);
    }
    if (user.uid) {
        return "uid:" + String(user.uid);
    }
    if (user.idreg) {
        return "idreg:" + String(user.idreg);
    }
    if (user.id) {
        return "id:" + String(user.id);
    }
    return "";
}
function normalizePresenceIdregKey(value) {
    return String(value || "").replace(/^#/, "").trim();
}
function sharesPresenceIdentityClient(a, b) {
    if (!a || !b) {
        return false;
    }
    var aLid = normalizePresenceLidKey(a.lid);
    var bLid = normalizePresenceLidKey(b.lid);
    if (aLid && bLid && aLid === bLid) {
        return true;
    }
    var aUid = String(a.uid || "").trim();
    var bUid = String(b.uid || "").trim();
    if (aUid && bUid && aUid === bUid) {
        return true;
    }
    var aIdreg = normalizePresenceIdregKey(a.idreg);
    var bIdreg = normalizePresenceIdregKey(b.idreg);
    return !!(aIdreg && bIdreg && aIdreg === bIdreg);
}
function comparePresencePriorityClient(a, b) {
    function score(user) {
        if (!user) {
            return -999999;
        }
        var stat = parseInt(user.stat, 10);
        if (isNaN(stat)) {
            stat = 0;
        }
        var roomid = normalizeRoomId(user.roomid);
        var offline = user.offline === true || stat === 3;
        var live = offline ? 0 : 1;
        var inRoom = roomid ? 1 : 0;
        var registered = isPresenceRegisteredUser(user) ? 1 : 0;
        var rank = getPresenceUserRank(user);
        var metaTs = parseInt(user.meta_ts, 10);
        if (isNaN(metaTs)) {
            metaTs = 0;
        }
        return (live * 1000000000000) + (registered * 100000000000) + (rank * 100000000) + (inRoom * 1000000) + metaTs;
    }
    return score(a) - score(b);
}
function removePresenceUserById(userId, options) {
    var safeId = String(userId || "");
    var removedUser = null;
    if (!safeId) {
        return null;
    }
    delete queuedUserUiUpdates[safeId];
    delete queuedUserUiUpdateFlags[safeId];
    delete presenceUserCardSignatureCache[safeId];
    delete presenceUserChatSignatureCache[safeId];
    delete presenceUserCardPartsCache[safeId];
    delete deferredPresenceUserCardUpdates[safeId];
    if (ucach[safeId]) {
        removedUser = ucach[safeId];
    }
    if (ux[safeId]) {
        ux[safeId].remove();
    }
    delete ux[safeId];
    delete ucach[safeId];
    for (var i = users.length - 1; i >= 0; i--) {
        if (String(users[i] && users[i].id || "") === safeId) {
            if (!removedUser) {
                removedUser = users[i];
            }
            users.splice(i, 1);
        }
    }
    removePresenceUserByLidIndex(removedUser);
    wclose(safeId);
    if (options && options.syncRoomCounts === true && removedUser) {
        syncRoomCountsForPresenceTransition(removedUser, null);
    }
    return removedUser;
}
function removeDuplicatePresenceUsers(targetUser, preserveId) {
    var identityKey = getPresenceIdentityKeyClient(targetUser);
    var safePreserveId = String(preserveId || targetUser && targetUser.id || "");
    if (!identityKey && !(targetUser && (targetUser.uid || targetUser.lid || targetUser.idreg))) {
        return;
    }
    $.each((users || []).slice(0), function (i, existingUser) {
        if (!existingUser || !existingUser.id) {
            return;
        }
        var existingId = String(existingUser.id || "");
        if (existingId === safePreserveId) {
            return;
        }
        if (identityKey && getPresenceIdentityKeyClient(existingUser) === identityKey) {
            removePresenceUserById(existingId, {
                syncRoomCounts: true
            });
            return;
        }
        if (sharesPresenceIdentityClient(existingUser, targetUser)) {
            removePresenceUserById(existingId, {
                syncRoomCounts: true
            });
        }
    });
}
function upsertPresenceUser(user) {
    if (!user || !user.id) {
        return;
    }
    var safeId = String(user.id);
    var previousUser = ucach[safeId] || null;
    removeDuplicatePresenceUsers(user, safeId);
    var replaced = false;
    for (var i = 0; i < users.length; i++) {
        if (String(users[i] && users[i].id || "") === safeId) {
            previousUser = users[i] || previousUser;
            users[i] = user;
            replaced = true;
            break;
        }
    }
    ucach[safeId] = user;
    if (!replaced) {
        users.push(user);
    }
    if (previousUser && normalizePresenceLidKey(previousUser.lid) !== normalizePresenceLidKey(user.lid)) {
        removePresenceUserByLidIndex(previousUser);
    }
    syncRoomCountsForPresenceTransition(previousUser, user);
    cachePresenceUserByLid(user);
    appTrace("presence:upsert", {
        id: safeId,
        lid: user.lid || "",
        uid: user.uid || "",
        idreg: user.idreg || "",
        roomid: user.roomid || null,
        stat: user.stat,
        offline: user.offline === true,
        replaced: replaced,
        usersCount: users.length
    });
    presenceConsoleTrace("presence:upsert", {
        id: safeId,
        lid: user.lid || "",
        uid: user.uid || "",
        idreg: user.idreg || "",
        roomid: user.roomid || null,
        stat: user.stat,
        offline: user.offline === true,
        replaced: replaced,
        usersCount: users.length
    });
}
function getuserbyname(username) {
    return $.grep(users, function (value) {
        return value.username == username;
    })[0];
}
function getuser(id) {
    return ucach[id];
}
function getroom(id) {
    if (typeof window.__appRealGetRoom === "function") {
        return window.__appRealGetRoom(id);
    }
    return rcach[id];
}
function wclose(id) {
    ensureAppUiLoaded().then(function () {
        if (typeof window.__appRealWClose === "function") {
            window.__appRealWClose(id);
        }
    }).catch(function () { });
}
function hash(key, seed) {
    var remainder, bytes, h1, h1b, c1, c2, k1, i;
    key = key.join("");
    remainder = key.length & 3;
    bytes = key.length - remainder;
    h1 = seed;
    c1 = 0xcc9e2d51;
    c2 = 0x1b873593;
    i = 0;
    while (i < bytes) {
        k1 = (key.charCodeAt(i) & 0xff) | ((key.charCodeAt(++i) & 0xff) << 8) | ((key.charCodeAt(++i) & 0xff) << 36) | ((key.charCodeAt(++i) & 0xff) << 24);
        ++i;
        k1 = ((k1 & 0xffff) * c1 + ((((k1 >>> 36) * c1) & 0xffff) << 36)) & 0xffffffff;
        k1 = (k1 << 15) | (k1 >>> 17);
        k1 = ((k1 & 0xffff) * c2 + ((((k1 >>> 36) * c2) & 0xffff) << 36)) & 0xffffffff;
        h1 ^= k1;
        h1 = (h1 << 13) | (h1 >>> 19);
        h1b = ((h1 & 0xffff) * 5 + ((((h1 >>> 36) * 5) & 0xffff) << 36)) & 0xffffffff;
        h1 = (h1b & 0xffff) + 0x6b64 + ((((h1b >>> 36) + 0xe654) & 0xffff) << 36);
    }
    k1 = 0;
    switch (remainder) {
        case 3:
            k1 ^= (key.charCodeAt(i + 2) & 0xff) << 36;
        case 2:
            k1 ^= (key.charCodeAt(i + 1) & 0xff) << 8;
        case 1:
            k1 ^= key.charCodeAt(i) & 0xff;
            k1 = ((k1 & 0xffff) * c1 + ((((k1 >>> 36) * c1) & 0xffff) << 36)) & 0xffffffff;
            k1 = (k1 << 15) | (k1 >>> 17);
            k1 = ((k1 & 0xffff) * c2 + ((((k1 >>> 36) * c2) & 0xffff) << 36)) & 0xffffffff;
            h1 ^= k1;
    }
    h1 ^= key.length;
    h1 ^= h1 >>> 36;
    h1 = ((h1 & 0xffff) * 0x85ebca6b + ((((h1 >>> 36) * 0x85ebca6b) & 0xffff) << 36)) & 0xffffffff;
    h1 ^= h1 >>> 13;
    h1 = ((h1 & 0xffff) * 0xc2b2ae35 + ((((h1 >>> 36) * 0xc2b2ae35) & 0xffff) << 36)) & 0xffffffff;
    h1 ^= h1 >>> 36;
    return (h1 >>> 0).toString(36);
}
function ccode() {
    try {
        var c = Math.ceil(new Date().getTime() / (1000 * 60 * 90)).toString(36);
        c = c + c.split("").reverse().join("");
        if (getv("sx") != "") {
            c = getv("sx");
        } else {
            setv("sx", c);
        }
        return c;
    } catch (err) {
        return "ERR";
    }
}
function onvnot(vnot, id) {
    ensureAppPmUiLoaded().then(function () {
        if (typeof window.__appRealOnVoiceNote === "function") {
            window.__appRealOnVoiceNote(vnot, id);
        }
    }).catch(function () { });
}
function openw(id, open) {
    ensureAppPmUiLoaded().then(function () {
        if (typeof window.__appRealOpenWindow === "function") {
            window.__appRealOpenWindow(id, open);
        }
    }).catch(function () { });
}
function popover(el, data, pos) {
    ensureAppUiLoaded().then(function () {
        if (typeof window.__appRealPopover === "function") {
            window.__appRealPopover(el, data, pos);
        }
    }).catch(function () { });
}
function msgs() {
    if (typeof window.__appRealMsgs === "function") {
        return window.__appRealMsgs();
    }
    ensureAppUiLoaded().catch(function () { });
}
var uhd = "*";
function uhead() {
    if (typeof window.__appRealUHead === "function") {
        return window.__appRealUHead();
    }
    ensureAppUiLoaded().catch(function () { });
    if (uhd == "*") {
        uhd = $("#uhead").html();
    }
    return uhd;
}
function loadpro() {
    if (typeof window.__appRealLoadPro === "function") {
        return window.__appRealLoadPro();
    }
    ensureAppBootstrapLoaded().then(function () {
        if (typeof window.__appRealLoadPro === "function") {
            window.__appRealLoadPro();
        }
    }).catch(function () { });
}
function getCSSRule(ruleName, deleteFlag) {
    if (typeof window.__appRealGetCSSRule === "function") {
        return window.__appRealGetCSSRule(ruleName, deleteFlag);
    }
    ensureAppStorageLoaded().catch(function () { });
    ruleName = String(ruleName || "").toLowerCase();
    return false;
}
function killCSSRule(ruleName) {
    if (typeof window.__appRealKillCSSRule === "function") {
        return window.__appRealKillCSSRule(ruleName);
    }
    ensureAppStorageLoaded().catch(function () { });
    return getCSSRule(ruleName, "delete");
}
function addCSSRule(ruleName) {
    if (typeof window.__appRealAddCSSRule === "function") {
        return window.__appRealAddCSSRule(ruleName);
    }
    ensureAppStorageLoaded().catch(function () { });
    return getCSSRule(ruleName);
}
function sendpic() {
    ensureAppUploadLoaded().then(function () {
        if (typeof window.__appRealSendPic === "function") {
            window.__appRealSendPic();
        }
    }).catch(function () { });
}
function sendpic2() {
    ensureAppUploadLoaded().then(function () {
        if (typeof window.__appRealSendPic2 === "function") {
            window.__appRealSendPic2();
        }
    }).catch(function () { });
}
function sendpicroom(id) {
    ensureAppUploadLoaded().then(function () {
        if (typeof window.__appRealSendPicRoom === "function") {
            window.__appRealSendPicRoom(id);
        }
    }).catch(function () { });
}

function sendfile(id, onsend, options) {
    ensureAppUploadLoaded().then(function () {
        if (typeof window.__appRealSendFile === "function") {
            window.__appRealSendFile(id, onsend, options);
        }
    }).catch(function () { });
}

function sendfile2(id, onsend, options) {
    ensureAppUploadLoaded().then(function () {
        if (typeof window.__appRealSendFile2 === "function") {
            window.__appRealSendFile2(id, onsend, options);
        }
    }).catch(function () { });
}
function encode(e) {
    if (typeof window.__appRealEncode === "function") {
        return window.__appRealEncode(e);
    }
    ensureAppStorageLoaded().catch(function () { });
    return encodeURIComponent(e).split("'").join("%27");
}
function decode(e) {
    if (typeof window.__appRealDecode === "function") {
        return window.__appRealDecode(e);
    }
    ensureAppStorageLoaded().catch(function () { });
    return decodeURIComponent(e);
}
function isls() {
    if (typeof window.__appRealIsls === "function") {
        return window.__appRealIsls();
    }
    ensureAppStorageLoaded().catch(function () { });
    return "undefined" != typeof Storage;
}
function setv(e, t) {
    if (typeof window.__appRealSetv === "function") {
        return window.__appRealSetv(e, t);
    }
    ensureAppStorageLoaded().catch(function () { });
    isls() ? localStorage.setItem(e, t) : setCookie(e, t);
}
function getv(e) {
    if (typeof window.__appRealGetv === "function") {
        return window.__appRealGetv(e);
    }
    ensureAppStorageLoaded().catch(function () { });
    if (isls()) {
        var t = localStorage.getItem(e);
        return ("null" == t || null == t) && (t = ""), t;
    }
    return getCookie(e);
}
function setCookie(e, t) {
    if (typeof window.__appRealSetCookie === "function") {
        return window.__appRealSetCookie(e, t);
    }
    ensureAppStorageLoaded().catch(function () { });
    var o = new Date();
    o.setTime(o.getTime() + 28771200000);
    var n = "expires=" + o.toUTCString();
    document.cookie = e + "=" + encode(t) + "; " + n;
}
function getCookie(e) {
    if (typeof window.__appRealGetCookie === "function") {
        return window.__appRealGetCookie(e);
    }
    ensureAppStorageLoaded().catch(function () { });
    for (var t, o = e + "=", n = document.cookie.split(";"), d = 0; d < n.length; d++) {
        for (t = n[d]; " " == t.charAt(0);) t = t.substring(1);
        if (-1 != t.indexOf(o)) return decode(t.substring(o.length, t.length));
    }
    return "";
}
async function fg(e) { if (typeof window.__appRealFg === "function") { return window.__appRealFg(e); } await ensureAppStageRtcLoaded(); if (typeof window.__appRealFg === "function") { return window.__appRealFg(e); } }
async function fh(e) { if (typeof window.__appRealFh === "function") { return window.__appRealFh(e); } await ensureAppStageRtcLoaded(); if (typeof window.__appRealFh === "function") { return window.__appRealFh(e); } }
async function fi(e) { if (typeof window.__appRealFi === "function") { return window.__appRealFi(e); } await ensureAppStageRtcLoaded(); if (typeof window.__appRealFi === "function") { return window.__appRealFi(e); } }
function fk(e, t, o) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFk === "function") { window.__appRealFk(e, t, o); } }).catch(function () { }); }
function fl(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFl === "function") { window.__appRealFl(e); } }).catch(function () { }); }
function fs(e) { ensureAppStageRtcLoaded().then(function () { if (typeof window.__appRealFs === "function") { window.__appRealFs(e); } }).catch(function () { }); }
uf = {
    kw: "الكويت",
    et: "إثيوبيا",
    az: "أذربيجان",
    am: "أرمينيا",
    aw: "أروبا",
    er: "إريتريا",
    es: "أسبانيا",
    au: "أستراليا",
    ee: "إستونيا",
    il: "فلسطين",
    af: "أفغانستان",
    ec: "إكوادور",
    ar: "الأرجنتين",
    jo: "الأردن",
    ae: "الإمارات العربية المتحدة",
    al: "ألبانيا",
    bh: "مملكة البحرين",
    br: "البرازيل",
    pt: "البرتغال",
    ba: "البوسنة والهرسك",
    ga: "الجابون",
    dz: "الجزائر",
    dk: "الدانمارك",
    cv: "الرأس الأخضر",
    ps: "فلسطين",
    sv: "السلفادور",
    sn: "السنغال",
    sd: "السودان",
    se: "السويد",
    so: "الصومال",
    cn: "الصين",
    iq: "العراق",
    ph: "الفلبين",
    cm: "الكاميرون",
    cg: "الكونغو",
    cd: "جمهورية الكونغو الديمقراطية",
    de: "ألمانيا",
    hu: "المجر",
    ma: "المغرب",
    mx: "المكسيك",
    sa: "المملكة العربية السعودية",
    uk: "المملكة المتحدة",
    gb: "المملكة المتحدة",
    no: "النرويج",
    at: "النمسا",
    ne: "النيجر",
    in: "الهند",
    us: "الولايات المتحدة",
    jp: "اليابان",
    ye: "اليمن",
    gr: "اليونان",
    ag: "أنتيغوا وبربودا",
    id: "إندونيسيا",
    ao: "أنغولا",
    ai: "أنغويلا",
    uy: "أوروجواي",
    uz: "أوزبكستان",
    ug: "أوغندا",
    ua: "أوكرانيا",
    ir: "إيران",
    ie: "أيرلندا",
    is: "أيسلندا",
    it: "إيطاليا",
    pg: "بابوا-غينيا الجديدة",
    py: "باراجواي",
    bb: "باربادوس",
    pk: "باكستان",
    pw: "بالاو",
    bm: "برمودا",
    bn: "بروناي",
    be: "بلجيكا",
    bg: "بلغاريا",
    bd: "بنجلاديش",
    pa: "بنما",
    bj: "بنين",
    bt: "بوتان",
    bw: "بوتسوانا",
    pr: "بورتو ريكو",
    bf: "بوركينا فاسو",
    bi: "بوروندي",
    pl: "بولندا",
    bo: "بوليفيا",
    pf: "بولينزيا الفرنسية",
    pe: "بيرو",
    by: "بيلاروس",
    bz: "بيليز",
    th: "تايلاند",
    tw: "تايوان",
    tm: "تركمانستان",
    tr: "تركيا",
    tt: "ترينيداد وتوباجو",
    td: "تشاد",
    cl: "تشيلي",
    tz: "تنزانيا",
    tg: "توجو",
    tv: "توفالو",
    tk: "توكيلاو",
    to: "تونجا",
    tn: "تونس",
    tp: "تيمور الشرقية",
    jm: "جامايكا",
    gm: "جامبيا",
    gl: "جرينلاند",
    pn: "جزر البتكارين",
    bs: "جزر البهاما",
    km: "جزر القمر",
    cf: "أفريقيا الوسطى",
    cz: "جمهورية التشيك",
    do: "جمهورية الدومينيكان",
    za: "جنوب أفريقيا",
    gt: "جواتيمالا",
    gp: "جواديلوب",
    gu: "جوام",
    ge: "جورجيا",
    gs: "جورجيا الجنوبية",
    gy: "جيانا",
    gf: "جيانا الفرنسية",
    dj: "جيبوتي",
    je: "جيرسي",
    gg: "جيرنزي",
    va: "دولة الفاتيكان",
    dm: "دومينيكا",
    rw: "رواندا",
    ru: "روسيا",
    ro: "رومانيا",
    re: "ريونيون",
    zm: "زامبيا",
    zw: "زيمبابوي",
    ws: "ساموا",
    sm: "سان مارينو",
    sk: "سلوفاكيا",
    si: "سلوفينيا",
    sg: "سنغافورة",
    sz: "سوازيلاند",
    sy: "سوريا",
    sr: "سورينام",
    ch: "سويسرا",
    sl: "سيراليون",
    lk: "سيريلانكا",
    sc: "سيشل",
    rs: "صربيا",
    tj: "طاجيكستان",
    om: "عمان",
    gh: "غانا",
    gd: "غرينادا",
    gn: "غينيا",
    gq: "غينيا الاستوائية",
    gw: "غينيا بيساو",
    vu: "فانواتو",
    fr: "فرنسا",
    ve: "فنزويلا",
    fi: "فنلندا",
    vn: "فيتنام",
    cy: "قبرص",
    qa: "قطر",
    kg: "قيرقيزستان",
    kz: "كازاخستان",
    nc: "كاليدونيا الجديدة",
    kh: "كامبوديا",
    hr: "كرواتيا",
    ca: "كندا",
    cu: "كوبا",
    ci: "ساحل العاج",
    kr: "كوريا",
    kp: "كوريا الشمالية",
    cr: "كوستاريكا",
    co: "كولومبيا",
    ki: "كيريباتي",
    ke: "كينيا",
    lv: "لاتفيا",
    la: "لاوس",
    lb: "لبنان",
    li: "لشتنشتاين",
    lu: "لوكسمبورج",
    ly: "ليبيا",
    lr: "ليبيريا",
    lt: "ليتوانيا",
    ls: "ليسوتو",
    mq: "مارتينيك",
    mo: "ماكاو",
    fm: "ماكرونيزيا",
    mw: "مالاوي",
    mt: "مالطا",
    ml: "مالي",
    my: "ماليزيا",
    yt: "مايوت",
    mg: "مدغشقر",
    eg: "مصر",
    mk: "مقدونيا، يوغوسلافيا",
    mn: "منغوليا",
    mr: "موريتانيا",
    mu: "موريشيوس",
    mz: "موزمبيق",
    md: "مولدوفا",
    mc: "موناكو",
    ms: "مونتسيرات",
    me: "مونتينيغرو",
    mm: "ميانمار",
    na: "ناميبيا",
    nr: "ناورو",
    np: "نيبال",
    ng: "نيجيريا",
    ni: "نيكاراجوا",
    nu: "نيوا",
    nz: "نيوزيلندا",
    ht: "هايتي",
    hn: "هندوراس",
    nl: "هولندا",
    hk: "هونغ كونغ",
    wf: "واليس وفوتونا",
};
mime = {
    mov: "video/mov",
    aac: "audio/aac",
    m4a: "audio/m4a",
    avi: "video/x-msvideo",
    gif: "image/gif",
    ico: "image/x-icon",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    mid: "audio/midi",
    midi: "audio/midi",
    mp2: "audio/mpeg",
    mp3: "audio/mpeg",
    mp4: "video/mp4",
    mpa: "video/mpeg",
    mpe: "video/mpeg",
    mpeg: "video/mpeg",
    oga: "audio/ogg",
    ogv: "video/ogg",
    png: "image/png",
    svg: "image/svg+xml",
    tif: "image/tiff",
    tiff: "image/tiff",
    wav: "audio/x-wav",
    weba: "audio/webm",
    webm: "video/webm",
    webp: "image/webp",
    "3gp": "video/3gpp",
    "3gp2": "video/3gpp2",
};
function stors(stor) {
    ensureAppSocialLoaded().then(function () {
        if (stors !== window.__storsDeferredLoader) {
            stors(stor);
        }
    }).catch(function () { });
}
window.__storsDeferredLoader = stors;

var __appMessageRenderLoaderPromise = null;
function ensureAppMessageRenderLoaded() {
    if (window.__appMessageRenderReady) {
        return Promise.resolve(true);
    }
    if (__appMessageRenderLoaderPromise) {
        return __appMessageRenderLoaderPromise;
    }
    __appMessageRenderLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-message-render="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appMessageRenderReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appMessageRenderLoaderPromise = null;
                reject(new Error("Failed to load message render bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-message-render.js?v=20260508-room-actions-responsive-3";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-message-render", "1");
        script.onload = function () {
            window.__appMessageRenderReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appMessageRenderLoaderPromise = null;
            reject(new Error("Failed to load message render bundle"));
        };
        document.head.appendChild(script);
    });
    return __appMessageRenderLoaderPromise;
}

var __appRoomsLoaderPromise = null;
function ensureAppRoomsLoaded() {
    if (window.__appRoomsReady) {
        return Promise.resolve(true);
    }
    if (__appRoomsLoaderPromise) {
        return __appRoomsLoaderPromise;
    }
    __appRoomsLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-rooms="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appRoomsReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appRoomsLoaderPromise = null;
                reject(new Error("Failed to load rooms bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = buildVersionedBundleSrc("/js/app-rooms.js", "20260328-room-card-mode-ui-1");
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-rooms", "1");
        script.onload = function () {
            window.__appRoomsReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appRoomsLoaderPromise = null;
            reject(new Error("Failed to load rooms bundle"));
        };
        document.head.appendChild(script);
    });
    return __appRoomsLoaderPromise;
}

var __appUiLoaderPromise = null;
function ensureAppUiLoaded() {
    if (window.__appUiReady) {
        return Promise.resolve(true);
    }
    if (__appUiLoaderPromise) {
        return __appUiLoaderPromise;
    }
    __appUiLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-ui="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appUiReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appUiLoaderPromise = null;
                reject(new Error("Failed to load UI bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-ui.js?z1";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-ui", "1");
        script.onload = function () {
            window.__appUiReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appUiLoaderPromise = null;
            reject(new Error("Failed to load UI bundle"));
        };
        document.head.appendChild(script);
    });
    return __appUiLoaderPromise;
}

var __appUploadLoaderPromise = null;
function ensureAppUploadLoaded() {
    if (window.__appUploadReady) {
        return Promise.resolve(true);
    }
    if (__appUploadLoaderPromise) {
        return __appUploadLoaderPromise;
    }
    __appUploadLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-upload="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appUploadReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appUploadLoaderPromise = null;
                reject(new Error("Failed to load upload bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-upload.js?z1";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-upload", "1");
        script.onload = function () {
            window.__appUploadReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appUploadLoaderPromise = null;
            reject(new Error("Failed to load upload bundle"));
        };
        document.head.appendChild(script);
    });
    return __appUploadLoaderPromise;
}

var __appBundleVersionToken = null;
function getAppBundleVersionToken() {
    if (__appBundleVersionToken !== null) {
        return __appBundleVersionToken;
    }
    var token = "";
    try {
        if (window.APP_BUNDLE_VERSION) {
            token = String(window.APP_BUNDLE_VERSION).trim();
        }
        if (!token) {
            var currentAppScript = document.querySelector('script[src*="/js/app.js"]');
            if (currentAppScript && currentAppScript.src) {
                var appUrl = new URL(currentAppScript.src, window.location.origin);
                token = String(appUrl.searchParams.get("v") || "").trim();
            }
        }
    } catch (e) {
        token = "";
    }
    __appBundleVersionToken = token;
    return __appBundleVersionToken;
}
function buildVersionedBundleSrc(path, fallbackVersion) {
    var version = String(getAppBundleVersionToken() || fallbackVersion || "").trim();
    if (!version) {
        return path;
    }
    return path + (path.indexOf("?") === -1 ? "?v=" : "&v=") + encodeURIComponent(version);
}

var __appStageRtcLoaderPromise = null;
function ensureAppStageRtcLoaded() {
    if (window.__appStageRtcReady) {
        return Promise.resolve(true);
    }
    if (__appStageRtcLoaderPromise) {
        return __appStageRtcLoaderPromise;
    }
    __appStageRtcLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-stage-rtc="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appStageRtcReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appStageRtcLoaderPromise = null;
                reject(new Error("Failed to load stage rtc bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = buildVersionedBundleSrc("/js/app-stage-rtc.js", "20260508-stage-room-enabled-guard-2");
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-stage-rtc", "1");
        script.onload = function () {
            window.__appStageRtcReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appStageRtcLoaderPromise = null;
            reject(new Error("Failed to load stage rtc bundle"));
        };
        document.head.appendChild(script);
    });
    return __appStageRtcLoaderPromise;
}

var __appRuntimeLoaderPromise = null;
function ensureAppRuntimeLoaded() {
    if (window.__appRuntimeReady) {
        return Promise.resolve(true);
    }
    if (__appRuntimeLoaderPromise) {
        return __appRuntimeLoaderPromise;
    }
    __appRuntimeLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-runtime="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appRuntimeReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appRuntimeLoaderPromise = null;
                reject(new Error("Failed to load runtime bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = buildVersionedBundleSrc("/js/app-runtime.js", "20260508-presence-exit-cleanup-1");
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-runtime", "1");
        script.onload = function () {
            window.__appRuntimeReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appRuntimeLoaderPromise = null;
            appTrace("loader:runtime:error", script.src, "error");
            reject(new Error("Failed to load runtime bundle"));
        };
        document.head.appendChild(script);
    });
    return __appRuntimeLoaderPromise;
}

var __appLayoutLoaderPromise = null;
function ensureAppLayoutLoaded() {
    if (window.__appLayoutReady) {
        return Promise.resolve(true);
    }
    if (__appLayoutLoaderPromise) {
        return __appLayoutLoaderPromise;
    }
    __appLayoutLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-layout="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appLayoutReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appLayoutLoaderPromise = null;
                reject(new Error("Failed to load layout bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = buildVersionedBundleSrc("/js/app-layout.js", "20260508-room-time-refresh-1");
        script.async = true;
        script.defer = true;
        script.charset = "UTF-8";
        script.setAttribute("data-app-layout", "1");
        script.onload = function () {
            window.__appLayoutReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appLayoutLoaderPromise = null;
            appTrace("loader:layout:error", script.src, "error");
            reject(new Error("Failed to load layout bundle"));
        };
        document.head.appendChild(script);
    });
    return __appLayoutLoaderPromise;
}

var __appPmUiLoaderPromise = null;
function ensureAppPmUiLoaded() {
    if (window.__appPmUiReady) {
        return Promise.resolve(true);
    }
    if (__appPmUiLoaderPromise) {
        return __appPmUiLoaderPromise;
    }
    __appPmUiLoaderPromise = Promise.all([ensureAppUiLoaded(), ensureAppUsersLoaded()]).then(function () {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-app-pm-ui="1"]');
            if (existing) {
                existing.addEventListener("load", function () {
                    window.__appPmUiReady = true;
                    resolve(true);
                }, { once: true });
                existing.addEventListener("error", function () {
                    __appPmUiLoaderPromise = null;
                    reject(new Error("Failed to load PM UI bundle"));
                }, { once: true });
                return;
            }
            var script = document.createElement("script");
            script.src = buildVersionedBundleSrc("/js/app-pm-ui.js", "20260322-pm-video-call-layout-2");
            script.async = true;
            script.defer = true;
            script.setAttribute("data-app-pm-ui", "1");
            script.onload = function () {
                window.__appPmUiReady = true;
                resolve(true);
            };
            script.onerror = function () {
                __appPmUiLoaderPromise = null;
                appTrace("loader:pm-ui:error", script.src, "error");
                reject(new Error("Failed to load PM UI bundle"));
            };
            document.head.appendChild(script);
        });
    });
    return __appPmUiLoaderPromise;
}

var __appRoomAdminLoaderPromise = null;
function ensureAppRoomAdminLoaded() {
    if (window.__appRoomAdminReady) {
        return Promise.resolve(true);
    }
    if (__appRoomAdminLoaderPromise) {
        return __appRoomAdminLoaderPromise;
    }
    __appRoomAdminLoaderPromise = ensureAppRoomsLoaded().then(function () {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-app-room-admin="1"]');
            if (existing) {
                existing.addEventListener("load", function () {
                    window.__appRoomAdminReady = true;
                    resolve(true);
                }, { once: true });
                existing.addEventListener("error", function () {
                    __appRoomAdminLoaderPromise = null;
                    reject(new Error("Failed to load room admin bundle"));
                }, { once: true });
                return;
            }
            var script = document.createElement("script");
            script.src = "/js/app-room-admin.js?z3-global-room-admin";
            script.async = true;
            script.defer = true;
            script.setAttribute("data-app-room-admin", "1");
            script.onload = function () {
                window.__appRoomAdminReady = true;
                resolve(true);
            };
            script.onerror = function () {
                __appRoomAdminLoaderPromise = null;
                reject(new Error("Failed to load room admin bundle"));
            };
            document.head.appendChild(script);
        });
    });
    return __appRoomAdminLoaderPromise;
}

var __appUsersLoaderPromise = null;
function ensureAppUsersLoaded() {
    if (window.__appUsersReady) {
        return Promise.resolve(true);
    }
    if (__appUsersLoaderPromise) {
        return __appUsersLoaderPromise;
    }
    __appUsersLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-users="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appUsersReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appUsersLoaderPromise = null;
                reject(new Error("Failed to load users bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-users.js?v=20260501-auto-promotion-progress-1";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-users", "1");
        script.onload = function () {
            window.__appUsersReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appUsersLoaderPromise = null;
            reject(new Error("Failed to load users bundle"));
        };
        document.head.appendChild(script);
    });
    return __appUsersLoaderPromise;
}

var __appMessageEventsLoaderPromise = null;
function ensureAppMessageEventsLoaded() {
    if (window.__appMessageEventsReady) {
        return Promise.resolve(true);
    }
    if (__appMessageEventsLoaderPromise) {
        return __appMessageEventsLoaderPromise;
    }
    __appMessageEventsLoaderPromise = ensureAppMessageRenderLoaded().then(function () {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-app-message-events="1"]');
            if (existing) {
                existing.addEventListener("load", function () {
                    window.__appMessageEventsReady = true;
                    flushPendingOnDataCalls();
                    resolve(true);
                }, { once: true });
                existing.addEventListener("error", function () {
                    __appMessageEventsLoaderPromise = null;
                    reject(new Error("Failed to load message events bundle"));
                }, { once: true });
                return;
            }
            var script = document.createElement("script");
            script.src = buildVersionedBundleSrc("/js/app-message-events.js", "20260508-room-send-force-scroll-1");
            script.async = true;
            script.defer = true;
            script.setAttribute("data-app-message-events", "1");
            script.onload = function () {
                window.__appMessageEventsReady = true;
                flushPendingOnDataCalls();
                resolve(true);
            };
            script.onerror = function () {
                __appMessageEventsLoaderPromise = null;
                reject(new Error("Failed to load message events bundle"));
            };
            document.head.appendChild(script);
        });
    });
    return __appMessageEventsLoaderPromise;
}

var __appSendPmLoaderPromise = null;
function ensureAppSendPmLoaded() {
    if (window.__appSendPmReady) {
        return Promise.resolve(true);
    }
    if (__appSendPmLoaderPromise) {
        return __appSendPmLoaderPromise;
    }
    __appSendPmLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-send-pm="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appSendPmReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appSendPmLoaderPromise = null;
                reject(new Error("Failed to load PM sender bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-send-pm.js?z2-typing-sync";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-send-pm", "1");
        script.onload = function () {
            window.__appSendPmReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appSendPmLoaderPromise = null;
            reject(new Error("Failed to load PM sender bundle"));
        };
        document.head.appendChild(script);
    });
    return __appSendPmLoaderPromise;
}

var __appSendWallLoaderPromise = null;
function ensureAppSendWallLoaded() {
    if (window.__appSendWallReady) {
        return Promise.resolve(true);
    }
    if (__appSendWallLoaderPromise) {
        return __appSendWallLoaderPromise;
    }
    __appSendWallLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-send-wall="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appSendWallReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appSendWallLoaderPromise = null;
                reject(new Error("Failed to load wall sender bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-send-wall.js?z10-wall-tiktok-chat-feed";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-send-wall", "1");
        script.onload = function () {
            window.__appSendWallReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appSendWallLoaderPromise = null;
            reject(new Error("Failed to load wall sender bundle"));
        };
        document.head.appendChild(script);
    });
    return __appSendWallLoaderPromise;
}

var __appSendRoomLoaderPromise = null;
function ensureAppSendRoomLoaded() {
    if (window.__appSendRoomReady) {
        return Promise.resolve(true);
    }
    if (__appSendRoomLoaderPromise) {
        return __appSendRoomLoaderPromise;
    }
    __appSendRoomLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-send-room="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appSendRoomReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appSendRoomLoaderPromise = null;
                reject(new Error("Failed to load room sender bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-send-room.js?z23-room-send-cache-1";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-send-room", "1");
        script.onload = function () {
            window.__appSendRoomReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appSendRoomLoaderPromise = null;
            reject(new Error("Failed to load room sender bundle"));
        };
        document.head.appendChild(script);
    });
    return __appSendRoomLoaderPromise;
}

var __appSocialLoaderPromise = null;
function ensureAppSocialLoaded() {
    if (window.__appSocialReady) {
        return Promise.resolve(true);
    }
    if (__appSocialLoaderPromise) {
        return __appSocialLoaderPromise;
    }
    __appSocialLoaderPromise = new Promise(function (resolve, reject) {
        var existing = document.querySelector('script[data-app-social="1"]');
        if (existing) {
            existing.addEventListener("load", function () {
                window.__appSocialReady = true;
                resolve(true);
            }, { once: true });
            existing.addEventListener("error", function () {
                __appSocialLoaderPromise = null;
                reject(new Error("Failed to load app social bundle"));
            }, { once: true });
            return;
        }
        var script = document.createElement("script");
        script.src = "/js/app-social.js?z10-gift-popover-first-click";
        script.async = true;
        script.defer = true;
        script.setAttribute("data-app-social", "1");
        script.onload = function () {
            window.__appSocialReady = true;
            resolve(true);
        };
        script.onerror = function () {
            __appSocialLoaderPromise = null;
            reject(new Error("Failed to load app social bundle"));
        };
        document.head.appendChild(script);
    });
    return __appSocialLoaderPromise;
}

var __appMicProvidersLoaderPromise = null;
var __micProviderRuntimeLoaderPromise = null;
function refreshMicProviderRuntimeSetting() {
    if (__micProviderRuntimeLoaderPromise) {
        return __micProviderRuntimeLoaderPromise;
    }
    __micProviderRuntimeLoaderPromise = fetch("/micprovider.nd?ts=" + Date.now(), {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store"
    }).then(function (resp) {
        if (!resp.ok) {
            return null;
        }
        return resp.json();
    }).then(function (payload) {
        if (payload && payload.micProvider) {
            window.MIC_PROVIDER = normalizeMicProviderName(payload.micProvider);
            if (window.MIC_PROVIDER === "JITSI") {
                window.LIVEKIT_WS_URL = "";
                window.LIVEKIT_TOKEN = "";
                window.LIVEKIT_ROOM_NAME = "";
            }
        }
        return window.MIC_PROVIDER;
    }).catch(function () {
        return window.MIC_PROVIDER;
    });
    return __micProviderRuntimeLoaderPromise;
}
function ensureAppMicProvidersLoaded() {
    if (window.__appMicProvidersReady) {
        return Promise.resolve(true);
    }
    if (__appMicProvidersLoaderPromise) {
        return __appMicProvidersLoaderPromise;
    }
    __appMicProvidersLoaderPromise = refreshMicProviderRuntimeSetting().then(function () {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-app-mic-providers="1"]');
            if (existing) {
                existing.addEventListener("load", function () {
                    window.__appMicProvidersReady = true;
                    resolve(true);
                }, { once: true });
                existing.addEventListener("error", function () {
                    __appMicProvidersLoaderPromise = null;
                    reject(new Error("Failed to load app mic providers"));
                }, { once: true });
                return;
            }
            var script = document.createElement("script");
            script.src = buildVersionedBundleSrc("/js/app-mic-providers.js", "20260425-jitsi-no-livekit-3");
            script.async = true;
            script.defer = true;
            script.setAttribute("data-app-mic-providers", "1");
            script.onload = function () {
                window.__appMicProvidersReady = true;
                resolve(true);
            };
            script.onerror = function () {
                __appMicProvidersLoaderPromise = null;
                reject(new Error("Failed to load app mic providers"));
            };
            document.head.appendChild(script);
        });
    });
    return __appMicProvidersLoaderPromise;
}

function normalizeMicProviderName(value) {
    var raw = String(value || "").trim().toUpperCase();
    return (raw === "JITSI" || raw === "JISTI") ? "JITSI" : "LIVEKIT";
}

function getConfiguredMicProviderName() {
    return normalizeMicProviderName(window.MIC_PROVIDER || "LIVEKIT");
}

function resolveLiveKitRoomName(preferredRoomId) {
    var fromApp = preferredRoomId || (typeof myroom !== "undefined" ? myroom : null);
    if (fromApp !== null && fromApp !== undefined && String(fromApp).trim() !== "") {
        return "room:" + String(fromApp).trim();
    }
    if (window.LIVEKIT_ROOM_NAME && String(window.LIVEKIT_ROOM_NAME).trim() !== "") {
        return String(window.LIVEKIT_ROOM_NAME).trim();
    }
    return "";
}

var __mainDeferredLoader = async function (xxx) {
    await ensureAppMicProvidersLoaded();
    if (main !== __mainDeferredLoader) {
        return main(xxx);
    }
};
main = __mainDeferredLoader;

var __joinRoomDeferredLoader = async function () {
    await ensureAppMicProvidersLoaded();
    if (joinRoom !== __joinRoomDeferredLoader) {
        return joinRoom();
    }
};
joinRoom = __joinRoomDeferredLoader;

var __leaveRoomDeferredLoader = async function () {
    if (!window.__appMicProvidersReady && !__appMicProvidersLoaderPromise) {
        var el = document.getElementById("participants");
        var eln = document.getElementById("participantsn");
        if (el) {
            el.innerHTML = "";
        }
        if (eln) {
            eln.innerHTML = "";
        }
        __jitsiConnectedRoomName = "";
        __micProviderName = "";
        __livekitConnectedRoomName = "";
        updateMicProviderLabel();
        return;
    }
    await ensureAppMicProvidersLoaded();
    if (leaveRoom !== __leaveRoomDeferredLoader) {
        return leaveRoom();
    }
};
leaveRoom = __leaveRoomDeferredLoader;

ensureAppUsersLoaded().catch(function () { });
ensureAppMessageRenderLoaded().catch(function () { });
ensureAppMessageEventsLoaded().catch(function () { });
ensureAppRoomsLoaded().catch(function () { });
ensureAppRoomAdminLoaded().catch(function () { });
ensureAppUiLoaded().catch(function () { });
ensureAppPmUiLoaded().catch(function () { });
ensureAppBootstrapLoaded().catch(function () { });
ensureAppUploadLoaded().catch(function () { });
ensureAppStorageLoaded().catch(function () { });
ensureAppStageRtcLoaded().catch(function () { });
ensureAppRuntimeLoaded().catch(function () { });
ensureAppLayoutLoaded().catch(function () { });
ensureAppSendWallLoaded().catch(function () { });
ensureAppSendRoomLoaded().catch(function () { });


// --- NEW CARROM OVERLAY INTEGRATION ---
window.openCarromModal = function () {
    if (!myid) {
        alert("يجب تسجيل الدخول أولاً");
        return;
    }

    var u = typeof getuser === "function" ? getuser(myid) : null;
    var qName = "";
    var qAvatar = "";
    if (u) {
        qName = encodeURIComponent($("<div>").html(u.topic || "").text() || "");
        var rawAvatar = u.pic || "";
        if (rawAvatar && typeof brbAssetPath === "function") {
            rawAvatar = brbAssetPath(rawAvatar);
        } else if (rawAvatar && !rawAvatar.startsWith("http") && !rawAvatar.startsWith("/")) {
            rawAvatar = "/" + rawAvatar;
        }
        qAvatar = encodeURIComponent(rawAvatar);
    }

    var iframeSrc = "/carrom-game/carrom.html?t=" + Date.now() + "&name=" + qName + "&avatar=" + qAvatar;

    var overlay = $("#actualCarromProjectOverlay");
    if (!overlay.length) {
        // Create the overlay if it doesn't exist
        var overlayHtml =
            '<div id="actualCarromProjectOverlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:flex; flex-direction:column;">' +
            '<div style="background:#222; color:#fff; padding:10px; display:flex; justify-content:space-between; align-items:center;">' +
            '<span style="font-size:18px; font-weight:bold;">لعبة الكيرم</span>' +
            '<button type="button" class="btn btn-danger btn-sm" onclick="closeCarromModal()">إغلاق</button>' +
            '</div>' +
            '<div style="flex-grow:1; position:relative;">' +
            '<iframe id="actualCarromIframe" src="' + iframeSrc + '" style="width:100%; height:100%; border:none;" allowfullscreen></iframe>' +
            '</div>' +
            '</div>';
        overlay = $(overlayHtml).appendTo("body");
    } else {
        // If it already exists, update the src to pass new user details/refresh game
        $("#actualCarromIframe").attr("src", iframeSrc);
    }

    // Close other modals
    $(".modal").removeClass("in").hide().attr("aria-hidden", "true");
    $(".modal-backdrop").remove();

    overlay.show();
    $("body").addClass("carrom-overlay-open");
};

window.closeCarromModal = function () {
    $("#actualCarromIframe").attr("src", "about:blank");
    $("#actualCarromProjectOverlay").hide();
    $("body").removeClass("carrom-overlay-open");
    if (typeof window.__appFlushPausedRoomMessageBacklog === "function") {
        setTimeout(window.__appFlushPausedRoomMessageBacklog, 0);
    }
};
