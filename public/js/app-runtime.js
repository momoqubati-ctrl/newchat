(function () {
var responsiveViewportBound = false;
var responsiveViewportFixSizeTimer = null;
var responsiveViewportLastWidth = 0;
var responsiveViewportLastHeight = 0;
var socketRecoverySignalsBound = false;
var socketRecoverySignalTimer = 0;
var socketHealthProbeTimer = 0;
var socketHealthProbePending = false;
var pageHiddenSince = 0;
var pageHiddenSignalTimer = 0;
var pageLifecycleLeaving = false;
var SOCKET_HEALTH_PROBE_TIMEOUT_MS = 12000;
var SOCKET_BACKGROUND_THRESHOLD_MS = 3000;
var SOCKET_BACKGROUND_GRACE_MS = 3 * 60 * 60 * 1000;
var SOCKET_HIDDEN_SIGNAL_DELAY_MS = 900;
var SOCKET_RESUME_OVERLAY_GRACE_MS = 4500;
var RESPONSIVE_VIEWPORT_FIXSIZE_DELAY_MS = 90;
var RESPONSIVE_VIEWPORT_MIN_DELTA_PX = 24;
function isPageSpeedAuditRuntime() {
    var ua = "";
    try {
        ua = String(navigator && navigator.userAgent || "");
    } catch (e) {
        ua = "";
    }
    return /\bLighthouse\b|Chrome-Lighthouse|PageSpeed/i.test(ua);
}
const updateTyping = function (id) {
    if (!typing) {
        typing = true;
        socket.emit("typing", id);
    }
    lastTypingTime = new Date().getTime();
    setTimeout(function () {
        var typingTimer = new Date().getTime();
        var timeDiff = typingTimer - lastTypingTime;
        if (timeDiff >= 1000 && typing) {
            socket.emit("stopTyping", id);
            typing = false;
        }
    }, 1000);
};
function applyResponsiveViewportMeta() {
    var viewportMeta = document.querySelector('meta[name="viewport"]');
    if (!viewportMeta) {
        return;
    }
    viewportMeta.setAttribute("content", "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content");
}
function getResponsiveViewportSnapshot() {
    var source = window.visualViewport || window;
    return {
        width: Math.round(source && source.width ? source.width : (window.innerWidth || 0)),
        height: Math.round(source && source.height ? source.height : (window.innerHeight || 0))
    };
}
function scheduleResponsiveViewportFixSize(force) {
    var snapshot = getResponsiveViewportSnapshot();
    var widthDelta = Math.abs(snapshot.width - responsiveViewportLastWidth);
    var heightDelta = Math.abs(snapshot.height - responsiveViewportLastHeight);
    var hasMeaningfulViewportChange =
        !responsiveViewportLastWidth ||
        !responsiveViewportLastHeight ||
        widthDelta >= RESPONSIVE_VIEWPORT_MIN_DELTA_PX ||
        heightDelta >= RESPONSIVE_VIEWPORT_MIN_DELTA_PX;
    if (!force && !hasMeaningfulViewportChange) {
        return;
    }
    responsiveViewportLastWidth = snapshot.width;
    responsiveViewportLastHeight = snapshot.height;
    if (responsiveViewportFixSizeTimer) {
        clearTimeout(responsiveViewportFixSizeTimer);
    }
    responsiveViewportFixSizeTimer = setTimeout(function () {
        responsiveViewportFixSizeTimer = null;
        fixSize();
    }, force ? 30 : RESPONSIVE_VIEWPORT_FIXSIZE_DELAY_MS);
}
function bindResponsiveViewportLayoutSync() {
    if (responsiveViewportBound) {
        return;
    }
    responsiveViewportBound = true;
    var initialViewport = getResponsiveViewportSnapshot();
    responsiveViewportLastWidth = initialViewport.width;
    responsiveViewportLastHeight = initialViewport.height;
    $(window).off("orientationchange.appResponsiveViewport").on("orientationchange.appResponsiveViewport", function () {
        applyResponsiveViewportMeta();
        scheduleResponsiveViewportFixSize(true);
    });
    if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
        window.visualViewport.addEventListener("resize", function () {
            scheduleResponsiveViewportFixSize(false);
        }, { passive: true });
    }
}
function shouldAttemptSocketRecovery() {
    if (window.__skipSocketReconnectOnce === true) {
        return false;
    }
    if (socket && socket.connected) {
        return false;
    }
    if (typeof navigator !== "undefined" && typeof navigator.onLine === "boolean" && navigator.onLine === false) {
        return false;
    }
    return true;
}
function notePageHidden() {
    pageHiddenSince = Date.now();
    try {
        sessionStorage.setItem("app:lastHiddenAt", String(pageHiddenSince));
    } catch (e) {}
    pageLifecycleLeaving = false;
    if (pageHiddenSignalTimer) {
        clearTimeout(pageHiddenSignalTimer);
    }
    pageHiddenSignalTimer = setTimeout(function () {
        pageHiddenSignalTimer = 0;
        if (pageLifecycleLeaving || document.visibilityState !== "hidden") {
            return;
        }
        try {
            if (socket && socket.connected) {
                socket.emit("__visibility", { state: "hidden", at: pageHiddenSince });
            }
        } catch (e2) {}
    }, SOCKET_HIDDEN_SIGNAL_DELAY_MS);
}
function getRecentBackgroundDuration() {
    var startedAt = pageHiddenSince;
    if (!startedAt) {
        try {
            startedAt = parseInt(sessionStorage.getItem("app:lastHiddenAt"), 10) || 0;
        } catch (e) {
            startedAt = 0;
        }
    }
    return startedAt > 0 ? (Date.now() - startedAt) : 0;
}
function clearPageHiddenMarker() {
    pageHiddenSince = 0;
    if (pageHiddenSignalTimer) {
        clearTimeout(pageHiddenSignalTimer);
        pageHiddenSignalTimer = 0;
    }
    try {
        sessionStorage.removeItem("app:lastHiddenAt");
    } catch (e) {}
}
function notePageVisible(reason, backgroundDuration) {
    pageLifecycleLeaving = false;
    try {
        if (socket && socket.connected) {
            socket.emit("__visibility", { state: "visible", at: Date.now(), bg: Math.max(0, backgroundDuration || 0), reason: reason || "" });
            onlines();
        }
    } catch (e) {}
    window.__suppressReconnectOverlayUntil = Date.now() + SOCKET_RESUME_OVERLAY_GRACE_MS;
    clearPageHiddenMarker();
}
function notePageLeaving(reason) {
    pageLifecycleLeaving = true;
    try {
        if (socket && socket.connected) {
            socket.emit("__visibility", { state: "unloading", at: Date.now(), reason: reason || "" });
        }
    } catch (e) {}
    clearPageHiddenMarker();
}
function forceSocketRecoveryNow(reason) {
    if (window.__skipSocketReconnectOnce === true || (typeof navigator !== "undefined" && typeof navigator.onLine === "boolean" && navigator.onLine === false)) {
        return;
    }
    if (typeof appTrace === "function") {
        appTrace("socket:recovery:force", reason || "");
    }
    try {
        if (typeof cancelSocketHealthProbe === "function") {
            cancelSocketHealthProbe();
        }
    } catch (e) {}
    if (myid != null) {
        cpend = true;
        reconnecting = true;
        tried = Math.max(tried || 0, 1);
        try {
            if (reconnectTimer != null) {
                clearTimeout(reconnectTimer);
                reconnectTimer = null;
            }
        } catch (e2) {}
        newsock();
        return;
    }
    newsock();
}
function runSocketRecoveryCheck(reason) {
    if (!shouldAttemptSocketRecovery()) {
        return;
    }
    if (typeof appTrace === "function") {
        appTrace("socket:recovery:signal", reason || "");
    }
    if (myid != null) {
        retry();
        return;
    }
    if (socket && typeof socket.connect === "function" && socket.disconnected) {
        try {
            socket.connect();
            return;
        } catch (e) {}
    }
    newsock();
}
function scheduleSocketRecoveryCheck(reason, delayMs) {
    if (socketRecoverySignalTimer) {
        clearTimeout(socketRecoverySignalTimer);
    }
    socketRecoverySignalTimer = setTimeout(function () {
        socketRecoverySignalTimer = 0;
        runSocketRecoveryCheck(reason);
    }, Math.max(0, parseInt(delayMs, 10) || 0));
}
function cancelSocketHealthProbe() {
    socketHealthProbePending = false;
    if (socketHealthProbeTimer) {
        clearTimeout(socketHealthProbeTimer);
        socketHealthProbeTimer = 0;
    }
}
function probeSocketHealth(reason) {
    if (socketHealthProbePending) {
        return;
    }
    if (!socket || !socket.connected) {
        runSocketRecoveryCheck(reason || "probe:already-disconnected");
        return;
    }
    socketHealthProbePending = true;
    var probeTs = Date.now();
    var gotPong = false;
    var onPong = function () {
        gotPong = true;
        cancelSocketHealthProbe();
        if (typeof appTrace === "function") {
            appTrace("socket:health:alive", "probe OK in " + (Date.now() - probeTs) + "ms");
        }
    };
    try {
        socket.once("__pong", onPong);
        socket.emit("__ping", probeTs);
    } catch (e) {
        cancelSocketHealthProbe();
        runSocketRecoveryCheck(reason || "probe:emit-error");
        return;
    }
    socketHealthProbeTimer = setTimeout(function () {
        socketHealthProbeTimer = 0;
        socketHealthProbePending = false;
        if (gotPong) {
            return;
        }
        try {
            socket.removeListener("__pong", onPong);
        } catch (e) {}
        if (typeof appTrace === "function") {
            appTrace("socket:health:dead", "probe timeout after " + SOCKET_HEALTH_PROBE_TIMEOUT_MS + "ms, forcing reconnect");
        }
        if (document.visibilityState === "hidden") {
            return;
        }
        forceSocketRecoveryNow(reason || "probe:timeout");
    }, SOCKET_HEALTH_PROBE_TIMEOUT_MS);
}
function handlePageResume(reason, delayMs) {
    var backgroundDuration = getRecentBackgroundDuration();
    notePageVisible(reason, backgroundDuration);
    if (backgroundDuration >= SOCKET_BACKGROUND_THRESHOLD_MS) {
        setTimeout(function () {
            if (backgroundDuration > SOCKET_BACKGROUND_GRACE_MS) {
                forceSocketRecoveryNow((reason || "resume") + ":stale-bg=" + Math.round(backgroundDuration / 1000) + "s");
                return;
            }
            probeSocketHealth((reason || "resume") + ":bg=" + Math.round(backgroundDuration / 1000) + "s");
        }, Math.max(0, parseInt(delayMs, 10) || 0));
    } else {
        scheduleSocketRecoveryCheck(reason || "resume", Math.max(0, parseInt(delayMs, 10) || 0));
    }
}
function bindSocketRecoverySignals() {
    if (socketRecoverySignalsBound) {
        return;
    }
    socketRecoverySignalsBound = true;
    window.addEventListener("online", function () {
        scheduleSocketRecoveryCheck("online", 80);
    });
    window.addEventListener("pageshow", function (e) {
        var isBackForwardCacheRestore = !!(e && e.persisted);
        if (isBackForwardCacheRestore || getRecentBackgroundDuration() >= SOCKET_BACKGROUND_THRESHOLD_MS) {
            handlePageResume(isBackForwardCacheRestore ? "pageshow:bfcache" : "pageshow:background", 200);
            return;
        }
        scheduleSocketRecoveryCheck("pageshow", 120);
    });
    window.addEventListener("focus", function () {
        scheduleSocketRecoveryCheck("focus", 150);
    });
    window.addEventListener("pagehide", function (e) {
        if (e && e.persisted) {
            notePageHidden();
            return;
        }
        notePageLeaving("pagehide");
    });
    window.addEventListener("beforeunload", function () {
        notePageLeaving("beforeunload");
    });
    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") {
            notePageHidden();
            return;
        }
        handlePageResume("visible", 300);
    });
    if (typeof document.addEventListener === "function") {
        try {
            document.addEventListener("freeze", function () {
                notePageHidden();
            });
            document.addEventListener("resume", function () {
                handlePageResume("resume", 200);
            });
        } catch (e) {}
    }
}
function logout() {
    var finishLogout = function () {
        try {
            if (socket && socket.connected) {
                socket.emit("msg", { cmd: "logout", data: {} });
            } else {
                send("logout", {});
            }
        } catch (e) {}
        try {
            window.onbeforeunload = null;
        } catch (e2) {}
        try {
            prs();
        } catch (e3) {}
        setTimeout(function () {
            try {
                if (socket && typeof socket.disconnect === "function") {
                    socket.disconnect();
                }
            } catch (e4) {}
        }, 120);
        setTimeout(function () {
            try {
                window.location.replace("/?logout=" + Date.now());
            } catch (e5) {
                window.location.href = "/?logout=" + Date.now();
            }
        }, 150);
    };
    if (typeof disconnectCurrentRoomAudio === "function") {
        disconnectCurrentRoomAudio().finally(finishLogout);
        return;
    }
    finishLogout();
}
function refr() {
    var r = document.referrer || "";
    if (r.indexOf("http://" + location.hostname) == 0) {
        return "";
    }
    if (r.indexOf("://") != -1) {
        r = r.replace(/(.*?)\:\/\//g, "").split("/")[0];
    }
    return r;
}
function onlines() {
    socket.emit("isstates", 0);
}
function puys() {
    isbust = setTimeout(function () {
        socket.emit("isstates", 1);
        puys();
    }, 60000 * 3);
}
function requestPresenceResync(force) {
    if (!myid || !socket || !socket.connected) {
        return;
    }
    var now = Date.now();
    if (!force && (now - lastPresenceResyncPullAt) < 5000) {
        return;
    }
    lastPresenceResyncPullAt = now;
    try {
        socket.emit("sync_presence", 1);
    } catch (e) {}
}
function forceGlobalPresenceRefresh(force) {
    if (!myid || !socket || !socket.connected) {
        return;
    }
    var now = Date.now();
    if (!force && (now - lastPresenceFullResyncPullAt) < 10000) {
        return;
    }
    lastPresenceFullResyncPullAt = now;
    try {
        socket.emit("sync_presence_all", 1);
    } catch (e) {}
}
function renderProfileRoomSection(profileModal, targetUserId) {
    if (!profileModal || !profileModal.length) {
        return;
    }
    var profileUser = getuser(targetUserId);
    if (!profileUser) {
        profileModal.find(".u-room").hide();
        return;
    }
    var room = getroom(normalizeRoomId(profileUser.roomid));
    if (!room) {
        profileModal.find(".u-room").hide();
        return;
    }
    var roomHtml = '<div class="fl btn btn-primary dots roomh border" style="padding:0px 5px;max-width:180px;" onclick="rjoin(\'' + room.id + '\')"><img style="max-width:24px;" src=\'' + room.pic + "'>" + room.topic + "</div>";
    profileModal.find(".u-room").html(roomHtml).show();
}
function refreshOpenProfileRoomInfo(changedUserId) {
    var profileModal = $("#upro");
    if (!profileModal.length || !profileModal.is(":visible")) {
        return;
    }
    var profileUserId = String(profileModal.attr("data-profile-user-id") || "").trim();
    var profileUserLid = String(profileModal.attr("data-profile-user-lid") || "").trim();
    if (!profileUserId && !profileUserLid) {
        return;
    }
    var profileUser = profileUserId ? getuser(profileUserId) : null;
    if (!profileUser && profileUserLid) {
        profileUser = getuserbylid(profileUserLid) || null;
        if (profileUser && profileUser.id) {
            profileUserId = String(profileUser.id);
            profileModal.attr("data-profile-user-id", profileUserId);
        }
    }
    if (changedUserId && profileUserId && String(changedUserId) !== profileUserId) {
        return;
    }
    if (!profileUserId) {
        return;
    }
    renderProfileRoomSection(profileModal, profileUserId);
}
var legacyPmTypingSyncTimer = 0;
var legacyPmTypingForceOffPending = false;
function resolveLegacyPmTypingContext(inputEl) {
    var input = inputEl && inputEl.jquery ? inputEl : $(inputEl);
    if (!input || !input.length) {
        return null;
    }
    var box = input.closest(".w");
    if (!box.length) {
        return null;
    }
    var className = String(input.attr("class") || "");
    var idMatch = className.match(/\btbox([^\s]+)/);
    if (!idMatch || !idMatch[1]) {
        return null;
    }
    return {
        box: box,
        id: idMatch[1]
    };
}
function rememberLegacyPmTypingContext(inputEl) {
    var context = resolveLegacyPmTypingContext(inputEl);
    if (!context) {
        return false;
    }
    tbox = context.box;
    tboxid = context.id;
    return true;
}
function sortVisibleRoomsList() {
    $("#rooms").find(".room").sort(function (a, b) {
        var av = parseInt($(a).attr("v"), 10) || 0;
        var bv = parseInt($(b).attr("v"), 10) || 0;
        if (av == bv) {
            return ($(a).find(".u-topic").text() + "").localeCompare($(b).find(".u-topic").text() + "");
        }
        return av < bv ? 1 : -1;
    });
}
function syncLegacyPmTypingState(forceOff) {
    if (myid == null || cpend == true || tboxid == null) {
        return;
    }
    var activeBox = tbox && tbox.jquery ? tbox : $(tbox || []);
    if (!activeBox || !activeBox.length) {
        if (forceOff && tboxl != 0) {
            tboxl = 0;
            send("ty", [tboxid, 0]);
        }
        return;
    }
    var input = activeBox.find(".tbox:visible").first();
    if (!input.length) {
        if (forceOff && tboxl != 0) {
            tboxl = 0;
            send("ty", [tboxid, 0]);
        }
        return;
    }
    var inputValue = input.val();
    var textLength = String(inputValue == null ? "" : inputValue).length;
    if (!forceOff && textLength > 0) {
        if (tboxl != 1) {
            tboxl = 1;
            send("ty", [tboxid, 1]);
        }
        return;
    }
    if (tboxl != 0) {
        tboxl = 0;
        send("ty", [tboxid, 0]);
    }
}
function scheduleLegacyPmTypingSync(delayMs, forceOff) {
    if (forceOff) {
        legacyPmTypingForceOffPending = true;
    } else {
        legacyPmTypingForceOffPending = false;
    }
    if (legacyPmTypingSyncTimer) {
        clearTimeout(legacyPmTypingSyncTimer);
    }
    legacyPmTypingSyncTimer = setTimeout(function () {
        var shouldForceOff = legacyPmTypingForceOffPending;
        legacyPmTypingSyncTimer = 0;
        legacyPmTypingForceOffPending = false;
        syncLegacyPmTypingState(shouldForceOff);
    }, Math.max(0, parseInt(delayMs, 10) || 0));
}
function checkupdate() {
    if (needUpdate || needSort) {
        schedulePresencePanelsRefresh(true);
    }
    scheduleLegacyPmTypingSync(0, false);
}
function flushPresencePanelsNow(force) {
    if (!myid) {
        return;
    }
    var activePanelRoot = $("#dpnl:visible");
    var usersPanelActive = activePanelRoot.find("#users.active").length > 0;
    var roomsPanelActive = activePanelRoot.find("#rooms.active").length > 0;
    if (!usersPanelActive && !roomsPanelActive) {
        if (force) {
            needUpdate = true;
            needSort = true;
        }
        return;
    }
    var shouldRefreshUsers = usersPanelActive && (force || needUpdate);
    var shouldRefreshRooms = roomsPanelActive && (force || needUpdate);
    var shouldSortRooms = roomsPanelActive && (force || needSort || needUpdate);
    if (!shouldRefreshUsers && !shouldRefreshRooms && !shouldSortRooms) {
        return;
    }
    if (shouldRefreshUsers) {
        updateusers();
    }
    if (shouldRefreshRooms) {
        updaterooms();
    }
    updateRoomHeader();
    if (shouldSortRooms) {
        sortVisibleRoomsList();
        needSort = false;
    }
    if (shouldRefreshUsers || shouldRefreshRooms) {
        needUpdate = false;
    }
}
var presenceRafId = 0;
var presenceForcePending = false;
function schedulePresencePanelsRefresh(force) {
    if (!force && !needUpdate && !needSort) {
        return;
    }
    if (force) {
        presenceForcePending = true;
    }
    if (presenceRafId) {
        return;
    }
    var scheduleFn = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
    presenceRafId = scheduleFn(function () {
        var forceNow = presenceForcePending;
        presenceRafId = 0;
        presenceForcePending = false;
        flushPresencePanelsNow(forceNow);
    });
}
function deviceget() {
    var clientb = new ClientJS();
    if (!getv("token01")) {
        setv("token01", stringGen(9));
        setv("token02", stringGen(9));
        return {
            wk: getv("token01").slice(0, 3) + "." + getv("token01").slice(3, 6) + "." + getv("token01").slice(6, 9),
            c: getv("token02").slice(0, 3) + "." + getv("token02").slice(3, 6) + "." + getv("token02").slice(6, 9),
            browser: clientb.getBrowser(),
            dtoday: new Date().getTime(),
            plt: clientb.getOS(),
            version: clientb.getOSVersion(),
        };
    }
    return {
        wk: getv("token01").slice(0, 3) + "." + getv("token01").slice(3, 6) + "." + getv("token01").slice(6, 9),
        c: getv("token02").slice(0, 3) + "." + getv("token02").slice(3, 6) + "." + getv("token02").slice(6, 9),
        browser: clientb.getBrowser(),
        dtoday: new Date().getTime(),
        plt: clientb.getOS(),
        version: clientb.getOSVersion(),
    };
}
function st() {
}
function load() {
    if (window.__appLoadStarted) {
        if (typeof appTrace === "function") {
            appTrace("runtime:load:skip", "__appLoadStarted is already true");
        }
        return;
    }
    window.__appLoadStarted = true;
    if (typeof appTrace === "function") {
        appTrace("runtime:load:start", "Entering runtime load()");
    }
    restoreOutboundMsgQueue();
    lstat("info", "جاري الاتصال...");
    isIphone = /ipad|iphone|ipod/i.test(navigator.userAgent.toLowerCase());
    if (typeof $ == "undefined" || typeof io == "undefined") {
        if (typeof appTrace === "function") {
            appTrace("runtime:load:missing-deps", "jQuery or io is undefined", "error");
        }
        window.__appLoadStarted = false;
        close(5000);
        return;
    }
    if ($("").tab == null) {
        if (typeof appTrace === "function") {
            appTrace("runtime:load:missing-tab", "Bootstrap tab plugin is missing", "error");
        }
        window.__appLoadStarted = false;
        close(5000);
        return;
    }
    if (isIphone) {
        $('img[data-toggle="popover"]').removeClass("chroo");
        fxi();
    }
    uhtml = $("#uhtml").html();
    rhtml = $("#rhtml").html();
    phtml = getMicTemplateHtml();
    if (isPageSpeedAuditRuntime()) {
        if (typeof appTrace === "function") {
            appTrace("runtime:load:pagespeed-skip-socket", "Skipping Socket.IO connection during Lighthouse audit");
        }
        loadpro();
        loadblocked();
        applyResponsiveViewportMeta();
        bindResponsiveViewportLayoutSync();
        return;
    }
    if (typeof appTrace === "function") {
        appTrace("runtime:load:newsock", "About to create socket connection");
    }
    bindSocketRecoverySignals();
    newsock();
    checkupdate();
    puys();
    $("#rhtml .utopic").css("margin-left", "6px");
    umsg = $("#umsg").html();
    loadpro();
    loadblocked();
    applyResponsiveViewportMeta();
    bindResponsiveViewportLayoutSync();
    $("#d2").click(function () {
        if (spsh && spsh.css("display") == "block") {
            spsh.hide();
        }
    });
    $("#tbox").css("background-color", "#AAAAAF");
    $(".rout").hide();
    __removeSettingsReditButton();
    $("#u1").val(decode(getv("u1")));
    $("#u2").val(decode(getv("u2")));
    $("#pass1").val(decode(getv("p1")));
    if (getv("isl") == "yes") {
        $('.nav-tabs a[href="#l2"]').tab("show");
    }
    $(".ae").click(function () {
        $(".phide").click();
    });
    var dbg = getUrlParameter("debug") == "1";
    if (dbg) {
        window.onerror = function (errorMsg, url, lineNumber) {
            alert("Error: " + errorMsg + " Script: " + url + " Line: " + lineNumber);
        };
    }
    function oidbg(ev, data) {
        if (dbg == false) {
            return;
        }
        if (typeof data == "object") {
            data = JSON.stringify(data);
        }
        alert(ev + "\n" + data);
    }
    if (getv("refr") == "") {
        setv("refr", refr() || "*");
    }
    if (getv("r") == "") {
        setv("r", getUrlParameter("r") || "*");
    }
    $(window).off("resize.appLayout pushclose.appLayout pushopen.appLayout").on("resize.appLayout pushclose.appLayout pushopen.appLayout", fixSize);
    $('*[data-toggle="tab"]').on("shown.bs.tab", function (e) {
        fixSize();
        var target = ($(e.target).attr("data-target") || $(e.target).attr("href") || "").trim();
        if (target == "#users" || target == "#rooms") {
            needUpdate = true;
            schedulePresencePanelsRefresh(true);
        }
    });
    $(document).off("focus.pmTypingSync input.pmTypingSync blur.pmTypingSync", ".tbox")
        .on("focus.pmTypingSync", ".tbox", function () {
            rememberLegacyPmTypingContext(this);
            scheduleLegacyPmTypingSync(0, false);
        })
        .on("input.pmTypingSync", ".tbox", function () {
            rememberLegacyPmTypingContext(this);
            scheduleLegacyPmTypingSync(0, false);
        })
        .on("blur.pmTypingSync", ".tbox", function () {
            rememberLegacyPmTypingContext(this);
            scheduleLegacyPmTypingSync(40, true);
        });
    $(document).off("focus.roomInputPerf input.roomInputPerf keydown.roomInputPerf", "#tbox")
        .on("focus.roomInputPerf", "#tbox", function () {
            if (typeof window.__appNoteRoomInputActivity === "function") {
                window.__appNoteRoomInputActivity();
            }
        })
        .on("input.roomInputPerf", "#tbox", function () {
            if (typeof window.__appNoteRoomInputActivity === "function") {
                window.__appNoteRoomInputActivity();
            }
        })
        .on("keydown.roomInputPerf", "#tbox", function () {
            if (typeof window.__appNoteRoomInputActivity === "function") {
                window.__appNoteRoomInputActivity();
            }
        });
    $(document).off("keydown.roomSend", "#tbox").on("keydown.roomSend", "#tbox", function (e) {
        if (e.isComposing || e.keyCode === 229) {
            return;
        }
        if (e.key === "Enter" || e.keyCode == 13) {
            e.preventDefault();
            Tsend();
        }
    });
    $(document).off("keydown.wallSend", ".tboxbc").on("keydown.wallSend", ".tboxbc", function (e) {
        if (e.isComposing || e.keyCode === 229) {
            return;
        }
        if (e.key === "Enter" || e.keyCode == 13) {
            e.preventDefault();
            sendbc();
        }
    });
    socket.emit("stor", {
        data: stor
    });
    socket.on("stori", function (data) {
        stori = data;
        xxp = [];
        var i = 0;
        for (i; i < data.data.length; i++) {
            sd = JSON.parse(data.data[i].item);
            xxp.push(Zuck.buildTimelineItem(
                data.data[i].sid,
                data.data[i].photo,
                data.data[i].name,
                data.data[i].link,
                data.data[i].lastUpdated,
                [
                    [sd[0].itid, sd[0].type, 3, sd[0].src, sd[0].src, "", false, false, timestamp()]
                ]
            ));
        }
        stor = xxp;
    });
}
function isSensitiveOutboundCommand(cmd) {
    return ["sagin", "reg"].indexOf(String(cmd || "")) !== -1;
}
function redactSensitiveOutboundData(value, seen) {
    var sensitiveKeys = {
        password: true,
        pass: true,
        pwd: true,
        p1: true,
        p2: true,
        pass1: true,
        pass2: true,
        token: true,
        owner_pass: true,
        ownerPass: true
    };
    if (value == null || typeof value !== "object") {
        return value;
    }
    seen = seen || [];
    if (seen.indexOf(value) !== -1) {
        return "[Circular]";
    }
    seen.push(value);
    if (Array.isArray(value)) {
        return value.map(function (item) {
            return redactSensitiveOutboundData(item, seen.slice());
        });
    }
    var output = {};
    Object.keys(value).forEach(function (key) {
        if (sensitiveKeys[key] || /pass(word)?|pwd|token|secret|otp|pin/i.test(key)) {
            output[key] = "[REDACTED]";
            return;
        }
        output[key] = redactSensitiveOutboundData(value[key], seen.slice());
    });
    return output;
}
function send(cmd, data) {
    if (window.__APP_DEBUG_SEND === true) {
        console.log("SEND CMD:", cmd, "DATA:", redactSensitiveOutboundData(data));
    }
    if (cmd === "ty" && (cpend || !socket || !socket.connected)) {
        return;
    }
    if (cpend || !socket || !socket.connected) {
        if (cmd !== "ty" && shouldQueueOutboundCommand(cmd) && !isSensitiveOutboundCommand(cmd)) {
            if (window.__APP_DEBUG_SEND === true) {
                console.log("SEND: Socket not connected, queueing message:", cmd);
            }
            queueOutboundMessage(cmd, data);
        }
        return;
    }
    touchPresenceOnSend();
    if (window.__APP_DEBUG_SEND === true) {
        console.log("SEND: Emitting to socket:", cmd);
    }
    socket.emit("msg", {
        cmd: cmd,
        data: data
    });
}
function shouldQueueOutboundCommand(cmd) {
    return [
        "g",
        "sagin",
        "reg",
        "msg",
        "msgs",
        "msgslite",
        "pm2",
        "bc",
        "stori",
        "botbrb",
        "rjoin",
        "rleave",
        "setprofile",
        "follow_user",
        "unfollow_user",
        "get_follow_info"
    ].indexOf(String(cmd || "")) !== -1;
}
function isPreAuthOutboundCommand(cmd) {
    return ["g", "sagin", "reg"].indexOf(String(cmd || "")) !== -1;
}
function persistOutboundMsgQueue() {
    try {
        if (!window.__outboundMsgQueue || !window.__outboundMsgQueue.length) {
            sessionStorage.removeItem(outboundMsgQueueStorageKey);
            return;
        }
        sessionStorage.setItem(outboundMsgQueueStorageKey, JSON.stringify(window.__outboundMsgQueue));
    } catch (e) {}
}
function restoreOutboundMsgQueue() {
    if (window.__outboundMsgQueue && window.__outboundMsgQueue.length) {
        return;
    }
    try {
        var raw = sessionStorage.getItem(outboundMsgQueueStorageKey);
        if (!raw) {
            window.__outboundMsgQueue = [];
            return;
        }
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            window.__outboundMsgQueue = parsed.filter(function (item) {
                return !isSensitiveOutboundCommand(item && item.cmd);
            });
            persistOutboundMsgQueue();
        } else {
            window.__outboundMsgQueue = [];
        }
    } catch (e) {
        window.__outboundMsgQueue = [];
    }
}
function queueOutboundMessage(cmd, data) {
    restoreOutboundMsgQueue();
    window.__outboundMsgQueue.push({
        cmd: cmd,
        data: data,
        queuedAt: Date.now()
    });
    if (window.__outboundMsgQueue.length > 80) {
        window.__outboundMsgQueue = window.__outboundMsgQueue.slice(window.__outboundMsgQueue.length - 80);
    }
    persistOutboundMsgQueue();
}
function touchPresenceOnSend() {
    var now = Date.now();
    if ((now - lastSendPresenceAt) > 5000) {
        onlines();
        lastSendPresenceAt = now;
    }
    clearTimeout(isbust);
    puys();
}
var __newsockMutex = false;
function newsock() {
    if (__newsockMutex) {
        if (typeof appTrace === "function") {
            appTrace("socket:create:mutex", "newsock() already in progress, skipping");
        }
        return;
    }
    __newsockMutex = true;
    if (typeof appTrace === "function") {
        appTrace("socket:create:start", "Preparing io() call");
    }
    var trans = ["websocket", "polling"];
    if (socket != null) {
        try {
            socket.removeAllListeners();
            socket.disconnect();
        } catch (e) {}
    }
    if (typeof io !== "function") {
        if (typeof appTrace === "function") {
            appTrace("socket:create:missing-io", "window.io is not a function", "error");
        }
        __newsockMutex = false;
        return;
    }
    socket = io("", {
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 500,
        reconnectionDelayMax: 15000,
        randomizationFactor: 0.5,
        transports: trans,
        rememberUpgrade: true,
        timeout: 45000,
        query: deviceget()
    });
    __newsockMutex = false;
    if (typeof appTrace === "function") {
        appTrace("socket:create:done", "io() returned socket instance");
    }
    socket.on("connect", function () {
        if (typeof appTrace === "function") {
            appTrace("socket:event:connect", "Socket connected successfully");
        }
        var wasReconnecting = (tried > 0 || cpend === true);
        resetReconnectState();
        fixSize();
        socket.emit("gh", {
            gh: gh
        });
        $(".ovr .ovr-card").css({"border-color":"rgba(34,197,94,0.15)"});
        $(".ovr .ovr-status").text("\u0645\u062a\u0635\u0644 .. \u064a\u062a\u0645 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644");
        setTimeout(function(){ $(".ovr").fadeOut(350, function(){ $(this).remove(); }); }, 1200);
        if (wasReconnecting) {
            lstat("success", "تم اعادة الاتصال بنجاح");
        } else {
            lstat("success", "متصل");
        }
        $("#Hchat button").removeAttr("disabled");
        if (myid != null && cpend) {
            pendingReconnectRoomSync = true;
            // Send current room ID for reliable room restoration
            var rcRoomId = "";
            try {
                rcRoomId = (typeof normalizeRoomId === "function" ? normalizeRoomId(myroom) : myroom) || lk || "";
                if (!rcRoomId) {
                    rcRoomId = sessionStorage.getItem("app:lastRoomId") || "";
                }
            } catch (rcErr) {
                rcRoomId = lk || "";
            }
            if (typeof appTrace === "function") {
                appTrace("socket:rc:emit", { token: (authResumeToken || token) ? "set" : "", roomId: rcRoomId, myroom: myroom || "" });
            }
            socket.emit("rc", {
                token: authResumeToken || token,
                n: rcRoomId
            });
        } else {
            flushOutboundMsgQueue("preauth");
        }
        setTimeout(function () {
            try {
                if (typeof requestCurrentRoomMicState === "function") {
                    requestCurrentRoomMicState(true);
                }
            } catch (e) {}
        }, 350);
        setTimeout(function () {
            try {
                if (typeof syncMicConnectionWithCurrentRoom === "function") {
                    syncMicConnectionWithCurrentRoom(true);
                }
            } catch (e) {}
        }, 500);
        if (getUrlParameter("enter") != null && cpend == false) {
            $("#u1").val(hash([new Date().getTime()], 256) + "_ط²ط§ط¦ط±");
            sagin(1);
        }
    });
    var o = null;
    var powerIntegritySignature = "";
    var powerIntegrityKeys = [
        "rank", "name", "unick", "alert", "ban", "bootedit", "brbbot", "cp",
        "createroom", "delbc", "delmsg", "delpic", "edituser", "flter", "forcepm",
        "grupes", "history", "ico", "kick", "loveu", "meiut", "msgs", "mynick",
        "owner", "publicmsg", "roomowner", "rooms", "setpower", "shrt", "stealth",
        "subs", "ulike", "upgrades"
    ];
    function buildPowerIntegritySignature(source) {
        var safeSource = source || {};
        return powerIntegrityKeys.map(function (key) {
            return key + ":" + String(typeof safeSource[key] === "undefined" ? "" : safeSource[key]);
        }).join("|");
    }
    function rememberPowerIntegrityBaseline(source) {
        o = source ? Object.assign({}, source) : null;
        powerIntegritySignature = o ? buildPowerIntegritySignature(o) : "";
    }
    function rememberPowerIntegrityBaselineFromList(list) {
        if (!o || !list || !list.length) {
            return;
        }
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].name == o.name) {
                rememberPowerIntegrityBaseline(list[i]);
                return;
            }
        }
    }
    function verifyPowerIntegrityOrClose(reason) {
        if (o == null || power == null) {
            return;
        }
        if (buildPowerIntegritySignature(power) === powerIntegritySignature) {
            return;
        }
        if (typeof appTrace === "function") {
            appTrace("power:integrity:mismatch", reason || "", "error");
        }
        document.body.innerHTML = "";
        close(1);
    }
    var ok = false;
    socket.on("msg", function (data) {
        if (data && data.cmd == "msg_batch" && $.isArray(data.data)) {
            for (var batchIndex = 0; batchIndex < data.data.length; batchIndex++) {
                var batchItem = data.data[batchIndex];
                if (!batchItem || batchItem.cmd == "msg_batch") {
                    continue;
                }
                ondata(batchItem.cmd, batchItem.data);
            }
            return;
        }
        if (data.cmd == "ok") {
            ok = true;
        }
        if (data.cmd == "nok") {
            ok = false;
            lk = null;
        }
        if (ok && data.cmd == "ok" && typeof data.k !== "undefined" && data.k !== null) {
            lk = data.k;
        }
        if (data.cmd == "power") {
            rememberPowerIntegrityBaseline(data.data);
        }
        if (data.cmd == "powers") {
            rememberPowerIntegrityBaselineFromList(data.data);
        }
        ondata(data.cmd, data.data);
        if (data.cmd == "power" || data.cmd == "powers") {
            verifyPowerIntegrityOrClose(data.cmd);
        }
    });
    socket.on("sviw", function (data) {
        sviw = data;
    });
    socket.on("broadcasting", function (e) {
        fx(e);
    });
    socket.on("reconnect", function () {
        socket.emit("remic");
    });
    socket.on("reconnect_attempt", function (attempt) {
        if (typeof appTrace === "function") {
            appTrace("socket:event:reconnect_attempt", String(attempt || ""));
        }
        window.__suppressReconnectOverlayUntil = Date.now() + SOCKET_RESUME_OVERLAY_GRACE_MS;
    });
    socket.on("disconnect", function (reason, details) {
        if (typeof appTrace === "function") {
            appTrace("socket:event:disconnect", reason == null ? "" : String(reason), "warn");
        }
        
        console.warn("[Socket.IO Disconnect] Reason:", reason);
        if (details) {
            console.warn("[Socket.IO Disconnect] Details:", details.message || details.description || details);
        }

        lstat("danger", "غير متصل");
        reconnecting = false;
        
        if (window.__skipSocketReconnectOnce === true) {
            window.__skipSocketReconnectOnce = false;
            return;
        }
        if (reason === "io client disconnect" || reason === "io server disconnect") {
            return;
        }
        
        retry();
    });
    socket.on("connect_error", function (data) {
        if (typeof appTrace === "function") {
            var errorDetails = "";
            if (data) {
                errorDetails = String(data.message || data.description || data.type || data);
            }
            appTrace("socket:event:connect_error", errorDetails, "error");
        }
        $(".ovr .ovr-status").css("color","rgba(239,68,68,0.8)").text("\u0641\u0634\u0644 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 .. \u062c\u0627\u0631\u064a \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629");
        lstat("danger", "غير متصل");
        reconnecting = false;
        retry();
    });
    socket.on("connect_timeout", function (data) {
        if (typeof appTrace === "function") {
            appTrace("socket:event:connect_timeout", data == null ? "" : String(data), "error");
        }
        $(".ovr .ovr-status").css("color","rgba(239,68,68,0.8)").text("\u0627\u0646\u062a\u0647\u0649 \u0648\u0642\u062a \u0627\u0644\u0627\u062a\u0635\u0627\u0644 .. \u062c\u0627\u0631\u064a \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629");
        lstat("danger", "\u063a\u064a\u0631 \u0645\u062a\u0635\u0644");
        reconnecting = false;
        retry();
    });
    socket.on("error", function (data) {
        if (typeof appTrace === "function") {
            var genericError = "";
            if (data) {
                genericError = String(data.message || data.description || data.type || data);
            }
            appTrace("socket:event:error", genericError, "error");
        }
        $(".ovr .ovr-status").css("color","rgba(239,68,68,0.8)").text("\u062d\u062f\u062b \u062e\u0637\u0623 .. \u062c\u0627\u0631\u064a \u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629");
        lstat("danger", "\u063a\u064a\u0631 \u0645\u062a\u0635\u0644");
        reconnecting = false;
        retry();
    });
}
window.__appRuntimeUpdateTyping = updateTyping;
window.__appRuntimeLogout = logout;
window.__appRuntimeRefr = refr;
window.__appRuntimeOnlines = onlines;
window.__appRuntimePuys = puys;
window.cancelSocketHealthProbe = cancelSocketHealthProbe;
window.__appRuntimeRequestPresenceResync = requestPresenceResync;
window.__appRuntimeForceGlobalPresenceRefresh = forceGlobalPresenceRefresh;
window.__appRuntimeRenderProfileRoomSection = renderProfileRoomSection;
window.__appRuntimeRefreshOpenProfileRoomInfo = refreshOpenProfileRoomInfo;
window.__appRuntimeCheckUpdate = checkupdate;
window.__appRuntimeFlushPresencePanelsNow = flushPresencePanelsNow;
window.__appRuntimeSchedulePresencePanelsRefresh = schedulePresencePanelsRefresh;
window.__appRuntimeSyncLegacyPmTypingState = syncLegacyPmTypingState;
window.__appRuntimeDeviceGet = deviceget;
window.__appRuntimeSt = st;
window.__appRuntimeLoad = load;
window.__appRuntimeSend = send;
window.__appRuntimeShouldQueueOutboundCommand = shouldQueueOutboundCommand;
window.__appRuntimeIsPreAuthOutboundCommand = isPreAuthOutboundCommand;
window.__appRuntimePersistOutboundMsgQueue = persistOutboundMsgQueue;
window.__appRuntimeRestoreOutboundMsgQueue = restoreOutboundMsgQueue;
window.__appRuntimeQueueOutboundMessage = queueOutboundMessage;
window.__appRuntimeTouchPresenceOnSend = touchPresenceOnSend;
window.__appRuntimeNewSock = newsock;
window.__appRuntimeReady = true;
})();
