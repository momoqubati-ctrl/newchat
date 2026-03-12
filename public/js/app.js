var socket = null,
    users = [],
    rooms = [],
    roomCountsCache = {},
    roomMoveEventTs = {},
    lastPresenceSyncTs = 0,
    lastPresenceSyncVer = 0,
    lastPresenceResyncPullAt = 0,
   sd,
    myid = null,
    myroom = null,
    nopm = false,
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
    them = [],
    cover = [],
    roomBadgesCatalog = [],
    siteBadgesCatalog = [],
    roomSavePending = false,
    roomSavePendingMode = "",
    roomSavePendingRoomId = "",
    token = "",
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
    flagsound=0,
    lastTypingTime, needSort = true;
    
var stor;
var xxp = [];
var stor;
var sviw , yp;
var sid1,item1;
var tot=0 , pc=0 , com =0, like=0;
var yytu="https://youtu.be/";
var ybshort=yytu;
var ybshortimg;
var inmic=false;
prs();
function stringGen(len) {
    var text = "";
    var charset = "abcdefghijklmnopqrstuvwxyz0123456789";
    for (var i = 0; i < len; i++) text += charset.charAt(Math.floor(Math.random() * charset.length));
    return text;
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
function logout() {
    send("logout", {});
    close(500);
}
function toEnglishDigits(str) {
    str = String(str || "");
    var eastArabicZero = "\u06F0".charCodeAt(0); // ۰
    str = str.replace(/[\u06F0-\u06F9]/g, function (t) {
        return String(t.charCodeAt(0) - eastArabicZero);
    });
    var arabicIndicZero = "\u0660".charCodeAt(0); // ٠
    str = str.replace(/[\u0660-\u0669]/g, function (t) {
        return String(t.charCodeAt(0) - arabicIndicZero);
    });
    return str;
}
function sendbc(wfile) {
    ensureAppSendWallLoaded().then(function () {
        if (sendbc !== window.__sendbcDeferredLoader) {
            sendbc(wfile);
        }
    }).catch(function () {});
}
window.__sendbcDeferredLoader = sendbc;
var isIphone = false,
    isbust;
function onlines() {
    socket.emit("isstates", 0);
}
function puys() {
    isbust = setTimeout(function () {
        socket.emit("isstates", 1);
        puys();
    }, 60000 * 3);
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

function forceGlobalPresenceRefresh() {
    if (!myid || !socket || !socket.connected) {
        return;
    }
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

function checkupdate() {
    if (needUpdate && $("#dpnl:visible").find("#users.active,#rooms.active").length > 0) {
        updateusers();
        updaterooms();
        updateRoomHeader();
        needUpdate = false;
        needSort = true;
    }
    if (myid != null && cpend == false && tbox != null) {
        var t = $(tbox).find(".tbox:visible");
        var tl = t.length > 0 ? t.val().length : 0;
        if (t.length > 0 && tl > 0 && tboxl != 1 && tboxid != null) {
            tboxl = 1;
            send("ty", [tboxid, 1]);
        } else {
            if (tl == 0 && tboxl != 0) {
                tboxl = 0;
                send("ty", [tboxid, 0]);
            }
        }
    }
    if (needSort && $("#dpnl:visible").find("#rooms.active").length) {
        needSort = false;
        $("#rooms").find(".room").sort(function (a, b) {
            var av = parseInt($(a).attr("v"));
            var bv = parseInt($(b).attr("v"));
            if (av == bv) {
                return ($(a).find(".u-topic").text() + "").localeCompare($(b).find(".u-topic").text() + "");
            }
            return av < bv ? 1 : -1;
        });
    }
    setTimeout(checkupdate, 250);
}

function flushPresencePanelsNow(force) {
    if (!myid) {
        return;
    }
    if (!force) {
        var panelVisible = $("#dpnl:visible").find("#users.active,#rooms.active").length > 0;
        if (!panelVisible) {
            return;
        }
    }
    updateusers();
    updaterooms();
    updateRoomHeader();
    needUpdate = false;
    needSort = true;
}
var presenceRafId = 0;
var presenceForcePending = false;
function schedulePresencePanelsRefresh(force) {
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
    } else {
        return {
            wk: getv("token01").slice(0, 3) + "." + getv("token01").slice(3, 6) + "." + getv("token01").slice(6, 9),
            c: getv("token02").slice(0, 3) + "." + getv("token02").slice(3, 6) + "." + getv("token02").slice(6, 9),
            browser: clientb.getBrowser(),
            dtoday: new Date().getTime(),
            plt: clientb.getOS(),
            version: clientb.getOSVersion(),
        };
    }
}
function st() {
   
}
function load() {
    if (window.__appLoadStarted) {
        return;
    }
    window.__appLoadStarted = true;
    restoreOutboundMsgQueue();
    lstat("info", "جاري الاتصال...");
    isIphone = /ipad|iphone|ipod/i.test(navigator.userAgent.toLowerCase());
    if (typeof $ == "undefined" || typeof io == "undefined") {
        close(5000);
        return;
    }
    if ($("").tab == null) {
        close(5000);
        return;
    }
    if (isIphone) {
        $('img[data-toggle="popover"]').removeClass("chroo");
        fxi();
    }
    newsock();
    checkupdate();
    puys();
    $("#rhtml .utopic").css("margin-left", "6px");
    umsg = $("#umsg").html();
    loadpro();
    loadblocked();
    if ($(window).width() <= 400) {
        $("meta[name='viewport']").attr("content", " user-scalable=0, width=400");
    }
    if ($(window).width() >= 600) {
        $("meta[name='viewport']").attr("content", " user-scalable=0, width=600");
    }
    $("#d2").click(function () {
        if (spsh) {
            if (spsh.css("display") == "block") {
                spsh.hide();
            }
        }
    });
    $("#tbox").css("background-color", "#AAAAAF");
    $(".rout").hide();
    $(".redit").hide();
    $("#u1").val(decode(getv("u1")));
    $("#u2").val(decode(getv("u2")));
    $("#pass1").val(decode(getv("p1")));
    if (getv("isl") == "yes") {
        $('.nav-tabs a[href="#l2"]').tab("show");
    }
    uhtml = $("#uhtml").html();
    rhtml = $("#rhtml").html();
    phtml = getMicTemplateHtml();
    $(".ae").click(function (params) {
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
    $(window).on("resize pushclose pushopen", fixSize);
    $('*[data-toggle="tab"]').on("shown.bs.tab", function (e) {
        fixSize();
        var target = ($(e.target).attr("data-target") || $(e.target).attr("href") || "").trim();
        if (target == "#users") {
            requestPresenceResync(true);
            forceGlobalPresenceRefresh();
            needUpdate = true;
            schedulePresencePanelsRefresh(true);
        }
    });
    $("#tbox").keyup(function (e) {
        if (e.keyCode == 13) {
            e.preventDefault();
            Tsend();
        }
    });
    $(".tboxbc").keyup(function (e) {
        if (e.keyCode == 13) {
            e.preventDefault();
            sendbc();
        }
    });
    socket.emit('stor', {
        data:stor
    });
    socket.on("stori", function (data) {
            // console.log("stori");
            // console.log(data);
            stori = data;
            
            // stor=stori.data[0].stories;
            // stor= [
            //    ( Zuck.buildTimelineItem(
            //       "ramon2", 
            //       "https://raw.githubusercontent.com/ramon82/assets/master/zuck.js/users/1.jpg",
            //       "Ramon",
            //       "https://ramon.codes",
            //       timestamp(),
            //       [
        
        
            //         ["ramon-4", "text", 3, "", "", '#', 'مرحبا بكم منورينمرحبا بكم منورينمرحبا بكم منورينمرحبا بكم منورينمرحبا بكم منورين مرحبا بكم منورينمرحبا بكم منورين مرحبا بكم منورينمرحبا بكم منورينمرحبا بكم منورين ', false, timestamp()]
            //       ]
            //     )
            // ];
            xxp = [];
           
            var i=0;
            for ( i; i < data.data.length; i++) {
                
                 sd= JSON.parse(data.data[i].item);
             
                 
                // for( var j = 0; j <= sd[i].length; j++)
                // {
                //     alert(data.data[i].sid);
                
                    xxp.push(Zuck.buildTimelineItem(
                        data.data[i].sid,
                        data.data[i].photo,
                        data.data[i].name,
                        data.data[i].link,
                        data.data[i].lastUpdated,
            
            
                        [
         
                             [sd[0].itid, sd[0].type, 3,sd[0].src ,sd[0].src, '', false, false, timestamp()]
                           
                        ]
                    ))
                          
             
                // }          
            }
            stor = xxp;
        
        });
    $.ajaxSetup({
        cache: false
    });
    fixSize();
    setTimeout(function () {
        updateTimes();
    }, 20000);
    setTimeout(function () {
        refreshonline();
    }, 50);

  
}
function send(cmd, data) {
    if (cmd === "ty" && (cpend || !socket || !socket.connected)) {
        return;
    }
    if (cpend || !socket || !socket.connected) {
        if (cmd !== "ty" && shouldQueueOutboundCommand(cmd)) {
            queueOutboundMessage(cmd, data);
        }
        return;
    }
    touchPresenceOnSend();
    socket.emit("msg", {
        cmd: cmd,
        data: data
    });
}

var outboundMsgQueueStorageKey = "chat_outbound_msg_queue_v2";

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
        "setprofile"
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
    } catch (e) { }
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
            window.__outboundMsgQueue = parsed;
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

var lastSendPresenceAt = 0;
function touchPresenceOnSend() {
    var now = Date.now();
    if ((now - lastSendPresenceAt) > 5000) {
        onlines();
        lastSendPresenceAt = now;
    }
    clearTimeout(isbust);
    puys();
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

function toggleBrbBotButton() {
    var canUseBrbBot = false;
    if (power) {
        canUseBrbBot = Number(power.brbbot || 0) > 0 || Number(power.bootedit || 0) > 0 || power.brbbot === true || power.bootedit === true;
    }
    $("#tvis").css("display", canUseBrbBot ? "inline-block" : "none");
    $("#brb-bot-panel-btn").css("display", canUseBrbBot ? "inline-flex" : "none");
    $("#brb-bot-btn").toggle(false);
}

function openBrbBotPrompt() {
    if (!power || !power.brbbot) {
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
    modal.attr("data-action", "start");
    modal.find(".brb-bot-action").removeClass("active");
    modal.find('.brb-bot-action[data-action="start"]').addClass("active");
    modal.find(".brb-bot-points").val("5").prop("disabled", false);
    modal.find(".brb-bot-status").text("اختر الإجراء ثم اضغط تنفيذ");
    modal.modal({
        backdrop: true,
        keyboard: true,
        show: true
    });
}

function populateBrbBotTargets() {
    var modal = $("#brbBotModal");
    var select = modal.find(".brb-bot-room");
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
    modal.find(".brb-bot-points").prop("disabled", nextAction === "stop");
    modal.find(".brb-bot-status").text(
        nextAction === "stop"
            ? "سيتم إيقاف البوت مباشرة"
            : (nextAction === "reset" ? "سيتم تصفير النقاط وبدء لعبة جديدة" : "سيتم بدء لعبة جديدة في الغرفة")
    );
}

function submitBrbBotDialog() {
    var modal = $("#brbBotModal");
    if (!modal.length || !power || !power.brbbot) {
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
    var targetValue = String(modal.find(".brb-bot-room").val() || "").trim();
    var targetType = targetValue === "__wall__" ? "wall" : "room";
    var targetId = targetType === "wall" ? "wall" : targetValue;
    if (targetType === "room" && !targetId) {
        alert("اختر غرفة لتشغيل البوت");
        return;
    }
    send("botbrb", {
        action: action,
        targetPoints: targetPoints,
        targetType: targetType,
        targetId: targetId
    });
    modal.modal("hide");
}

window.toggleBrbBotButton = toggleBrbBotButton;
window.openBrbBotPrompt = openBrbBotPrompt;
window.setBrbBotDialogAction = setBrbBotDialogAction;
window.submitBrbBotDialog = submitBrbBotDialog;

(function keepBrbBotButtonSynced() {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", toggleBrbBotButton);
    } else {
        toggleBrbBotButton();
    }
    setInterval(toggleBrbBotButton, 1500);
})();

function brbEscapeHtml(value) {
    return $("<div>").text(value == null ? "" : String(value)).html();
}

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
    $(document).off("shown.bs.tab.footerLabel", "#d0 .ae[data-toggle='tab']").on("shown.bs.tab.footerLabel", "#d0 .ae[data-toggle='tab']", function () {
        setActiveFooterButtonLabel(this);
    });
    setTimeout(function () {
        var current = $("#d0 .ae[data-target='#users']").first();
        if (current.length) {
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
});
var Mystram, mediaRecorder;
function StartRecorder(id) {
    if (isrecorder == false && istalkromm == false) {
        if (id) {
            $(".microphone").css("display", "none");
            $(".stopmico").css("display", "block");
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
                mediaRecorder.start();
            });
        }
    } else {
        alert("الرجاء المحاولة في وقت لاحق");
    }
}
function StopRecorder(state) {
    $(".microphone").css("display", "block");
    $(".stopmico").css("display", "none");
    if (state) {
        mediaRecorder.stop();
        isrecorder = false;
    }
    if (Mystram != null) {
        Mystram.getTracks().forEach(function (track) {
            track.stop();
            Mystram = null;
        });
    }
}
var tried = 0;
var reconnectTimer = null;
var reconnecting = false;
var reconnectDelayStartMs = 2000;
var reconnectDelayMs = reconnectDelayStartMs;
var reconnectDelayMaxMs = 12000;
var pendingReconnectRoomSync = false;
function resetReconnectState() {
    tried = 0;
    reconnecting = false;
    reconnectDelayMs = reconnectDelayStartMs;
    if (reconnectTimer != null) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
}
function retry() {
    fixSize(1);
    if (myid == null) {
        return;
    }
    if (reconnecting || reconnectTimer != null) {
        return;
    }
    cpend = true;
    tried++;
    $(".ovr").remove();
    if ($(".ovr").length == 0) {
        $(document.body).append(`<div class="ovr" style="width:100%;height:100%;z-index:999999;position: fixed;left: 0px;top: 0px;background-color: rgba(0, 0, 0, 0.6);"><div style="margin: 25%;margin-top:5%;border-radius: 4px;padding: 8px;width: 220px;" class=" label-warning"><button class="btn btn-danger fr" style="
            margin-top: -6px;
            margin-right: -6px;
        " onclick="$(this).hide();window.close(100);">[ x ]</button><div>.. يتم إعاده الاتصال</div></div></div>`);
    }
    reconnectTimer = setTimeout(function () {
        reconnectTimer = null;
        reconnecting = true;
        newsock();
    }, reconnectDelayMs);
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

function newsock() {
    var trans = ["polling", "websocket"];
    if (socket != null) {
        try {
            socket.removeAllListeners();
            socket.disconnect();
        } catch (e) { }
    }
    socket = io("", {
        reconnection: false,
        transports: trans,
        rememberUpgrade: true,
        timeout: 20000,
        query: deviceget()
    });
    socket.on("connect", function () {
        var wasReconnecting = (tried > 0 || cpend === true);
        resetReconnectState();
        fixSize();
        socket.emit("gh", {
            gh: gh
        });
        $(".ovr div").attr("class", "label-info").find("div").text("متصل .. يتم تسجيل الدخول");
        if (wasReconnecting) {
            lstat("success", "تم اعادة الاتصال بنجاح");
        } else {
            lstat("success", "متصل");
        }
        $("#Hchat button").removeAttr("disabled");
        if (myid != null && cpend) {
            pendingReconnectRoomSync = true;
            socket.emit("rc", {
                token: token,
                n: lk || ""
            });
        } else {
            flushOutboundMsgQueue("preauth");
        }
        if (getUrlParameter("enter") != null && cpend == false) {
            $("#u1").val(hash([new Date().getTime()], 256) + "_ط²ط§ط¦ط±");
            sagin(1);
        }
    });
    var o = null;
    var itv = setInterval(() => {
        if (o != null && power != null) {
            if (power.rank != o.rank || power.name != o.name || power.unick != o.unick || power.alert != o.alert || power.ban != o.ban || power.bootedit != o.bootedit || power.brbbot != o.brbbot || power.cp != o.cp || power.createroom != o.createroom || power.delbc != o.delbc || power.delmsg != o.delmsg || power.delpic != o.delpic || power.edituser != o.edituser || power.flter != o.flter || power.forcepm != o.forcepm || power.grupes != o.grupes || power.history != o.history || power.ico != o.ico || power.kick != o.kick || power.loveu != o.loveu || power.meiut != o.meiut || power.msgs != o.msgs || power.mynick != o.mynick || power.owner != o.owner || power.publicmsg != o.publicmsg || power.roomowner != o.roomowner || power.rooms != o.rooms || power.setpower != o.setpower || power.shrt != o.shrt || power.stealth != o.stealth || power.subs != o.subs || power.ulike != o.ulike || power.upgrades != o.upgrades) {
                document.body.innerHTML = "";
                close(1);
            }
        }
    }, 1000);
    var ok = false;
    socket.on("msg", function (data) {
        if (data.cmd == "ok") {
            ok = true;
        }
        if (data.cmd == "nok") {
            ok = false;
            lk = null;
        }
        if (ok && data.cmd == 'ok' && typeof data.k !== "undefined" && data.k !== null) {
            lk = data.k;
        }
        if (data.cmd == "power") {
            o = Object.assign({}, data.data);
        }
        if (data.cmd == "powers" && o != null) {
            for (var i = 0; i < data.data.length; i++) {
                if (data.data[i].name == o.name) {
                    o = Object.assign({}, data.data[i]);
                }
            }
        }
        ondata(data.cmd, data.data);
    });
  
    socket.on("sviw",function(data){
        sviw=data;
    //   console.log(sviw);
   });
    socket.on("broadcasting", function (e) {
        fx(e);
    });
    socket.on("reconnect", function () {
        socket.emit("remic");
    });
    socket.on("disconnect", function (data) {
        clearInterval(itv);
        lstat("danger", "غير متصل");
        reconnecting = false;
        if (data === "io client disconnect") {
            return;
        }
        retry();
    });
    socket.on("connect_error", function (data) {
        clearInterval(itv);
        $(".ovr div").attr("class", "label-danger").find("div").text("فشل الاتصال ..");
        lstat("danger", "غير متصل");
        reconnecting = false;
        retry();
    });
    socket.on("connect_timeout", function (data) {
        clearInterval(itv);
        $(".ovr div").attr("class", "label-danger").find("div").text("فشل الاتصال ..");
        lstat("danger", "غير متصل");
        reconnecting = false;
        retry();
    });
    socket.on("error", function (data) {
        clearInterval(itv);
        $(".ovr div").attr("class", "label-danger").find("div").text("فشل الاتصال ..");
        lstat("danger", "غير متصل");
        reconnecting = false;
        retry();
    });
  
}
function fxi() {
    if (isIphone) {
        $("textarea").on("focus", function () {
            fixI(this);
        });
        $("textarea").on("blur", function () {
            blurI(this);
        });
        document.addEventListener("focusout", function (e) {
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
function removegifpic(data) {
    if (data.includes('png')) {
        return data;
    } else if (data.includes('picroom')) {
        return data;
    } else {
        return data.replace('gif', 'jpg') + '.jpg';
    };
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
function checkTopWall() {
    ensureAppSocialLoaded().then(function () {
        if (checkTopWall !== window.__checkTopWallDeferredLoader) {
            checkTopWall();
        }
    }).catch(function () {});
}
window.__checkTopWallDeferredLoader = checkTopWall;

function remstor(x, a) {
    ensureAppSocialLoaded().then(function () {
        if (remstor !== window.__remstorDeferredLoader) {
            remstor(x, a);
        }
    }).catch(function () {});
}
window.__remstorDeferredLoader = remstor;

function checkstories() {
    ensureAppSocialLoaded().then(function () {
        if (checkstories !== window.__checkstoriesDeferredLoader) {
            checkstories();
        }
    }).catch(function () {});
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
    $.get("getonline", function (d) {
        if (typeof d == "string") {
            d = JSON.parse(d);
        }
        var data = d;
        powers = data.powers;
        var lonline = $(".lonline");
        lonline.children().remove();
        var loginCardHtml = $("#uhtml").html();
        $(".s1").text(data.online.length);

        $.each(data.online, function (i, e) {
            if (e.s == true) {
                return;
            }

            var uh = $(loginCardHtml);
            var ico = getico(e);
            var them = getthem(e);
            var cover = getcover(e);
            var stat = "imgs/s" + e.stat + ".png?2";
            if (e.s) {
                stat = "imgs/s4.png?2";
            }
            if (e.msg == "") {
                e.msg = "..";
            }

            if (them != "") {
                if (them == "them/undefined") {
                    uh.find(".u-them").css("height", "0px");
                    uh.find(".u-them").css("background-image", "");
                } else {
                    uh.find(".u-them").css("background-image", 'url("' + them + '")');
                    uh.find(".u-them").css("width", "100%");
                    uh.find(".u-them").css("height", "100px");
                    uh.find(".u-them").css("background-size", "cover");
                    uh.find(".u-them").css("background-position", "center center");
                }
            } else {
                uh.find(".u-them").css("height", "0px");
                uh.find(".u-them").css("background-image", "");
            }

            if (cover != "") {
                if (cover == "cover/undefined") {
                    if (them == "them/undefined") {
                        uh.find(".u-them").css("height", "0px");
                    }
                    uh.find(".u-cover").css("height", "0px");
                    uh.find(".u-cover").css("margin", "0px");
                    uh.find(".u-pic").css("margin", "2px");
                    uh.find(".u-pic").css("width", "44px");
                    uh.find(".u-pic").css("height", "44px");
                    uh.find(".u-pic").css("border-radius", "6%");
                    uh.find(".u-topic").css("margin", "0px");
                    uh.find(".u-ico").css("margin-top", "0px");
                    uh.find(".ustat").css("width", "8px");
                    uh.find(".ustat").css("height", "48px");
                    uh.find(".ustat").css("margin", "0px");
                    uh.find(".u-msg").css("margin-top", "25px");
                } else {
                    uh.find(".u-cover").attr("src", cover);
                    uh.find(".u-cover").css("border-radius", "6px%");
                    uh.find(".u-cover").css("position", "absolute");
                    uh.find(".u-cover").css("left", "0px");
                    uh.find(".u-cover").css("top", "0px");
                    uh.find(".u-cover").css("height", "70px");
                    uh.find(".u-cover").css("margin", "14px");
                    uh.find(".u-them").css("width", "100%");
                    uh.find(".u-them").css("height", "100px");
                    uh.find(".u-them").css("background-size", "cover");
                    uh.find(".u-them").css("background-position", "center center");
                    uh.find(".u-pic").css("margin", "18px");
                    uh.find(".u-pic").css("width", "62px");
                    uh.find(".u-pic").css("height", "62px");
                    uh.find(".u-pic").css("border-radius", "50%");
                    uh.find(".u-topic").css("margin", "20px");
                    uh.find(".u-topic").css("margin-top", "2px");
                    uh.find(".ustat").css("width", "8px");
                    uh.find(".ustat").css("height", "8px");
                    uh.find(".ustat").css("margin", "8px");
                    uh.find(".u-ico").css("margin-top", "2px");
                    uh.find(".u-msg").css("margin-top", "-25px");
                }
            } else {
                uh.find(".u-cover").css("height", "0px");
            }

            uh.find(".ustat").attr("src", stat);
            if (e.co == "--" || e.co == null || e.co == "A1" || e.co == "A2" || e.co == "EU") {
                uh.find(".co").remove();
            } else {
                uh.find(".co").attr("src", "flag/" + (e.co.toLowerCase().replace("il", "ps") || "tn") + ".png");
            }

            if (ismuted(e)) {
                uh.find(".muted").toggleClass("fa-ban", true);
            } else {
                uh.find(".muted").toggleClass("fa-ban", false);
            }
            if (e.meiut) {
                uh.find(".muteds").toggleClass("fa-ban", true);
            } else {
                uh.find(".muteds").toggleClass("fa-ban", false);
            }

            if (ico != "") {
                uh.find(".u-ico").attr("src", ico);
            } else {
                uh.find(".u-ico").removeAttr("src");
            }

            uh.attr("v", getpower(e.power).rank);
            uh.find(".uhash").text(e.idreg);
            uh.find(".u-topic").html(e.topic).css({
                "background-color": e.bg,
                color: e.ucol
            });
            uh.find(".u-msg").html(emo(e.msg));
            uh.find(".u-pic").css("background-image", 'url("' + removegifpic(e.pic) + '")');
            uh.attr("onclick", "upro('" + e.id + "');");

            lonline.append(uh);
        });
    });
}
function fixSize(again) {
    var w = $(document.body).innerWidth();
    var viewportHeight = (window.visualViewport && window.visualViewport.height) ? window.visualViewport.height : $(window).height();
    $(document.documentElement).css("height", viewportHeight - 2 + "px");
    docss();
    startcss();
    var lonline = $(".lonline");
    if (lonline.length > 0) {
        lonline.css("height", viewportHeight - lonline.position().top - 5 + "px");
    }
    $("#dpnl").css("left", $(".dad").width() - ($("#dpnl").width() + 2) + "px").css("height", $("#room").height() - ($("#d0").height() + 2) + "px").css("top", "0px");
    if (again != 1) {
        setTimeout(function () {
            fixSize(1);
        }, 10);
    } else {
        $("#d2").scrollTop($("#d2")[0].scrollHeight);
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
    par.parent().find(".tbox").val($(par).parent().find(".tbox").val() + " \u0641" + ei);
    par.popover("hide").blur();
}
function pickedgift(e) {
    e = $(e);
    var file = e.attr("data-file") || "";
    var coin = Math.max(1, parseInt(e.attr("data-coin"), 10) || 1);
    if (!file) return;
    $(".giftbox,.giftbc").popover("hide").blur();
    pickGiftTarget(file, coin);
}
function getOnlineGiftTargets() {
    return $.grep(users || [], function (u) {
        if (!u) return false;
        if (!u.id || u.id == myid) return false;
        if (u.s || u.offline) return false;
        if ((u.islogin || "") !== "عضو") return false;
        return true;
    });
}
function pickGiftTarget(file, coin) {
    var targets = getOnlineGiftTargets();
    if (!targets.length) {
        ondata("not", { force: true, msg: "لا يوجد أعضاء متواجدين لإرسال الهدية" });
        return;
    }
    var body = $('<div class="break light" style="min-width:320px;max-width:420px;max-height:350px;overflow:auto;"></div>');
    body.append('<div class="label label-info" style="display:block;margin-bottom:6px;">اختر العضو المراد إرسال الهدية له</div>');
    $.each(targets, function (i, u) {
        var row = $('<div class="borderg hand" style="display:flex;align-items:center;gap:8px;padding:6px;margin:4px 0;border-radius:6px;"></div>');
        row.append('<img src="' + removegifpic(u.pic || "pic.png") + '" style="width:32px;height:32px;border-radius:50%;">');
        row.append('<span class="dots" style="flex:1;">' + (u.topic || u.username || u.idreg || "عضو") + '</span>');
        row.append('<span class="label label-primary">' + coin + " كوين</span>");
        row.on("click", function () {
            gift(u.id, file, coin);
            $(this).closest(".pop").pop("hide");
        });
        body.append(row);
    });
    newpop("إرسال هدية", body);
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
    btn.attr("title", show ? "إخفاء المايكات" : "إظهار المايكات");
    btn.find("iconify-icon").attr("icon", show ? "mdi:microphone" : "mdi:microphone-off");
    btn.find(".xqv-mt-t1").text(show ? "إخفاء المايكات" : "إظهار المايكات");
    try {
        localStorage.setItem("room_mics_hidden", show ? "0" : "1");
    } catch (e) {}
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
    } catch (e) {}
    setRoomMicsVisibility(!hidden);
}
function toggleRoomMics() {
    var room = $("#room");
    if (!room.length) {
        return;
    }
    setRoomMicsVisibility(room.hasClass("xqv-mh-1"));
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
        } else {
            $("#room").addClass("xqv-md-1");
            micToggle.hide();
            $("#room").removeClass("xqv-mh-1");
            getMicBarRoot().html("").css("padding", "0px");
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
    return "غير متصل";
}
function updateMicProviderLabel() {
    var el = $("#roomHeaderMicProvider");
    if (!el.length) {
        return;
    }
    el.text("مزود المايكات: " + getCurrentMicProviderLabel());
}
function cleanupLiveKitAudioElements() {
    try {
        var els = document.querySelectorAll('audio[data-livekit-audio="1"]');
        Array.prototype.forEach.call(els, function (el) {
            if (el && typeof el.pause === "function") {
                try {
                    el.pause();
                } catch (e) {}
            }
            if (el && typeof el.remove === "function") {
                el.remove();
            }
        });
    } catch (e) {}
}
function disconnectCurrentRoomAudio() {
    return Promise.resolve()
        .then(function () {
            if (typeof leaveRoom === "function") {
                return leaveRoom();
            }
        })
        .catch(function () {})
        .finally(function () {
            livekitRoom = null;
            livekitLocalTrack = null;
            __livekitConnectedRoomName = "";
            flagsound = 0;
            inmic = false;
            cleanupLiveKitAudioElements();
            updateMicProviderLabel();
        });
}
function leaveCurrentRoomWithAudioCleanup() {
    disconnectCurrentRoomAudio().finally(function () {
        send("rleave", {});
    });
}
window.leaveCurrentRoomWithAudioCleanup = leaveCurrentRoomWithAudioCleanup;
function syncMicConnectionWithCurrentRoom() {
    var r = getroom(normalizeRoomId(myroom));
    var roomName = (typeof resolveLiveKitRoomName === "function") ? resolveLiveKitRoomName(myroom) : String(myroom || "");
    var broadcastEnabled = !!(r && (r.broadcast === true || r.broadcast === 1 || r.broadcast === "1"));
    var micCount = r ? parseInt((typeof r.stage_count !== "undefined" ? r.stage_count : r.mic), 10) : 0;
    var micsEnabled = broadcastEnabled && !isNaN(micCount) && micCount > 0;
    var wrongRoomConnected = !!(livekitRoom && __livekitConnectedRoomName && roomName && __livekitConnectedRoomName !== roomName);
    var shouldDisconnect = !r || !micsEnabled || wrongRoomConnected;

    if (!shouldDisconnect) {
        updateMicProviderLabel();
        return;
    }

    disconnectCurrentRoomAudio();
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
function getRoomBadgeByIdFromCatalog(badgeId) {
    var id = String(badgeId || "").trim();
    if (!id) {
        return null;
    }
    var list = roomBadgesCatalog || [];
    for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        if (String(item.id || "").trim() === id) {
            return item;
        }
    }
    return null;
}
function getRoomBadgeByNameFromCatalog(badgeName) {
    var name = String(badgeName || "").trim();
    if (!name) {
        return null;
    }
    var list = roomBadgesCatalog || [];
    for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        if (String(item.name || "").trim() === name) {
            return item;
        }
    }
    return null;
}
function getRoomOwnerBadgeForUser(userObj) {
    if (!userObj) {
        return null;
    }
    var room = getroom(myroom);
    if (!room) {
        return null;
    }
    var uidNorm = normalizeOwnerIdValue(userObj.idreg || "");
    var lidNorm = normalizeOwnerIdValue(userObj.lid || "");
    var ownerMeta = parseRoomOwnerMetaForForm(room.room_owner_meta) || {};
    var assignments = $.isArray(ownerMeta.assignments) ? ownerMeta.assignments : [];
    var matchedAssignment = null;
    for (var i = 0; i < assignments.length; i++) {
        var row = assignments[i] || {};
        var rowNorm = normalizeOwnerIdValue(row.userId || row.ownerId || "");
        if (!rowNorm) {
            continue;
        }
        if ((uidNorm && rowNorm === uidNorm) || (lidNorm && rowNorm === lidNorm)) {
            matchedAssignment = row;
            break;
        }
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
        return null;
    }
    return {
        name: name || "Badge",
        bg: bg || "#2f4f7f",
        icon: icon,
        bg_type: bgType === "animated" ? "animated" : "static"
    };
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
    elStyle.setProperty("background", bg);
    elStyle.setProperty("background-image", bg);
    if (String(bgType || "").toLowerCase() === "animated") {
        ensureRoomBadgeAnimationKeyframes();
        elStyle.setProperty("background-clip", "border-box");
        elStyle.setProperty("background-size", "220% auto");
        elStyle.setProperty("animation", "textclip 2s linear infinite");
    } else {
        elStyle.removeProperty("background-clip");
        elStyle.removeProperty("background-size");
        elStyle.setProperty("animation", "none");
    }
}
function applyOwnerBadgeInline(msgEl, userObj) {
    if (!msgEl || !msgEl.length) {
        return;
    }
    msgEl.find(".room-owner-badge-inline").remove();
    applyGiftIconToTopicWrap(msgEl, userObj);
    var badge = getRoomOwnerBadgeForUser(userObj);
    if (!badge) {
        return;
    }
    var badgeEl = $("<span class='room-owner-badge-inline'></span>");
    if (badge.icon) {
        var iconWrap = $("<span class='room-owner-badge-inline-icon'></span>");
        iconWrap.append($("<img alt='badge' />").attr("src", badge.icon));
        badgeEl.append(iconWrap);
    }
    var nameEl = $("<span class='room-owner-badge-inline-name'></span>");
    applyRoomOwnerBadgeBackground(nameEl, badge.bg, badge.bg_type);
    nameEl.text(badge.name);
    badgeEl.append(nameEl);
    msgEl.find(".u-topic").after(badgeEl);
}
function getSiteBadgeByIdFromCatalog(badgeId) {
    var id = String(badgeId || "").trim();
    if (!id) {
        return null;
    }
    var list = siteBadgesCatalog || [];
    for (var i = 0; i < list.length; i++) {
        var item = list[i] || {};
        if (String(item.id || "").trim() === id) {
            return item;
        }
    }
    return null;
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
    var badgeId = String(userObj.site_badge_id || userObj.siteBadgeId || "").trim();
    if (badgeId) {
        var fromCatalog = getSiteBadgeByIdFromCatalog(badgeId);
        if (fromCatalog) {
            return normalizeSiteBadgeForRender(fromCatalog);
        }
    }
    var parsed = parseSiteBadgeValue(userObj.site_badge || userObj.siteBadge || {});
    return normalizeSiteBadgeForRender(parsed);
}
function applySiteBadgeInline(msgEl, userObj) {
    if (!msgEl || !msgEl.length) {
        return;
    }
    msgEl.find(".site-badge-inline").remove();
    applyGiftIconToTopicWrap(msgEl, userObj);
    var badge = getSiteBadgeForUser(userObj);
    if (!badge) {
        return;
    }
    var badgeEl = $("<span class='site-badge-inline'></span>");
    if (badge.icon) {
        var iconWrap = $("<span class='site-badge-inline-icon'></span>");
        iconWrap.append($("<img alt='badge' />").attr("src", badge.icon));
        badgeEl.append(iconWrap);
    }
    var nameEl = $("<span class='site-badge-inline-name'></span>");
    applyRoomOwnerBadgeBackground(nameEl, badge.bg, badge.bg_type);
    nameEl.text(badge.name);
    badgeEl.append(nameEl);
    msgEl.find(".u-topic").after(badgeEl);
}
function applySiteBadgeToTopicWrap(wrapEl, userObj) {
    if (!wrapEl || !wrapEl.length) {
        return;
    }
    wrapEl.find(".site-badge-inline").remove();
    applyGiftIconToTopicWrap(wrapEl, userObj);
    var badge = getSiteBadgeForUser(userObj);
    if (!badge) {
        return;
    }
    var badgeEl = $("<span class='site-badge-inline'></span>");
    if (badge.icon) {
        var iconWrap = $("<span class='site-badge-inline-icon'></span>");
        iconWrap.append($("<img alt='badge' />").attr("src", badge.icon));
        badgeEl.append(iconWrap);
    }
    var nameEl = $("<span class='site-badge-inline-name'></span>");
    applyRoomOwnerBadgeBackground(nameEl, badge.bg, badge.bg_type);
    nameEl.text(badge.name);
    badgeEl.append(nameEl);
    wrapEl.find(".u-topic").after(badgeEl);
}

function syncRoomCountLocal(roomId) {
    if (!roomId) {
        return;
    }
    var count = 0;
    $.each(users || [], function (i, e) {
        if (!e || e.s != null) {
            return;
        }
        if (String(e.roomid || "") === String(roomId)) {
            count++;
        }
    });
    roomCountsCache[roomId] = count;
    var room = getroom(roomId);
    var ht = $("#rooms .r" + roomId);
    if (ht.length) {
        var max = room ? room.max : "";
        ht.find(".uc").text(count + "/" + max).attr("v", count);
        ht.attr("v", count);
    }
}

function normalizeRoomId(roomId) {
    if (roomId === undefined || roomId === null) {
        return null;
    }
    var rid = String(roomId).trim();
    return rid === "" ? null : rid;
}

function refreshInRoomMarkers() {
    var currentRoomId = normalizeRoomId(myroom);
    $("#users").find(".inroom").removeClass("inroom");
    $("#rooms").find(".inroom").removeClass("inroom");
    if (!currentRoomId) {
        return;
    }
    $.each(users || [], function (i, u) {
        if (!u || !u.id || u.s != null) {
            return;
        }
        if (normalizeRoomId(u.roomid) === currentRoomId && ux[u.id] != null) {
            ux[u.id].addClass("inroom");
        }
    });
    $("#rooms").find(".r" + currentRoomId).addClass("inroom");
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

    var syncUsers = payload.users || {};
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
        var nextRoom = syncUsers[uid];
        nextRoom = normalizeRoomId(nextRoom);
        var prevRoom = normalizeRoomId(u.roomid);
        if (prevRoom === nextRoom) {
            return;
        }

        u.roomid = nextRoom;
        if (prevRoom) {
            syncRoomCountLocal(prevRoom);
        }
        if (nextRoom) {
            syncRoomCountLocal(nextRoom);
        }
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
    wrapEl.find(".u-gico").remove();
    var gi = getGiftIco(userObj);
    if (!gi) {
        return;
    }
    var gEl = $("<img class='u-gico fl' style='max-height:18px;margin:0 2px 0 0;object-fit:contain;' alt='' />");
    gEl.attr("src", gi);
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
    var r = getroom(normalizeRoomId(myroom));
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
            $(".redit").show();
        }
    } else {
        $(".roomtgl").hide();
        if (isme) {
            $("[data-target='#room']").hide();
        }
        if ($("#room.active").length != 0 && isme == true) {
            $("[data-target='#rooms']").trigger("click");
        }
        $(".ninr").hide();
        $(".rout").hide();
        $(".redit").hide();
        $("#tbox").css("background-color", "#AAAAAF");
    }
    updateRoomHeader();
    syncMicConnectionWithCurrentRoom();
}
function emopop(eid) {
    var emo = $(eid);
    emo.popover({
        placement: "top",
        html: true,
        content: function () {
            var emosh = $("<div style='max-width:340px;'    class='break corner'></div>");
            $.each(emos, function (i, e) {
                emosh.append('<img style="margin:2px;" class="emoi hand corner" src="emo/' + e + '" title="' + (i + 1) + '" eid="' + eid + '" onmousedown="pickedemo(this );return false;">');
            });
            return emosh[0].outerHTML;
        },
        title: "",
    });
}
function giftpop(eid, targetBox) {
    ensureAppSocialLoaded().then(function () {
        if (giftpop !== window.__giftpopDeferredLoader) {
            giftpop(eid, targetBox);
        }
    }).catch(function () {});
}
function pmgiftpop(eid, targetId) {
    ensureAppSocialLoaded().then(function () {
        if (pmgiftpop !== window.__pmgiftpopDeferredLoader) {
            pmgiftpop(eid, targetId);
        }
    }).catch(function () {});
}
function initGiftPopovers() {
    ensureAppSocialLoaded().then(function () {
        if (initGiftPopovers !== window.__initGiftPopoversDeferredLoader) {
            initGiftPopovers();
        }
    }).catch(function () {});
}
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
window.onunload = function () {
    prs();
};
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
    

    // e === myid ? ($.each(ic.peeres, function (e, t) {
    //     for (var o in t) o && fj(o, t[o].it);
    // }), (ia = {}), ie && (ie.getTracks().forEach((e) => e.stop()), (ie = null))) : $.each(ic.peeres, function (t, n) {
    //     for (var o in n) e === o && fj(e, n[o].it);
    // });
    var n = $("#prod" + e);
    n.children().show(), n.find(".ismute").hide(), n.removeClass("is_speaking"), n.find(".evant").hide(), n.find("audio").remove(), n.css("background-image", ""), n.attr("id", "");

    $.each(ia, function (slot, state) {
        if (state && state.id === e) {
            ia[slot].id = "";
            ia[slot].ev = !1;
        }
    });
    istalkromm = false;

    if (myid === e && typeof call !== "undefined" && call) {
        call.leave();
        leaveRoom();
    }

    inmic = false;

}

function isSlotAvailableForJoin(slotId) {
    var slot = parseInt(slotId, 10);
    if (!slot || slot < 1 || slot > 5) {
        return false;
    }
    if (slot > roomMicCount) {
        return false;
    }
    return !roomLockedSlots[String(slot)];
}

function getFirstAvailableSlot(preferredSlot) {
    var preferred = parseInt(preferredSlot, 10);
    if (preferred && isSlotAvailableForJoin(preferred)) {
        return String(preferred);
    }
    for (var i = 1; i <= roomMicCount; i++) {
        if (isSlotAvailableForJoin(i)) {
            return String(i);
        }
    }
    return "";
}

function canManageStageMicSlots() {
    try {
        if (power && (power.createroom || power.roomowner)) {
            return true;
        }
        var room = getroom(myroom);
        var me = getuser(myid);
        if (room && me && room.owner && me.idreg && room.owner == me.idreg) {
            return true;
        }
        return false;
    } catch (e) {
        return false;
    }
}

function applyMicAvailabilityUI() {
    getMicBarRoot().find(".prod").each(function () {
        var prod = $(this);
        var slot = String(prod.attr("data") || "");
        var slotNum = parseInt(slot, 10);
        var outOfRange = !slotNum || slotNum > roomMicCount;
        var unavailable = outOfRange || !!roomLockedSlots[slot];
        prod.toggle(!outOfRange);
        prod.toggleClass("slot-locked", unavailable);
        var icon = prod.find(".fa-microphone, .fa-lock").first();
        if (icon && icon.length) {
            if (unavailable) {
                icon.removeClass("fa-microphone").addClass("fa-lock");
            } else {
                icon.removeClass("fa-lock").addClass("fa-microphone");
            }
        }
        var number = prod.find(".number");
        if (number && number.length) {
            if (canManageStageMicSlots() && !outOfRange) {
                number.attr("title", "Click to lock/unlock this mic");
                number.css("cursor", "pointer");
            } else {
                number.removeAttr("title");
                number.css("cursor", "");
            }
        }
    });
}
function setStageLocalAudioEnabled(enabled) {
    var desired = !!enabled;
    var applied = false;
    
    try {
        if (window.call && typeof call.setLocalAudio === "function") {
            call.setLocalAudio(desired);
            applied = true;
        }
    } catch (err) {
        console.log("setLocalAudio failed:", err);
    }

    try {
        if (ie && typeof ie.getAudioTracks === "function") {
            var tracks = ie.getAudioTracks();
            if (tracks && tracks.length) {
                for (var i = 0; i < tracks.length; i++) {
                    if (tracks[i].readyState !== "ended") {
                        tracks[i].enabled = desired;
                        applied = true;
                    }
                }
            }
        }
    } catch (err2) {
        console.log("legacy mic toggle failed:", err2);
    }

    try {
        if (typeof ic !== "undefined" && ic && ic.peeres) {
            Object.keys(ic.peeres).forEach(function (slotKey) {
                var peers = ic.peeres[slotKey] || {};
                Object.keys(peers).forEach(function (peerKey) {
                    var peerObj = peers[peerKey];
                    var pc = peerObj && (peerObj.pc || peerObj.peerConnection || peerObj.connection);
                    if (!pc || typeof pc.getSenders !== "function") {
                        return;
                    }
                    pc.getSenders().forEach(function (sender) {
                        if (sender && sender.track && sender.track.kind === "audio" && sender.track.readyState !== "ended") {
                            sender.track.enabled = desired;
                            applied = true;
                        }
                    });
                });
            });
        }
    } catch (err3) {
        console.log("sender track toggle failed:", err3);
    }

    try {
        if (socket && myid) {
            socket.emit("broadcasting", {
                cmd: "mic-state",
                muted: !desired
            });
        }
    } catch (err4) {
        console.log("mic-state emit failed:", err4);
    }

    return applied;
}
function fmute(e) {
    e.preventDefault(), e.stopPropagation();
    var t = $(this);
    if (t.hasClass("stopmic")) {
        var o = t.parent().parent().parent(),
            n = o.attr("id").replace("prod", "");
        if (n === myid || power.createroom) {
            fm({
                it: o.attr("data"),
                target: n,
                type: "hang-up"
            });
        }
        t.parent().parent().parent().find("#showpf").hide();
    } else if (t.hasClass("sounds")) {
        var scope = t.parent().parent().parent();
        var targetId = (scope.attr("id") || "").replace("prod", "");
        var canControlOtherMic = (targetId === myid);
        if (!canControlOtherMic) {
            if (window.__voiceTrace) {
                window.__voiceTrace("sound:forbidden", { targetId: targetId, actor: myid });
            }
            scope.find("#showpf").hide();
            return;
        }
        var isMicOn = t.attr("data-mic-on") === "1";
        {
            if (isMicOn) {
                setStageLocalAudioEnabled(false);
                t.attr("data-mic-on", "0");
                t.text("Unmute");
                scope.find(".ismute").show();
            } else {
                setStageLocalAudioEnabled(true);
                t.attr("data-mic-on", "1");
                t.text("Mute");
                scope.find(".ismute").hide();
            }
        }
        scope.find("#showpf").hide();
    } else if (t.hasClass("profiles")) {
        var name = t.attr("id");
        upro(name);
        t.parent().parent().parent().find("#showpf").hide();
    }
}
function fmutes(e) {
    e.preventDefault(), e.stopPropagation();
    var t = $(this);
    var o = t.parent(),
        n = o.attr("id").replace("prod", "");
    name = t.find("#name").attr("class");
    if (n === myid || power.createroom) {
        $(".stopmic").css("display", "block");
    } else {
        $(".stopmic").css("display", "none");
    }
    if (t.find("#showpf").css("display") == "block") {
        t.find("#showpf").hide();
    } else {
        if (spsh) {
            spsh.hide();
        }
        t.find("#showpf").show();
        spsh = t.find("#showpf");
    }
}
function mutedall() {
    $(".prod").find("audio").each(function () {
        if (this.paused) {
            this.play();
            clearInterval(isstopmic);
            $(".ismute").hide();
        } else {
            this.pause();
            isstopmic = setInterval(() => {
                this.pause();
            }, 2000);
            $(".ismute").show();
        }
    });
}
function fp() {
    if (isrecorder == false && istalkromm == false) {

        var e = $(phtml);
      
        e.find(".sounds").attr("data-mic-on", "0").text("Mute");
        e.find(".evant").off().click(fmutes), e.find(".evant i").off().click(fmute), e.find(".prod").off().click(function () {
            var e = $(this),
                t = e.attr("data"),
                o = ia[t];
                var cs,nn=0,mm;
                // for(e;nn<=5;n++){
                //     console.log(e.find("id"));
                //     if(e.find("id")[nn]==myid)
                //     break
                // }
            if (o && o.ev) {
                var n = e.find("audio")[0];
                if (o.id === myid) {
                    if (window.__voiceTrace) {
                        window.__voiceTrace("stage:duplicateJoinBlocked", { slot: t, user: myid });
                    }
                    return;
                }
            }
            t = String(t || "");
            if (!isSlotAvailableForJoin(t)) {
                alert("ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ï؟½ ï؟½ï؟½ ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½");
                return;
            }
            return getuser(myid).rep >= istalkmicro ? void ( navigator.mediaDevices.getUserMedia(getStageAudioConstraints()).then(function (n) {
                (ie = n), fq(e, !0, n), socket.emit("broadcasting", {
                    cmd: "new",
                    it: t
                }), (o.ev = !0), (o.id = myid);
            }).catch(function (e) {
                fk(e, t, myid);
            })) : void alert("ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½ ï؟½ï؟½ï؟½ï؟½ï؟½ï؟½" + " " + istalkmicro);
        });
        e.find(".prod .number").off("click").on("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            if (!canManageStageMicSlots()) {
                return;
            }
            var prod = $(this).closest(".prod");
            var slot = String(prod.attr("data") || "");
            var slotNum = parseInt(slot, 10);
            if (!slotNum || slotNum < 1 || slotNum > roomMicCount) {
                return;
            }
            var isLocked = !!roomLockedSlots[slot];
            socket.emit("broadcasting", {
                cmd: isLocked ? "unlock-slot" : "lock-slot",
                it: slot
            });
        });
        getMicBarRoot().html(e);
        getMicBarRoot().css("padding", "3px");
    } else {
        alert("الرجاء المحاولة في وقت لاحق");
    }
}
function fq(e, t, o) {
    var n = document.createElement("audio");
    (n.srcObject = o), (n.muted = t), (n.autoplay = !0), (n.onpause = function () {
       // e.removeClass("is_speaking");
    }), (n.onplay = function () {
        e.addClass("is_speaking");
    }), n.addEventListener("ended", () => {
        //e.removeClass("is_speaking");
    });
    n.addEventListener("canplay", () => {
        e.addClass("is_speaking");
    });
    n.addEventListener("canplaythrough", () => {
        n.play();
    }), n.play(), $(n).appendTo(e);
}
var ib = null;

function clearSpeakingGlow() {
    getMicBarRoot().find(".prod").removeClass("speaking-gold");
}

function setSpeakingGlow(userId) {
    clearSpeakingGlow();
    if (!userId) {
        return;
    }
    $("#prod" + userId).addClass("speaking-gold");
}
function fx(e) {
    switch (e.cmd) {
        case "new":
            if (e.user) {
            
                if(ia[e.it].ev === false){
                 
                   
                }
                (ia[e.it].ev = !0), (ia[e.it].id = e.user);
                var t = getuser(e.user),
                    o = getMicBarRoot().find(".prod[data='" + e.it + "']");
                if (e.user === myid) {
                    var isMutedByStateNew = !!(micMutedUsers && micMutedUsers[String(myid)]);
                    setStageLocalAudioEnabled(!isMutedByStateNew);
                    if (shouldUseLegacyStageRtc()) {
                        ib = e.it;
                        for (var uix = 0; uix < users.length; uix++) {
                            var uu = users[uix];
                            if (!uu || uu.id === myid || uu.roomid !== myroom) {
                                continue;
                            }
                            fn(uu.id, ib);
                        }
                    }
                    if (window.__voiceTrace) {
                        window.__voiceTrace("stage:autoAudioState", { slot: e.it, user: e.user, enabled: !isMutedByStateNew });
                    }
                }
                o.attr("id", "prod" + t.id), o.find("#showpf > .sounds").attr("id", t.id), o.find("#showpf > .profiles").attr("id", t.id), o.children().hide(), o.find("#name").text(t.topic.slice(0, 8)), o.css("background-image", "url(" + removegifpic(t.pic) + ")"), o.find(".evant").show();
                
            } else {

                ib = e.it;
                for (var t, n = 0; n < users.length; n++)(t = users[n]), t.id !== myid && t.roomid === myroom && fn(t.id, ib);
               
            }
            break;
        case "err":
            fs(e.msg);
            break;
        case "speaking":
            setSpeakingGlow(e.user || "");
            break;
        case "send":
            fo(e.msgString);
            break;
        case "rleave":
           
            ft(e.user);
            if (e.user) { delete micMutedUsers[e.user]; setSpeakingGlow(""); }
            break;
            case "rleaves":
             
           
                ft(e.user);
            if (e.user) { delete micMutedUsers[e.user]; setSpeakingGlow(""); }
                break;
        case "rjoin":
            if (shouldUseLegacyStageRtc() && e.user && e.user !== myid && ie) {
                var mySlot = getMyStageSlot();
                if (mySlot) {
                    fn(e.user, mySlot);
                }
            }
            break;
        case "all":
            if(   flagsound==0)
            {
                main(myroom || null);
                joinRoom();
                flagsound=1;
            }
            // console.log("brodcast");
            // console.log(e.data);
            getMicBarRoot().html(""), fp(), (ia = e.data || {});
            roomMicCount = parseInt(e.micCount, 10) || 5;
            if (roomMicCount < 1) roomMicCount = 1;
            if (roomMicCount > 5) roomMicCount = 5;
            roomLockedSlots = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
            micMutedUsers = {};
            if (e.mutedUsers && typeof e.mutedUsers === "object") {
                $.each(e.mutedUsers, function (uid, muted) {
                    micMutedUsers[String(uid)] = !!muted;
                });
            }
            if (e.lockedSlots && typeof e.lockedSlots === "object") {
                for (var lk = 1; lk <= 5; lk++) {
                    var lks = String(lk);
                    roomLockedSlots[lks] = e.lockedSlots[lks] ? 1 : 0;
                }
            }
            applyMicAvailabilityUI();
            e.data && $.each(e.data, function (o, e) {
                if (e.ev) {
                //   console.log(e.ev);
                    var t = getuser(e.id),
                        n = getMicBarRoot().find(".prod[data='" + o + "']");
                    if (e.id === myid) {
                        var isMutedByState = !!(micMutedUsers && micMutedUsers[String(myid)]);
                        setStageLocalAudioEnabled(!isMutedByState);
                        if (window.__voiceTrace) {
                            window.__voiceTrace("stage:autoAudioStateFromAll", { slot: o, user: e.id, enabled: !isMutedByState });
                        }
                    }
                    n.attr("id", "prod" + t.id), n.find("#showpf > .sounds").attr("id", t.id), n.find("#showpf > .profiles").attr("id", t.id), n.children().hide(), n.find("#name").text(t.topic.slice(0, 8)), n.css("background-image", "url(" + removegifpic(t.pic) + ")"), n.find(".evant").show();
            
                }else{
                    // console.log(e.ev);
                }
            });
    }
}
function fo(t) {
    var o = JSON.parse(t);
    switch (o.type) {
        case "video-offer":
            fg(o);
            break;
        case "video-answer":
            fh(o);
            istalkromm = true;
            break;
        case "new-ice-candidate":
            fi(o);
            break;
        case "hang-up":

            var n = $("#prod" + o.target);
            if (myid === o.target) {
                ia[o.it].id === myid && ((ia[o.it].id = ""), (ia[o.it].ev = !1)), (istalkromm = false);
                n.children().show(), n.find(".ismute").hide(), n.removeClass("is_speaking"), n.find(".evant").hide(), n.find("audio").remove(), n.css("background-image", ""), n.attr("id", "");
            
                if (myid === o.target)
                setStageLocalAudioEnabled(false);

                inmic=false;
            }
            $.each(ic.peeres[o.it], function (e, t) {
                fj(t.socketId, t.it);
            });
    }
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
    },
};
function getStageAudioConstraints() {
    return {
        audio: {
            channelCount: 1,
            sampleRate: 16000,
            sampleSize: 16,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
        }
    };
}
var iceDisconnectTimers = {};
async function fr(e, t) {
    var iceServers = Array.isArray(window.RTC_ICE_SERVERS) && window.RTC_ICE_SERVERS.length
        ? window.RTC_ICE_SERVERS
        : [
            { urls: "stun:stun.l.google.com:19302" },
            { urls: "stun:stun1.l.google.com:19302" }
        ];
    var o = new RTCPeerConnection({
        iceServers: iceServers,
    });
    return (o.socketId = e), (o.it = t), (o.onicecandidate = fa), (o.oniceconnectionstatechange = fb), (o.onicegatheringstatechange = fc), (o.onsignalingstatechange = fd), (o.onnegotiationneeded = fe), (o.ontrack = ff), ic.set(e, o), o;
}
function fa(e) {
    e.candidate && fm({
        type: "new-ice-candidate",
        it: e.currentTarget.it,
        target: e.currentTarget.socketId,
        candidate: e.candidate
    });
}
function fb(e) {
    var t = ic.get(e.currentTarget.socketId, e.currentTarget.it);
    if (!t) {
        return;
    }
    var timerKey = String(t.it || "") + ":" + String(t.socketId || "");
    if (iceDisconnectTimers[timerKey]) {
        clearTimeout(iceDisconnectTimers[timerKey]);
        delete iceDisconnectTimers[timerKey];
    }
    switch (t.iceConnectionState) {
        case "connected":
        case "completed":
            return;
        case "failed":
            if (typeof t.restartIce === "function") {
                t.restartIce();
            } else {
                fj(e.currentTarget.socketId, t.it);
            }
            break;
        case "closed":
            fj(e.currentTarget.socketId, t.it);
            break;
        case "disconnected":
            // Weak mobile networks can flap into disconnected briefly.
            // Give ICE a chance to recover before force-closing.
            iceDisconnectTimers[timerKey] = setTimeout(function () {
                var p = ic.get(e.currentTarget.socketId, e.currentTarget.it);
                if (!p) {
                    return;
                }
                if (p.iceConnectionState === "disconnected") {
                    if (typeof p.restartIce === "function") {
                        p.restartIce();
                    }
                    setTimeout(function () {
                        var p2 = ic.get(e.currentTarget.socketId, e.currentTarget.it);
                        if (p2 && p2.iceConnectionState === "disconnected") {
                            fj(e.currentTarget.socketId, p2.it);
                        }
                    }, 4000);
                }
            }, 5000);
    }
}
function fc(e) {
    ic.get(e.currentTarget.socketId, e.currentTarget.it);
}
function fd(e) {
    var t = ic.get(e.currentTarget.socketId, e.currentTarget.it);
    switch (t.signalingState) {
        case "closed":
            fj(e.currentTarget.socketId, t.it);
    }
}
async function fe(e) {
    try {
        var t = ic.get(e.currentTarget.socketId, e.currentTarget.it);
        const o = await t.createOffer();
        if ("stable" != t.signalingState) return;
        await t.setLocalDescription(o), fm({
            it: t.it,
            target: t.socketId,
            type: "video-offer",
            sdp: t.localDescription
        });
    } catch (e) {
        fl(e);
    }
}
function ff(t) {
    fq($("#prod" + t.currentTarget.socketId), !1, t.streams[0]);
}
function fm(e) {
    var t = JSON.stringify(e);
    socket.emit("broadcasting", {
        cmd: "send",
        mj: t
    });
}
function fj(t, o) {
    var n = ic.get(t, o),
        s = $("#prod" + t + " audio");
        
    if (n) {
        
        if ((ia[o].id === t && ((ia[o].id = ""), (ia[o].ev = !1)), (n.ontrack = null), (n.onnicecandidate = null), (n.oniceconnectionstatechange = null), (n.onsignalingstatechange = null), (n.onicegatheringstatechange = null), (n.onnotificationneeded = null), n.getTransceivers().forEach((e) => e.stop()), s.length && s.parent().attr("data") === o)) {
            s.paused = !0;
            var d = $("#prod" + t);
            d.children().show(), d.removeClass("is_speaking"), d.find(".ismute").hide(), d.find(".evant").hide(), d.find("audio").remove(), d.css("background-image", ""), d.attr("id", "");
        }
        n.close(), ic.delete(t, o);
    }
}
var id = {},
    ie = null;
function hangUpCall(e) {
    fj(), fm({
        target: e,
        type: "hang-up"
    });
}
async function fn(e, t) {
    if (e === myid) return void fs("لايمكنك طلب الاتصال مع نفسك");
    if (!ie || typeof ie.getTracks !== "function") {
        return;
    }
    var o = ic.get(e, t);
    o || (o = await fr(e, t));
    try {
        ie.getTracks().forEach(function (track) {
            if (!track || track.readyState === "ended") {
                return;
            }
            var alreadyAdded = false;
            try {
                if (typeof o.getSenders === "function") {
                    var senders = o.getSenders() || [];
                    for (var si = 0; si < senders.length; si++) {
                        var st = senders[si] && senders[si].track;
                        if (st && st.id && track.id && st.id === track.id) {
                            alreadyAdded = true;
                            break;
                        }
                    }
                }
            } catch (senderErr) { }
            if (alreadyAdded) {
                return;
            }
            try {
                if (typeof o.addTrack === "function") {
                    o.addTrack(track, ie);
                } else if (typeof o.addTransceiver === "function") {
                    o.addTransceiver(track, {
                        streams: [ie]
                    });
                }
            } catch (addErr) {
                try {
                    if (typeof o.addTransceiver === "function") {
                        o.addTransceiver(track, {
                            streams: [ie]
                        });
                    }
                } catch (fallbackErr) {
                    fl(fallbackErr || addErr);
                }
            }
        });
    } catch (o) {
        fk(o, t, e);
    }
}
function addElements(a) {
    var b = document.createElement("div");
    b.classList.add("vieYoutube"), (b.style.cssText = "z-index: 5;float: left;position: absolute;background-color: white;border: 1px solid black;");
    var c = document.createElement("img");
    (c.style.width = "100%"), (c.src = "https://img.youtube.com/vi/" + a + "/0.jpg");
    var d = document.createElement("button");
    (d.innerText = "\u0627\u0631\u0633\u0627\u0644 \u0627\u0644\u0649 \u0627\u0644\u062D\u0627\u0626\u0637"), (d.style.width = "50%"), (d.style.margin = "2px 0"), (d.onclick = function () {
        var c = "https://www.youtube.com/watch?v=" + a;
        $(".tboxbc").val(c), sendbc(), b.remove();
    });
    var e = document.createElement("button");
    (e.style.width = "50%"), (e.style.margin = "2px 0"), (e.innerText = "\u0627\u0644\u063A\u0627\u0621"), (e.onclick = function () {
        b.remove();
    }), b.appendChild(c), b.appendChild(e), b.appendChild(d);
    var f = document.getElementsByClassName("youtubeSearch")[0];
    f.appendChild(b), $(".youtubeLoad").hide();
}
function addElements2(a,b) {


}
function ondata(cmd, data) {
    try {
        switch (cmd) {
            case "youtube":
                if (myid) {
                    alert(data);
                    addElements(data);
                };
                break;
            case "typing":
                if (myid) {
                    var pmWinTyping = $(".w" + data);
                    if (pmWinTyping.length) {
                        pmWinTyping.find(".typ").show();
                    }
                };
                break;
            case "Maxrep":
                if (myid) {
                    maxrep = data;
                }
                break;
                case "rremstori":
               alert("asdddd");
                stories.remove(data);
                break;
            case "IsTv":
                if (myid) {
                    if (data.tv) {
                        IsMyTV = data.tv;
                    }
                    if (data.pool) {
                        $("#pools").css("display", "block");
                    } else {
                        $("#pools").css("display", "none");
                    }
                    isrepl = data.reply;
                    islove = data.love;
                };
                break;
            case "coom":
                setInterval(function () {


                    if (myid) {
                        // alert(data);
                        if (data == true) {
                            // alert("yes");
                            cooment = true;
                        } else {
                            cooment = false;
                        }
                    };
                }, 50);
                break;
            case "stopTyping":
                if (myid) {
                    var pmWinStopTyping = $(".w" + data);
                    if (pmWinStopTyping.length) {
                        pmWinStopTyping.find(".typ").hide();
                    }
                };
                break;
            case "stories":


                var sd =
                    Zuck.buildTimelineItem(
                        data.lid,
                        data.pic,
                        data.topic,
                        " ",
                        timestamp(),
                        [

                            //[data.itid, data.type, 3,data.src ,data.msg, '', false, false, timestamp()]
                            [data.itid, data.type, 3, data.msg, '', '#', ' ', false, timestamp()]
                        ]
                    );



                socket.emit('stor', {

                    data: sd
                })
                if (stories.internalData.seenItems[data.lid])
                    stories.internalData.seenItems[data.lid] = false;
                addstor(sd);
                ondata("not", { force: true, msg: data.topic + " : " + "قام بإضافة قصة جديدة " + '\n' });
                AddMsg('stor', sd)
                if (stories.internalData.seenItems[data.lid])
                    stories.internalData.seenItems[data.lid] = false;

                break;
            case "fildel":
                $("#d2bc").empty();
                break;
            case "server":
                $(".s1").removeClass("label-warning").addClass("label-success").text(data.online);
                break;
            case "dro3":
                dro3 = data;
                break;
            case "gifts_git":
                giftsGit = $.isArray(data) ? data : [];
                initGiftPopovers();
                break;
            case "sicos":
                sico = data;
                break;
            case "room_badges":
                if ($.isArray(data)) {
                    roomBadgesCatalog = data;
                }
                break;
            case "site_badges":
                if ($.isArray(data)) {
                    siteBadgesCatalog = data;
                    $.each(users || [], function (i, e) {
                        updateu(e.id, e);
                    });
                }
                break;
                case "them":
                    them = data;
                    break;
                    case "cover":
                        cover = data;
                        break;
            case "emos":
                emos = data;
                emopop(".emobox");
                emopop(".emobc");
                initGiftPopovers();
                break;
            case "removede":
                $("#Hchat button").removeAttr("disabled");
                break;
            case "alert":
                alert(data);
                break;
            case "savepic":
                if (myid) {
                    $(".spic").attr("src", data);
                };

                break;
                case "savepic2":
                    if (myid) {
                        $(".spic2").attr("src", data);
                    };
                    
                    break;
            case "lavedon":
                if (myid) {
                    send("rleave", {});
             
                };
                break;
            case "rjoinad":
                if (myid) {
                    rjoinAdmin(data.rid, data.pwd);
                };
                break;
            case "ok":
                $(".ovr div").attr("class", "label-success").find("div").text("متصل ..");
                tried = 0;
                setTimeout(function () {
                    $(".ovr").remove();
                }, 1500);
                cpend = false;
                requestPresenceResync(true);
                if (pendingReconnectRoomSync) {
                    pendingReconnectRoomSync = false;
                    var targetRoomId = normalizeRoomId(myroom);
                    var targetRoom = targetRoomId ? getroom(targetRoomId) : null;
                    if (targetRoomId && (!targetRoom || !targetRoom.needpass)) {
                        setTimeout(function () {
                            socket.emit("msg", {
                                cmd: "rjoin",
                                data: {
                                id: targetRoomId,
                                pwd: "",
                                mr: targetRoomId
                                }
                            });
                        }, 150);
                    }
                }
                flushOutboundMsgQueue("postauth");
                break;
            case "sagin":
              
                $("#Hchat button").removeAttr("disabled");
                switch (data.msg) {
                    case "ok":
                      
                        yp=data.yp;
                        myid = data.id;
                        token = data.ttoken;
                        $('.ispoint').text(' ' + abbreviateNumber(data.point || 0));
                        $('.iscoin').text(formatCoinNumber(data.coin || 0));
                    
                        $(".spic").attr("src", data.pic);
                        $(".spic2").attr("src", data.pich);
                        window.onbeforeunload = confirmOnPageExit;
                        $(".dad").css("max-width", "100%");
                        $("#Hchat,.lonline").remove();
                        $("#d2,.footer,#d0").show();
                        fixSize(1);
                        if (data.uid) {
                            $("#chngpass").css("display", "block");
                        }
                        getMicBarRoot().css("padding", "0px");
                        $("#d2").css("padding-top", "0px");
                        stors(xxp);
                        loadRoomBadgesCatalog();
                        loadSiteBadgesCatalog();
                        flushOutboundMsgQueue("postauth");

                        let timerValue = localStorage.getItem('timer') || 500000000000000000000000000;
                        const wait = (ms) => new Promise(r => setTimeout(r, ms));

                        run();


                        async function run() {
                            while (true) {
                                if (timerValue <= 0) break;
                                timerValue--;
                                localStorage.setItem('timer', timerValue);
                                await wait(1000);
                            }

                            localStorage.setItem('timer', null);
                        }
                        break;
                    case "sviw":
                    
                        sviw=data.data;
                    break;
                    case "noname":
                        lstat("warning", "هذا الإسم غير مسجل !");
                        break;
                    case "badname":
                        lstat("warning", "يرجى إختيار أسم آخر");
                        break;
                    case "usedname":
                        lstat("danger", "هذا الإسم مسجل من قبل");
                        break;
                    case "banduser":
                        lstat("danger", "تم حظرك من الدردشة");
                        break;
                    case "badpass":
                        lstat("warning", "كلمه المرور غير مناسبه");
                    case "wrong":
                        lstat("danger", "كلمه المرور غير صحيحه");
                        break;
                    case "vpn":
                        lstat("danger", "(vpn) تم حظر الدول الاجنبيه");
                        break;
                    case "reg":
                        lstat("success", "تم تسجيل العضويه بنجاح !");
                        $("#u2").val($("#u3").val());
                        $("#pass1").val($("#pass2").val());
                        sagin(2);
                        break;
                }
                break;
            case "powers":
                if (myid) {
                    powers = data;
                    for (var i = 0; i < powers.length; i++) {
                        var pname = powers[i].name;
                        if (pname == "") {
                            pname = "_";
                        }
                        powers[pname] = powers[i];
                    }
                    var u = getuser(myid);
                    if (u != null) {
                        power = getpower(u.power || "");
                        if (power.cp) {
                            $(".cp").show();
                        } else {
                            $(".cp").hide();
                        }
                        if (power.publicmsg > 0) {
                            $(".pmsg").show();
                        } else {
                            $(".pmsg").hide();
                        }
                        if (power.publicmsghide > 0) {
                            $(".pmsghide").show();
                        } else {
                            $(".pmsghide").hide();
                        }
                    }
                    toggleBrbBotButton();
                    for (var i = 0; i < users.length; i++) {
                        var e = users[i];
                        updateu(e.id, e);
                    }
                    needUpdate = true;
                };
                break;
            case "rops":
                var r = getroom(getuser(myid).roomid);
                r.ops = [];
                $.each(data, function (i, e) {
                    r.ops.push(e.lid);
                });
                break;
            case "power":
                if (myid) {
                    power = data;
                    if (power.cp) {
                        $(".cp").show();
                    } else {
                        $(".cp").hide();
                    }
                    if (power.publicmsg > 0) {
                        $(".pmsg").show();
                    } else {
                        $(".pmsg").hide();
                    }
                    if (power.publicmsghide > 0) {
                        $(".pmsghide").show();
                    } else {
                        $(".pmsghide").hide();
                    }
                    toggleBrbBotButton();
                    $.each(users, function (i, e) {
                        if (e.power == power.name || e.s != null) {
                            updateu(e.id, e);
                        }
                    });
                };
                break;
            case "not":
                if (roomSavePending && data && data.force == 1) {
                    roomSavePending = false;
                    roomSavePendingMode = "";
                    roomSavePendingRoomId = "";
                }
                if (data.user != null && data.force != 1 && nonot == true) {
                    send("nonot", {
                        id: data.user
                    });
                    return;
                }
                var not = $($("#not").html()).first();
                var user = getuser(data.user);
                if (data.topic == "مراقبة") {
                    not.find("#isfil").text("مراقبة");
                } else if (data.topic == "ممنوعة") {
                    not.find("#isfil").text("ممنوعة");
                } else if (data.topic == "إعجاب") {
                    not.find("#isfil").text("إعجاب");
                    if (islove) {
                        StartLove();
                    }
                } else {
                    not.find("#isfil").text("تنبيه");
                }
                if (user != null) {
                    if (ismuted(user)) {
                        return;
                    }
                    var uh = $('<div class="fl borderg corner uzr" style="width:100%;"></div>');
                    uh.append("<img src='" + user.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                    uh.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                        user.topic +
                        '<span class="fr" style="color:grey;font-size:70%!important;">' +
                        user.idreg +
                        "</span>" +
                        "</div>");
                    uh.find(".u-topic").css({
                        "background-color": user.bg,
                        color: user.ucol
                    });
                    applySiteBadgeToTopicWrap(uh, user);
                    var ico = getico(user);
                    if (ico != "") {
                        uh.find(".u-ico").attr("src", ico);
                    }
                    not.append(uh);
                }
                not.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                not.css("margin-left", "+=" + notpos);
                notpos += 2;
                if (notpos >= 6) {
                    notpos = 0;
                }
                $(".dad").append(not);

                var notf = $($("#notf").html());
                var user = getuser(data.user);
                if (data.topic == 'مراقبة') {
                    notf.find('#isfil').text('مراقبة');
                } else if (data.topic == 'ممنوعة') {
                    notf.find('#isfil').text('ممنوعة');
                } else {
                    notf.find('#isfil').text('تنبيه');
                };
                if (user != null) {
                    if (ismuted(user)) {
                        return;
                    }

                    var uh1 = $('<div onclick="upro(`' + user.id + '`);" class="notification seohost" style="width:100%;"></div>');
                    uh1.append('<p id="isfil" class="notification__title label label-primary"></p> <br>');
                    uh1.append("<img src='" + user.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                    uh1.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                        user.topic +
                        "</div>" +
                        "<br>" +
                        '<span class="seohost">' + emo(data.msg) +
                        "</span>");
                    uh1.find(".u-topic").css({
                        "background-color": user.bg,
                        color: user.ucol
                    });
                    applySiteBadgeToTopicWrap(uh1, user);

                    var ico = getico(user);
                    if (ico != "") {
                        uh1.find(".u-ico").attr("src", ico);
                    }
                    if (data.topic == 'مراقبة') {
                        uh1.find('#isfil').text('مراقبة');
                    } else if (data.topic == 'ممنوعة') {
                        uh1.find('#isfil').text('ممنوعة');
                    } else {
                        uh1.find('#isfil').text('تنبيه');
                    };
                    $("#notficse").prepend(uh1);

                    var audio = document.getElementById("audio");
                    audio.play();

                    // var element = document.getElementById("tnbeh");
                    // element.classList.add("label-warning");
                }
                // notf.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                notf.css("margin-left", "+=" + notpos);
                notpos += 2;
                if (notpos >= 6) {
                    notpos = 0;
                }
                // $("#notf").prepend(notf);


                break;
            case "delbc":
                if (myid) {
                    $(".bid" + data.bid).remove();
                };
                break;
            case "bclist":
                if (myid) {
                    $.each(data, function (i, e) {
                        queueMessageRender(".d2bc", e);
                    });
                };
                break;
            case "bc^":
                if (myid) {
                    if (data.likes) {
                        applyWallLikeCountsFromData(data);
                    }
                };
                break;
            case "bcco":
                if (myid) {
                    var ee = $(".bid" + data.bid + "  .bccos");
                    $('<div style="border-top: 1px solid rgba(0,0,0,0.1);width: 100%;padding: 2px" class="fl"><div class="fl" style="width: 87%;text-align: right;" c><span class="fr" style="width: 100%;">' +
                        data.topic +
                        '</span><span class="fl" style="color: #7e7c7c;width: 100%">' +
                        data.pccus +
                        '</span></div><img class="fr" src="' +
                        data.pic +
                        '" style="width: 30px;height: 37px;border-radius: 50%;border: 1px solid #616161;"></div>').prependTo(ee);
                };
                break;
            case "bc":
                if (myid) {
                    queueMessageRender(".d2bc", data);
                    if (data.numb == 1) {
                        if ($(".dpnl").is(":visible") == false || !$("#wall").hasClass("active")) {
                            bcc++;
                            hl($(".bwall").text(bcc).parent(), "warning");
                        }
                    }
                };
                break;
            case "ty":
                var v = $(".tbox" + data[0]);
                if (v.length) {
                    v = v.parent().parent().parent().find(".typ");
                    if (data[1] == 1) {
                        v.show();
                    } else {
                        v.hide();
                    }
                }
                break;
            case "pmf":
                if (myid) {
                    send("pm", {
                        msg: "",
                        link: data.file,
                        id: data.id
                    });
                };
                break;
            case "pm":
                if (myid) {
                    if (ismuted(getuser(data.uid))) {
                        return;
                    }
                    if (data.force != 1 && nopm == true && $("#c" + data.pm).length == 0) {
                        send("nopm", {
                            id: data.uid
                        });
                        return;
                    }
                    openw(data.pm, false);
                    queueMessageRender("#d2" + data.pm, data, function () {
                        $(".w" + data.pm).find(".typ").hide();
                        var previewNode = $("#c" + data.pm).find(".u-msg");
                        var previewHtml = summarizePmMessageForChatList(data);
                        if (previewHtml) {
                            previewNode.html($(previewHtml));
                        } else {
                            previewNode.text(gettext($("<div>" + data.msg + "</div>")));
                        }
                        $("#c" + data.pm).insertAfter("#chats .chatsh");
                    });
                };
                break;
            case "ppmsg":
                if (myid) {
                    if (power.publicmsg == 0) {
                        return;
                    }
                    data.class = "ppmsgc";
                    queueMessageRender("#d2", data, function (e) {
                        e.find(".u-msg").append('<label style="margin-top:2px;color:blue" class="fl chroo fa fa-bullhorn">خاص</label>');
                    });
                }
                break;
            case "pmsg":
                if (myid) {
                    data.class = "pmsgc";
                    queueMessageRender("#d2", data, function (e) {
                        e.find(".u-msg").append('<label style="margin-top:2px;color:blue" class="fl chroo fa fa-bullhorn">إعلان</label>');
                    });
                }
                break;
            case "pmsghide":
                if (myid) {
                    var pmsgUser = getuser(data.id || "");
                    var not = $($("#not").html()).first();

                    not.find("#isfil").text("إعلان مهم");

                    var uh = $('<div class="fl borderg corner uzr" style="width:100%;"></div>');
                    uh.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                    uh.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                        data.topic +
                        "</div>");
                    uh.find(".u-topic").css({
                        "background-color": data.bg,
                        color: data.ucol
                    });
                    applySiteBadgeToTopicWrap(uh, pmsgUser);

                    not.append(uh);
                    not.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                    not.css("margin-left", "+=" + notpos);
                    notpos += 2;
                    if (notpos >= 6) {
                        notpos = 0;
                    }
                    $(".dad").append(not);
                    var notf = $($("#notf").html());

                    var uh1 = $('<div onclick="upro(`' + data.id + '`);" class="notification seohost" style="width:100%;"></div>');
                    uh1.append('<p id="isfil" class="notification__title label label-primary"></p> <br>');
                    uh1.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                    uh1.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                        data.topic +
                        "</div>" +
                        "<br>" +
                        '<span class="seohost">' + emo(data.msg) +
                        "</span>");
                    uh1.find(".u-topic").css({
                        "background-color": data.bg,
                        color: data.ucol
                    });
                    applySiteBadgeToTopicWrap(uh1, pmsgUser);

                    notf.find("p#isfil").text("إعلان مهم");

                    $("#notficse").prepend(uh1);
                }
                break;
            case "ppmsghide":
                if (myid) {
                    if (power.publicmsg == 0) {
                        return;
                    }
                    var ppmsgUser = getuser(data.id || "");
                    var not = $($("#not").html()).first();

                    not.find("#isfil").text("إعلان مهم للسوابر");

                    var uh = $('<div class="fl borderg corner uzr" style="width:100%;"></div>');
                    uh.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                    uh.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                        data.topic +
                        "</div>");
                    uh.find(".u-topic").css({
                        "background-color": data.bg,
                        color: data.ucol
                    });
                    applySiteBadgeToTopicWrap(uh, ppmsgUser);

                    not.append(uh);
                    not.append("<div   style='width:100%;display:block;padding:0px 5px;' class='break fl'>" + emo(data.msg) + "</div>");
                    not.css("margin-left", "+=" + notpos);
                    notpos += 2;
                    if (notpos >= 6) {
                        notpos = 0;
                    }
                    $(".dad").append(not);
                    var notf = $($("#notf").html());

                    var uh1 = $('<div onclick="upro(`' + data.id + '`);" class="notification seohost" style="width:100%;"></div>');
                    uh1.append('<p id="isfil" class="notification__title label label-primary"></p> <br>');
                    uh1.append("<img src='" + data.pic + "' style='width:24px;height:24px;' class='corner borderg fl'>");
                    uh1.append("<img class='u-ico fl ' style='max-height:18px;' > <div   style='max-width:80%;' class='dots chroo corner u-topic fl'>" +
                        data.topic +
                        "</div>" +
                        "<br>" +
                        '<span class="seohost">' + emo(data.msg) +
                        "</span>");
                    uh1.find(".u-topic").css({
                        "background-color": data.bg,
                        color: data.ucol
                    });
                    applySiteBadgeToTopicWrap(uh1, ppmsgUser);

                    notf.find("p#isfil").text("إعلان مهم للسوابر");

                    $("#notficse").prepend(uh1);
                }
                break;
            case "lvel":
                if (myid) {
                    data.class = "pmsgc";
                    queueMessageRender("#d2", data, function (e) {
                        e.find(".u-msg").append('<label style="margin-top:2px;color:blue" class="fl chroo fa fa-star">ترقية</label>');
                    });
                }
                new Audio("/imgs/win.mp3").play();
                break;
            case "microp":
                istalkmicro = data;
                break;
            case "muted":
                if (myid) {
                    muteit(getuser(data.uid));
                    if (data.ism == true) {
                        $("#tbox").css("background-color", "#AAAAAF");
                    } else {
                        $("#tbox").css("background-color", "#FFFFFF");
                    }
                };
                break;
            case "msg":
                if (myid) {
                    noteRoomMessageAck(data);
                    var u = getuser(data.uid || "");
                    if (u != null && ismuted(u)) {
                        return;
                    }
                    queueMessageRender("#d2", data);
                    break;
                }
            case "likemsg":
                if (myid) {
                    const islikemsg = msglist.findIndex((x) => x.mi == data.mi);
                    if (islikemsg != -1) {
                        const islikemsgs = msglist[islikemsg]["like"].findIndex((x) => x == data.id);
                        if (islikemsgs == -1) {
                            msglist[islikemsg].like.push(data.id);
                        }
                        $(".mi" + data.mi).find(".islikemsg > span").text(msglist[islikemsg].like.length);
                    } else {
                        $(".mi" + data.mi).find(".islikemsg > span").text(0);
                    }
                };
                break;
            case "delmsg":
                if (myid) {
                    $(".mi" + data).remove();
                };
                break;
            case "close":
                $(".ovr div").attr("class", "label-danger").find("div").text("..");
                close();
                break;
            case "ev":
                eval(data);
                break;
            case "ulist":
                if (myid) {
                    // console.log(data);
                    var dedupUsers = [];
                    var seenByIdentity = {};
                    var incomingById = {};
                    $.each(data || [], function (i, e) {
                        if (!e || !e.id) {
                            return;
                        }
                        var identityKey = "";
                        if (e.lid) {
                            identityKey = "lid:" + String(e.lid);
                        } else if (e.uid) {
                            identityKey = "uid:" + String(e.uid);
                        } else if (e.idreg) {
                            identityKey = "idreg:" + String(e.idreg);
                        } else {
                            identityKey = "id:" + String(e.id);
                        }
                        if (seenByIdentity[identityKey]) {
                            return;
                        }
                        seenByIdentity[identityKey] = true;
                        incomingById[String(e.id)] = true;
                        dedupUsers.push(e);
                    });
                    // Authoritative reconcile: remove stale users that are not present in snapshot.
                    $.each(users || [], function (i, existingUser) {
                        if (!existingUser || !existingUser.id) {
                            return;
                        }
                        var existingId = String(existingUser.id);
                        if (incomingById[existingId]) {
                            return;
                        }
                        if (ux[existingId]) {
                            ux[existingId].remove();
                        }
                        delete ux[existingId];
                        delete ucach[existingId];
                        wclose(existingId);
                    });

                    users = dedupUsers;
                    $(".busers").text($.grep(users, function (e) {
                        return e.s == null;
                    }).length);
                    $.each(users, function (i, e) {
                        ucach[e.id] = e;
                        AddUser(e.id, e);
                        updateu(e.id, e);
                    });
                    needUpdate = true;
                    schedulePresencePanelsRefresh(true);
                };
                break;
            case "u-":
                if (myid) {
                    var removedUser = getuser(data);
                    var removedRoomId = removedUser ? removedUser.roomid : null;
                    if (ux[data]) {
                        ux[data].remove();
                    }
                    delete ucach[data];
                    delete ux[data];
                    for (var i = 0; i < users.length; i++) {
                        if (users[i].id == data) {
                            users.splice(i, 1);
                            break;
                        }
                    }
                    wclose(data);
                    $(".busers").text($.grep(users, function (e) {
                        return e.s == null;
                    }).length);
                    syncRoomCountLocal(removedRoomId);
                    updateRoomHeader();
                    schedulePresencePanelsRefresh(true);
                }
                break;
            case "u+":
                if (myid) {
                    var ou = getuserbylid(data.lid);
                    if (ou != null) {
                        ondata("u-", ou.id);
                    }
                    ucach[data.id] = data;
                    users.push(data);
                    AddUser(data.id, data);
                    updateu(data.id, data);
                    needUpdate = true;
                    $(".busers").text($.grep(users, function (e) {
                        return e.s == null;
                    }).length);
                    syncRoomCountLocal(data.roomid);
                    updateRoomHeader();
                    schedulePresencePanelsRefresh(true);
                }
                break;
            case "ur":
                if (myid) {
                    var uid = data[0],
                        roomid = data[1];
                    roomid = normalizeRoomId(roomid);
                    var urTs = parseInt(data[2], 10);
                    if (isNaN(urTs)) {
                        urTs = Date.now();
                    }
                    var lastUrTs = parseInt(roomMoveEventTs[uid], 10) || 0;
                    // Socket events are ordered, but keep a very tolerant guard for rare out-of-order packets.
                    if ((lastUrTs - urTs) > 5000) {
                        return;
                    }
                    roomMoveEventTs[uid] = Math.max(lastUrTs, urTs);
                    var r = getroom(roomid);
                    var u = getuser(uid);
                    if (u == null) {
                        console.error("ur", data);
                        return;
                    }
                    var orid = normalizeRoomId(u.roomid);
                    var oroom = getroom(orid);
                    var changed = uid == myid || roomid == normalizeRoomId(myroom) || orid == normalizeRoomId(myroom);
                    if (uid == myid) {
                        myroom = roomid;
                    }
                    if (u != null) {
                        if (normalizeRoomId(myroom) == roomid && (!r || !r.broadcast)) {
                            getMicBarRoot().html("");
                            istalkromm = false;
                            getMicBarRoot().css("padding", "0px");
                            $("#d2").css("padding-top", "0px");
                        }
                        u.roomid = roomid;
                        refreshOpenProfileRoomInfo(uid);
                        if (orid && String(orid) !== String(roomid)) {
                            syncRoomCountLocal(orid);
                        }
                        syncRoomCountLocal(roomid);
                        if (uid == myid) {
                            needUpdate = true;
                            setTimeout(function () {
                                $('label[data-target="#users"]').click();
                            }, 600);
                            $("#users .inroom").removeClass("inroom");
                            $("#rooms .inroom").removeClass("inroom");
                            $("#rooms .bord").removeClass("bord");
                            if (r != null) {
                                $("#tbox").css("background-color", "");
                                $("#rooms .r" + roomid).addClass("bord");
                                $(".ninr,.rout").show();
                                if (r.owner == u.lid || r.owner == u.idreg || power.roomowner == true) {
                                    $(".redit").show();
                                } else {
                                    $(".redit").hide();
                                }
                                var nulled = false;
                                for (var i = 0; i < users.length; i++) {
                                    var e = users[i];
                                    if (ux[e.id] == null) { } else if (e.roomid == roomid) {
                                        ux[e.id].addClass("inroom");
                                    }
                                }
                                if (nulled) { }
                            } else {
                                $(".ninr,.rout,.redit").hide();
                                $("#tbox").css("background-color", "#AAAAAF");
                            }
                        } else {
                            if (changed) {
                                needUpdate = true;
                                if (ux[uid] != null) {
                                    if (roomid == normalizeRoomId(myroom) && normalizeRoomId(myroom) != null) {
                                        ux[uid].addClass("inroom");
                                    } else {
                                        ux[uid].removeClass("inroom");
                                    }
                                }
                            }
                        }
                        // Keep room members list authoritative after every room move.
                        // This avoids stale "inroom" flags when ur events arrive close together.
                        if (changed) {
                            roomChanged(uid == myid);
                            schedulePresencePanelsRefresh(true);
                        }
                        // Room counters are now updated from server-side rooms_counts snapshot
                        // to avoid race conditions when ur events arrive out of order.
                        if (r != null || oroom != null) {
                            needSort = true;
                        }
                        updateRoomHeader();
                    }
                }

                var roomStageCountLegacy = (r && typeof r.stage_count !== "undefined") ? r.stage_count : (r ? r.mic : null);
                if (myroom == roomid && roomStageCountLegacy) {


                    if (roomStageCountLegacy == "4") {
                        setTimeout(() => {
                            $(".mic").remove();
                        }, 10);
                    } else if (roomStageCountLegacy == "3") {
                        setTimeout(() => {


                            $(".mic").remove();
                            $(".mic2").remove();
                        }, 10);
                    } else if (roomStageCountLegacy == "2") {
                        setTimeout(() => {
                            $(".mic").remove();
                            $(".mic2").remove();
                            $(".mic3").remove();
                        }, 10);
                    } else if (roomStageCountLegacy == "1") {
                        setTimeout(() => {
                            $(".mic").remove();
                            $(".mic2").remove();
                            $(".mic3").remove();
                            $(".mic4").remove();
                        }, 10);
                    }
                }

                break;
            case "rooms_counts":
                if (myid && data && typeof data === "object") {
                    roomCountsCache = data || {};
                    var roomCounts = roomCountsCache;
                    $.each(rooms, function (i, room) {
                        if (!room || !room.id) {
                            return;
                        }
                        var count = parseInt(roomCounts[room.id], 10) || 0;
                        var ht = $("#rooms .r" + room.id);
                        if (ht.length) {
                            ht.find(".uc").text(count + "/" + room.max).attr("v", count);
                            ht.attr("v", count);
                        }
                    });
                    updateRoomHeader();
                    needSort = true;
                }
                break;
            case "presence_sync":
                if (myid && data && typeof data === "object") {
                    applyPresenceSync(data);
                }
                break;
            case "u^":
                if (myid) {
                    if (users == null) {
                        return;
                    }
                    if (ux[data.id] == null) {
                        return;
                    }
                    Object.assign(ucach[data.id], data);
                    if (Object.keys(data).length == 1 && data.rep != null) {
                        return;
                    }
                    var ou = getuser(data.id);
                    updateu(data.id, ou);
                    if (ou.topic != data.topic || ou.power != data.power || ou.roomid != data.roomid) {
                        needUpdate = true;
                    }
                    break;
                }
            case "r^":
                if (myid) {
                    if (data.id == myroom) {
                        data.ops = getroom(myroom).ops;
                    }
                    var or = getroom(data.id);
                    rcach[data.id] = data;
                    rooms = $.grep(rooms, function (value) {
                        return value.id != data.id;
                    });
                    if (or.topic != data.topic) {
                        needUpdate = true;
                    }
                    rooms.push(data);
                    updater(data);
                    updateRoomHeader();
                    if (roomSavePending && roomSavePendingMode === "edit" && String(roomSavePendingRoomId || "") === String(data.id || "")) {
                        roomSavePending = false;
                        roomSavePendingMode = "";
                        roomSavePendingRoomId = "";
                        alert("تم حفظ إعدادات الغرفة بنجاح");
                    }
                }
                break;
            case "rlist":
                if (myid) {
                    rooms = data;
                    $.each(rooms, function (i, e) {
                        rcach[e.id] = e;
                        addroom(e);
                    });
                    updateRoomHeader();
                };
                break;
            case "r+":
                if (myid) {
                    rcach[data.id] = data;
                    rooms.push(data);
                    addroom(data);
                    updateRoomHeader();
                    if (roomSavePending && roomSavePendingMode === "create") {
                        roomSavePending = false;
                        roomSavePendingMode = "";
                        roomSavePendingRoomId = "";
                        alert("تم إنشاء الغرفة وحفظ الإعدادات بنجاح");
                    }
                }
                break;
            case "r-":
                if (myid) {
                    delete rcach[data];
                    $(".r" + data).remove();
                    rooms = $.grep(rooms, function (value) {
                        return value.id != data;
                    });
                    updateRoomHeader();
                }
                break;
        }
    } catch (ero) {
        console.error(ero.stack);
        if (getUrlParameter("debug") == "1") {
            alert(cmd + "\n" + ero.stack);
        }
    }
}
var notpos = 0;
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
function sagin(i) {
    $("#Hchat button").attr("disabled", "true");
    switch (i) {
        case 1:
            send("g", {
                username: $("#u1").val(),
                gh: gh,
                ss: ccode(),
                refr: getv("refr"),
                r: getv("r"),
                uprofile: loadprofile()
            });
            setv("u1", encode($("#u1").val()));
            setv("isl", "no");
            break;
        case 2:
            send("sagin", {
                username: $("#u2").val(),
                stealth: $("#stealth").is(":checked"),
                password: $("#pass1").val(),
                gh: gh,
                ss: ccode(),
                refr: getv("refr"),
                r: getv("r")
            });
           
            setv("u2", encode($("#u2").val()));
            setv("p1", encode($("#pass1").val()));
            setv("isl", "yes");
            break;
        case 3:
            send("reg", {
                username: $("#u3").val(),
                password: $("#pass2").val(),
                gh: gh,
                ss: ccode(),
                refr: getv("refr"),
                r: getv("r")
            });
            break;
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
function lstat(stat, msg) {
    if (typeof msg !== "string") {
        msg = "";
    }
    // Keep the last visible status and ignore blank transient updates.
    if (msg.trim().length === 0) {
        return;
    }
    hl(".loginstat", stat).text(msg);
}
function shouldUseLegacyStageRtc() {
    return !(typeof livekitLocalTrack !== "undefined" && livekitLocalTrack);
}
function getMyStageSlot() {
    if (!ia || typeof ia !== "object") {
        return "";
    }
    for (var i = 1; i <= 5; i++) {
        var k = String(i);
        if (ia[k] && ia[k].ev && ia[k].id === myid) {
            return k;
        }
    }
    return "";
}
function setprofile() {
    var d = {};
    d.topic = $(".stopic").val();
    d.msg = $(".smsg").val();
    d.ucol = "#" + $(".scolor").val().split("#").join("");
    d.mcol = "#" + $(".mcolor").val().split("#").join("");
    d.bg = "#" + $(".sbg").val().split("#").join("");
    var u = getuser(myid);
    d.pic = u.pic;
    d.pich = u.pich;
    d.username = u.username;
    var xxx = $(".yp").val();
    d.yp = $(".yp").val();
    if(xxx.includes("youtu.be/")){
        var str= d.yp;
        var splitted = str.split('youtu.be/'); //this will output ["1234", "56789"]
        var first = splitted[0]; //"1234"
        var second = splitted[1]; //"56789"
        d.yp=splitted[1];
    }else if(xxx.includes("https") ||xxx.includes("http")  ){
        d.yp="";
    }
    setv("uprofile", JSON.stringify(d));
    send("setprofile", d);
}
function loadprofile() {
    var d = getv("uprofile");
    if (d == "") {
        return null;
    }
    try {
        return JSON.parse(getv("uprofile"));
    } catch (er) {
        return null;
    }
}
function AddUser(id, user) {
    var u = $(uhtml);
    if ($(".uid" + id).length) {
        return;
    }
    var ico = getico(user);
    var them = getthem(user);
    if (ico != "") {
        u.find(".u-ico").attr("src", ico);
    }
    if (them != "") {
        u.find(".u-them").css("background-image", 'url("' + them + '")');
        u.find(".u-them").css( "width", '100%');
        u.find(".u-them").css( "height", '100px');
        u.find(".u-them").css(  "background-size", 'cover');
        u.find(".u-them").css( "background-position", 'center center');
     
    }
    u.addClass("uid" + id);
    u.addClass("hid");
    u.attr("onclick", `upro('${user.id}');`);
    $("#users").append(u);
    ux[id] = $(".uid" + id);
}
function updateu(id, uuu) {
    var u = uuu || getuser(id);
    if (u == null) {
        return;
    }
    var ico = getico(u);
    var them = getthem(u);
    var cover = getcover(u);
    var stat = "imgs/s" + u.stat + ".png?2";
    if (u.s) {
        stat = "imgs/s4.png?2";
    }
    if (u.id == myid) {
        $(".spic").css("background-image", 'url("' + u.pic + '")');
        $(".spic2").css("background-image", 'url("' + u.pich + '")');
        $(".stopic").val(gettext($("<div>" + u.topic + "</div>")));
        $(".smsg").val(gettext($("<div>" + u.msg + "</div>")));
        $(".scolor").val(u.ucol).css("background-color", u.ucol).trigger("change");
        $(".mcolor").val(u.mcol || "#000").css("background-color", u.mcol || "#000");
        $(".sbg").val(u.bg).css("background-color", u.bg);
        $(".yp").val(gettext($("<div>" + u.yp + "</div>")));
        $(".iscoin").text(formatCoinNumber(u.coin || 0));
    }
    if (u.msg == "") {
        u.msg = "..";
    }
    var uh = ux[id];

    if(them != ""){
        if (them == "them/undefined") {
            uh.find(".u-them").css( "height", '0px');
            uh.find(".u-them").css("background-image", '');
      
        }
        else {
            uh.find(".u-them").css("background-image", 'url("' + them + '")');
            uh.find(".u-them").css( "width", '100%');
            uh.find(".u-them").css( "height", '100px');
            uh.find(".u-them").css(  "background-size", 'cover');
            uh.find(".u-them").css( "background-position", 'center center');
        }
     
    }else{
        uh.find(".u-them").css( "height", '0px');
        uh.find(".u-them").css("background-image", '');
    }
    if(cover != ""){
        if (cover == "cover/undefined" ) {
            if(them == "them/undefined" ){
                uh.find(".u-them").css( "height", '0px');
            }
            uh.find(".u-cover").css( "height", '0px');
            uh.find(".u-cover").css(  "margin", '0px');
           
            uh.find(".u-pic").css(  "margin", '2px');
            uh.find(".u-pic").css(  "width", '44px');
            uh.find(".u-pic").css(  "height", '44px');
            uh.find(".u-pic").css(  "border-radius", '6%');
            uh.find(".u-topic").css(  "margin", '0px');
            uh.find(".u-ico").css(  "margin-top", '0px');
            uh.find(".ustat").css(  "width", '8px');
            uh.find(".ustat").css(  "height", '48px');
            uh.find(".ustat").css(  "margin", '0px');
            uh.find(".u-msg").css(  "margin-top", '25px');
        }
        else {
            uh.find(".u-cover").attr("src", cover);
            uh.find(".u-cover").css( "border-radius", '6px%');
            uh.find(".u-cover").css( "position", 'absolute');
            uh.find(".u-cover").css(  "left", '0px');
            uh.find(".u-cover").css(  "top", '0px');
            uh.find(".u-cover").css(  "height", '70px');
            uh.find(".u-cover").css(  "margin", '14px');
            uh.find(".u-them").css( "width", '100%');
            uh.find(".u-them").css( "height", '100px');
            uh.find(".u-them").css(  "background-size", 'cover');
            uh.find(".u-them").css( "background-position", 'center center');
            uh.find(".u-pic").css(  "margin", '18px');
             uh.find(".u-pic").css(  "width", '62px');
             uh.find(".u-pic").css(  "height", '62px');
             uh.find(".u-pic").css(  "border-radius", '50%');
            uh.find(".u-topic").css(  "margin", '20px');
            uh.find(".u-topic").css(  "margin-top", '2px');
            uh.find(".ustat").css(  "width", '8px');
            uh.find(".ustat").css(  "height", '8px');
            uh.find(".ustat").css(  "margin", '8px');
            uh.find(".u-ico").css(  "margin-top", '2px');
            uh.find(".u-msg").css(  "margin-top", '-25px');
        }
     
    }else{
        uh.find(".u-cover").css( "height", '0px');
    }
    uh.find(".ustat").attr("src", stat);
    if (u.co == "--" || u.co == null || u.co == "A1" || u.co == "A2" || u.co == "EU") {
        uh.find(".co").remove();
    } else {
        uh.find(".co").attr("src", "flag/" + (u.co.toLowerCase().replace("il", "ps") || "tn") + ".png");
    }
    if (ismuted(u)) {
        uh.find(".muted").toggleClass("fa-ban", true);
    } else {
        uh.find(".muted").toggleClass("fa-ban", false);
    }
    if (u.meiut) {
        uh.find(".muteds").toggleClass("fa-ban", true);
    } else {
        uh.find(".muteds").toggleClass("fa-ban", false);
    }
    uh.attr("v", getpower(u.power).rank);
    if (ico != "") {
        uh.find(".u-ico").attr("src", ico);
    } else {
        uh.find(".u-ico").removeAttr("src");
    }
    uh.find(".uhash").text(u.idreg);
    uh.find(".u-topic").html(u.topic).css({
        "background-color": u.bg,
        color: u.ucol
    });
    applySiteBadgeToTopicWrap(uh, u);
    uh.find(".u-msg").html(emo(u.msg));
    uh.find(".u-pic").css("background-image", 'url("' + removegifpic(u.pic) + '")');
    uh = $("#c" + id);
    if (uh.length) {
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
        }
      
        uh.find(".ustat").attr("src", stat);
        uh.find(".u-topic").html(u.topic).css({
            "background-color": u.bg,
            color: u.ucol
        });
        applySiteBadgeToTopicWrap(uh, u);
        uh.find(".u-pic").css("background-image", 'url("' + removegifpic(u.pic) + '")');
        uh.find(".u-them").css("background-image", 'url("' + removegifpic(u.them) + '")');
        uh = $(".w" + id).find(".head .uzr");
        uh.find(".ustat").attr("src", stat);
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
        }
        applySiteBadgeToTopicWrap(uh, u);
    }
    stealthit(u);
    
    return;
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
function usearch() {
    if ($("#usearch").val() != lastus) {
        lastus = $("#usearch").val();
        if (lastus != "") {
            $("#usearch").removeClass("bg");
        } else {
            $("#usearch").addClass("bg");
        }
        $("#users .uzr").css("display", "");
        $.each($.grep(users, function (value) {
            return value.topic.split("ظ€").join("").toLowerCase().indexOf(lastus.split("ظ€").join("").toLowerCase()) == -1 && value.idreg.indexOf(lastus) != 0 && value.idreg.indexOf(lastus) != 1;
        }), function (i, e) {
            ux[e.id].css("display", "none");
        });
    }
    setTimeout(function () {
        usearch();
    }, 600);
}
usearch();
function updateusers() {
    if (needUpdate == false) {
        return;
    }
    refreshInRoomMarkers();
    $("#users").find(".uzr").sort(function (a, b) {
        var av = parseInt($(a).attr("v") || 0);
        var bv = parseInt($(b).attr("v") || 0);
        if ($(a).hasClass("inroom")) {
            av += 100000;
        }
        if ($(b).hasClass("inroom")) {
            bv += 100000;
        }
        if ($(a).hasClass("ninr")) {
            av += 9999;
        }
        if ($(b).hasClass("ninr")) {
            bv += 9999;
        }
        if (av == bv) {
            return ($(a).find(".u-topic").text() + "").localeCompare($(b).find(".u-topic").text() + "");
        }
        return av < bv ? 1 : -1;
    });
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
    }).catch(function () {});
}
function pmsg1() {
    ensureAppSendWallLoaded().then(function () {
        if (pmsg1 !== window.__pmsg1DeferredLoader) {
            pmsg1();
        }
    }).catch(function () {});
}
function sendstor(wfile) {
    ensureAppSendWallLoaded().then(function () {
        if (sendstor !== window.__sendstorDeferredLoader) {
            sendstor(wfile);
        }
    }).catch(function () {});
}
function pmsg() {
    ensureAppSendWallLoaded().then(function () {
        if (pmsg !== window.__pmsgDeferredLoader) {
            pmsg();
        }
    }).catch(function () {});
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
    }).catch(function () {});
}
window.__noteRoomMessageAckDeferredLoader = noteRoomMessageAck;
function Tsend() {
    ensureAppSendRoomLoaded().then(function () {
        if (Tsend !== window.__TsendDeferredLoader) {
            Tsend();
        }
    }).catch(function () {});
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
    var pwd = "";
    if (getroom(rid).needpass) {
        pwd = prompt("كلمه المرور؟", "");
        if (pwd == "") {
            return;
        }
    }
    send("rjoin", {
        id: rid,
        pwd: pwd,
        mr:myroom
    });
    flagsound=0;
}
function rjoinAdmin(rid, pass) {
    if (getroom(rid).needpass) {
        send("rjoin", {
            id: rid,
            pwd: pass
        });
    } else {
        rjoin(rid);
    }
}
var umsg = "*";
function emo(data) {
    if (typeof data !== "string" || (data.indexOf("ف") === -1 && data.indexOf("ظپ") === -1 && data.indexOf(":g") === -1)) {
        return data;
    }
    for (i = 0; i < 5; i++) {
        var emov = "(?:\\u0641|ظپ)";
        var rg = new RegExp("(^| )" + emov + "([0-9][0-9][0-9]|[0-9][0-9]|[0-9])( |$|\n)");
        var match = rg.exec(data);
        if (match != null) {
            var inx = parseInt(match[2]) - 1;
            if (inx < emos.length && inx > -1) {
                data = data.replace(rg, '$1<img src="emo/' + emos[inx] + '" alt="\u0641$2" title="\u0641$2" class="emoi">$3');
            }
        }
    }
    if (typeof data == "string" && giftsGit && giftsGit.length) {
        data = data.replace(/:g([0-9]{1,3}):/g, function (m, num) {
            var inx = parseInt(num, 10) - 1;
            if (inx < 0 || inx >= giftsGit.length) return m;
            var g = giftsGit[inx];
            if (!g || !g.file) return m;
            return '<img src="gifts_git/' + g.file + '" alt="' + m + '" title="' + m + '" class="emoi">';
        });
    }
    return data;
}
function updateTimes() {
    $.each($(".tago"), function (i, e) {
        if ($(e).attr("ago") == null) {
            $(e).attr("ago", new Date().getTime());
        } else {
            $(e).html(agoo(parseInt($(e).attr("ago"))));
        }
    });
    setTimeout(function () {
        updateTimes();
    }, 15000);
    prs();
}
function addstor(params) {
    ensureAppSocialLoaded().then(function () {
        if (addstor !== window.__addstorDeferredLoader) {
            addstor(params);
        }
    }).catch(function () {});
}
window.__addstorDeferredLoader = addstor;
function agoo(d) {
    var dd = new Date().getTime() - d;
    var v = Math.abs(dd) / 1000;
    if (v < 59) {
        ("الآن");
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
    var p = /(?:\s+)?(?:^)?(?:https?:\/\/)?(?:http?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(\s+|$)/;
    return url.match(p) ? [RegExp.$1.split("<").join("&#x3C;").split("'").join("").split('"').join("").split("&").join(""), RegExp.lastMatch] : [];
}
function scrollRoomFeedToLatest(feed) {
    if (!feed || !feed.length || !feed[0]) {
        return;
    }
    var el = feed[0];
    var apply = function () {
        el.scrollTop = el.scrollHeight;
    };
    if (window.requestAnimationFrame) {
        window.requestAnimationFrame(apply);
    } else {
        apply();
    }
}
function ytube(lnk, e) {
    $('<iframe width="95%" style="max-width:240px;" height="200" src="' + lnk + '" frameborder="0" allowfullscreen></iframe>').insertAfter($(e));
    $(e).remove();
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
function replaymsg(data) {
    isreplydone = data;
    const reply = $(".isreply");
    reply.css("display", "block");
    reply.html('<div onclick="norpl()" class="item2 fa fa-close" style="color:#fff;position: absolute;padding: 18px;font-size: 20px !important;background:rgba(220,0,0,0.8)"></div>' +
        '<div class="grid-container">' +
        '<div class="item3">' +
        data.topic +
        "</div>" +
        '<div class="item5" style="text-align:right">' +
        data.msg +
        "</div>" +
        "</div>");
    fixSize();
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
function enhanceMessageMediaLinks(msg) {
    var links = msg.find("a.uplink");
    if (!links.length) {
        return;
    }
    links.each(function () {
        var linkEl = $(this);
        var lnk = linkEl.attr("href") || "";
        var ext = lnk.split(".").pop().toLowerCase();
        var mim = mime[ext] || "";
        var button = null;
        if (mim.match(/image/i)) {
            button = $("<button class='btn fl fa fa-image'>عرض الصوره</button>");
            button.on("click", function () {
                $("<a href='" + lnk + "' target='_blank'><img style='max-width:240px;max-height:200px; margin-bottom:10px; box-shadow:1px 1px 6px 3px #999;' src='" + lnk + "' class='hand fitimg'></a>").insertAfter(button);
                button.remove();
            });
        } else if (mim.match(/video/i)) {
            button = $("<button class='btn fl fa fa-youtube-play'>عرض الفيديو</button>");
            button.on("click", function () {
                $("<video style='width:95%;max-height:200px;' controls><source src='" + lnk + "'></video>").insertAfter(button);
                button.remove();
            });
        } else if (mim.match(/audio/i)) {
            button = $("<button class='btn fl fa fa-youtube-play'>مقطع صوت</button>");
            button.on("click", function () {
                $("<audio style='width:100%;' controls><source src='" + lnk + "' type='audio/mpeg'></audio>").insertAfter(button);
                button.remove();
            });
        }
        if (button) {
            button.insertAfter(linkEl);
            linkEl.remove();
        }
    });
}

function trimMessageList(container, isBroadcast) {
    var maxItems = isBroadcast ? 100 : 36;
    var items = container.children(".mm");
    var extra = items.length - maxItems;
    if (extra <= 0) {
        return;
    }
    if (isBroadcast) {
        items.slice(-extra).remove();
    } else {
        items.slice(0, extra).remove();
    }
}

function keepMessageViewportStable(container, msg, isBroadcast) {
    if (isBroadcast) {
        if (container[0].scrollTop === 0) {
            container.scrollTop(msg.innerHeight());
        }
        container[0].scrollTop = 0;
        return;
    }
    scrollRoomFeedToLatest(container);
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
    var currentCount = parseInt($.trim(btn.text()), 10) || 0;
    btn.attr("data-liked", "1");
    btn.text(currentCount + 1);
    send("likebc", {
        state: state,
        bid: bid
    });
    setTimeout(function () {
        btn.removeAttr("data-like-pending").css("opacity", "");
    }, 1200);
    return false;
}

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
        heartBtn.attr("data-liked", "1").addClass("disabled").css("opacity", "0.85");
    } else {
        heartBtn.removeAttr("data-liked").removeClass("disabled").css("opacity", "");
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
        heartBtn.text(heartCount > 0 ? heartCount : "\u00A0");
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
        heartBtn.text(heartCount > 0 ? heartCount : "\u00A0");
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

function queueMessageRender(target, data, afterRender) {
    if (!target || !data) {
        return;
    }
    if (!pendingMessageRenderQueues[target]) {
        pendingMessageRenderQueues[target] = [];
    }
    pendingMessageRenderQueues[target].push({
        data: data,
        afterRender: afterRender
    });
    schedulePendingMessageRender();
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
        for (var i = 0; i < items.length; i++) {
            var entry = items[i];
            var rendered = AddMsg(target, entry.data, {
                skipViewportUpdate: i !== items.length - 1
            });
            if (typeof entry.afterRender === "function") {
                try {
                    entry.afterRender(rendered, entry.data);
                } catch (e) {}
            }
        }
    }
}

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
    options = options || {};

    if (wid == "stor") {


        return
    }
    var msg = $(umsg);
    var msgPic = msg.find(".u-pic");
    var msgAgo = msg.find(".tago");
    var msgTopic = msg.find(".u-topic");
    var msgReply = msg.find(".u-rply");
    var msgBody = msg.find(".u-msg");
    var msgIcon = msg.find(".u-ico");
    var u = getuser(data.uid);
    msgPic.css("background-image", 'url("' + removegifpic(data.pic) + '")').attr("onclick", `upro('${data.uid}');`);
    msgAgo.attr("ago", data.t);
    msgTopic.html(data.topic).css("color", data.ucol);
    if (data.reply) {
        msg.css("background", "aliceblue");
        msgReply.css("display", "block");
        msgReply.html('<div class="grid-container" style="margin-left:0px;border-radius:0px;border-left:4px solid cornflowerblue">' +
            '<div class="item3" style="text-align:left">' +
            data.reply.topic +
            "</div>" +
            '<div class="item5" style="text-align:left">' +
            data.reply.msg +
            "</div>" +
            '<hr style="margin:0;"></div>');
    }
    data.msg = emo(data.msg);
    var normalizedMsg = typeof data.msg === "string" ? data.msg.replace(/\n/g, "") : "";
    var yt = normalizedMsg.indexOf("youtu") !== -1 ? ytVidId(normalizedMsg) : [];
    if (yt.length > 1 && wid != "#d2") {
        data.msg = data.msg.replace(yt[1], "<button onclick='ytube(\"https://www.youtube.com/embed/" +
            yt[0] +
            "\",this);' style='font-size:40px!important;width:100%;max-width:200px;' class='btn fa fa-youtube'><img style='width:80px;' alt='[YouTube]' onerror='$(this).parent().remove();' src='https://img.youtube.com/vi/" +
            yt[0] +
            "/0.jpg' ></button>");
    }
    if (data.brbWinner) {
        data.msg = renderBrbWinnerMarkup(data.brbWinner, data.msg || "فائز بوت برب");
    }
    msgBody.html(data.msg).css("color", data.mcol);
    if (data.class != null) {
        msg.addClass(data.class);
    }
    msg.addClass("mm");
    if (u != null) {
        var ico = getico(u);
        if (ico != "") {
            msgIcon.attr("src", ico);
        }
        msgTopic.css({
            color: u.ucol,
            "background-color": u.bg
        });
    } else {
        msgIcon.remove();
        msgTopic.css({
            color: data.ucol || "#000",
            "background-color": data.bg || ""
        });
    }
    applySiteBadgeInline(msg, u);
    applyOwnerBadgeInline(msg, u);
    var isbc = wid == ".d2bc";
    if (data.bid != null) {
        msg.find('.uzr').css('width', '78%')
        msg.css({
            width: "100%"
        });
        msg.addClass("bid" + data.bid);
        var vxsa = parseArrayPayload(data.bcc);
        var liks = parseArrayPayload(data.likes);
        if (power.delbc || data.lid == getuser(myid).lid) {
            msg.append("<a id='remove' onclick=\"send('delbc',{bid:'" + data.bid + '\'})" style="padding: 1px;padding-left: 3px;border: 2px solid #b01813;background-color: #b01813 !important;border-radius: 6px;margin: 1px 0px 0 1px;" class="btn minix btn-primary fa fa-times ' + (dbcb == false ? "fl" : "fr") + '">&nbsp;</a>');
        }
        var initialLikeCount = resolveWallHeartCount(data, liks);
        msg.append("<a id='like' onclick=\"return wallLikeClick(this,'" + data.bid + "',2,event)\" style=\"padding: 2px;border: 2px solid #d9534f;background: #d9534f;border-radius: 4px;margin: 1px 3px 0 1px;\" class=\"like2 btn minix btn-danger fa fa-heart fr\">" + (initialLikeCount > 0 ? initialLikeCount : "&nbsp;") + "</a>");
        msg.append('<a id="giftbc" tabindex="0" onclick="wallGiftPop(this,\'' + (data.lid || "") + '\',\'' + (data.uid || "") + '\',event);return false;" style="padding:2px;border:2px solid #3d8b5f;background:#3d8b5f !important;border-radius:5px;margin:1px 0px 0 1px;" class="btn minix btn-primary fa fa-gift fr">&nbsp;</a>');
        if (cooment == true) {
            msg.append('<a id="cooment" onclick="console.log($(this).parent().children(\'.sco\').toggle())"style="padding: 2px;border: 2px solid #47525d;background: #47525d !IMPORTANT;border-radius: 5px;margin: 1px 0px 0 1px;" class="btn minix btn-primary fa fa-comment fr"> ' + vxsa.length || 0 + '</a>')
            msg.append('<div class="sco" style="display: none;width: 100%;"><input class="fl" style="margin-left:10px" placeholder="أكتب تعليقك هنا" type="text" ><button onclick="send(\\\'sco\\\',{bid:\\\'' + data.bid + '\\\',c:$(this).parent().children(\\\'input\\\').val()});$(this).parent().toggle()" style=" margin-top:2px;margin-left:2px;" class="fa fa-send sndbc fl btn btn-primary">إرسال</button><div>')
            var mmm = $('<div class="bccos" style="float: right;width: 100%;padding: 2px" ></div>')
            $.each(vxsa, function (i, e) {
                $('<div style="border: 1px solid;float: right;width: 100%;padding: 2px;margin-bottom: -1px;" class="fl"><div class="fl" style="width: 87%;text-align: right;" c><span class="fr" style="width: 100%;">' + e.topic + '</span><span class="fl" style="color: #7e7c7c;width: 100%">' + e.pccus + '</span></div><img class="fr" src="' + e.pic + '" style="width: 30px;"></div>').prependTo(mmm);
            })
        }
        msg.append(mmm);
    }
    if (data.mi != null) {
        msglist.push({
            mi: data.mi,
            like: []
        });
        msg.addClass("mi" + data.mi);
        const iksm = msglist.findIndex((x) => x.mi == data.mi);
        if (iksm != -1) { } else { }
        if (power.delmsg) {
            msg.append("<div onclick=\"send('delmsg', {mi:'" + data.mi + '\',topic:$(this).parent().find(\'.u-topic\').text()});"style="display: inline-flex;margin-top: 25px;padding: 4px;top: -15px;right: -34px;" class="btn minix btn-primary fa fa-times fr">&nbsp;</div>');
        }
        if (!data.reply && isrepl) {
            msg.append("<div onclick=\"replaymsg({id:'" + data.mi + '\',msg:$(this).parent().find(\'.u-msg\').text(),topic:$(this).parent().find(\'.u-topic\').text()});" style="display:flex;margin-top:25px;margin-right:2px;padding:4px;" class="btn minix btn-primary fa fa-reply fr">&nbsp;</div>');
        }
    }
    var w = $(wid);
    enhanceMessageMediaLinks(msg);
    if (isbc == true) {
        msg.prependTo(w);
    } else {
        msg.appendTo(w);
    }
    if (data.bid != null) {
        var pendingLikesPayload = pendingWallLikeCounts[String(data.bid)];
        var pendingLikeCount = pendingWallLikeCounts[String(data.bid) + ":count"];
        var initialPayload = {
            bid: data.bid,
            likes: (typeof pendingLikesPayload !== "undefined") ? pendingLikesPayload : data.likes,
            like2_count: (typeof pendingLikeCount !== "undefined") ? pendingLikeCount : data.like2_count
        };
        applyWallLikeCountsFromData(initialPayload);
    }
    trimMessageList(w, isbc);
    if (!options.skipViewportUpdate) {
        keepMessageViewportStable(w, msg, isbc);
    }
    return msg;
}
var isclose = false;
function gift(id, dr3, coin) {
    ensureAppSocialLoaded().then(function () {
        if (gift !== window.__giftDeferredLoader) {
            gift(id, dr3, coin);
        }
    }).catch(function () {});
}
function giftIcon(id, dr3) {
    ensureAppSocialLoaded().then(function () {
        if (giftIcon !== window.__giftIconDeferredLoader) {
            giftIcon(id, dr3);
        }
    }).catch(function () {});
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
    }).catch(function () {});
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
function uthem(id,  uthem) {
    if ( uthem == null) {
        return;
    }
    if ( uthem == "") {
        send("uthem-", {
            u2: id
        });
    } else {
        send("uthem", {
            u2: id,
            uthem:  uthem
        });
    }
}
function ucover(id,  ucover) {
    if ( ucover == null) {
        return;
    }
    if ( ucover == "") {
        send("ucover-", {
            u2: id
        });
    } else {
        send("ucover", {
            u2: id,
            ucover:  ucover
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
    setTimeout('prs();location.href="/";', i || 3000);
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
    updateu(u.id);
    saveblocked();
}
function ismuted(u) {
    for (var i = 0; i < blocked.length; i++) {
        var bl = blocked[i];
        if (bl.lid == u.lid) {
            return true;
        }
    }
    return false;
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
    var rowner = power.roomowner;
    var u = getuser(id);
    requestPresenceResync(true);
    
    ybshort="https://youtu.be/"+u.yp;
    // console.log(ybshort);
    ybshortimg="https://img.youtube.com/vi/1ExUv9x9H4g/0.jpg";
    addElements2(ybshort,ybshortimg);
    if (u == null) {
        return;
    }
    if (u.s && getpower(u.power).rank > power.rank) {
        return;
    }
    var ht = $("#upro");
    ht.attr("data-profile-user-id", id);
    ht.attr("data-profile-user-lid", String((u && u.lid) || ""));
    var upic = u.pic.split(".");
    if (u.pic.split("/").pop().split(".").length > 2) {
        upic.splice(upic.length - 1, 1);
    }
    ht.find(".star").html("");
    ht.find(".timetoday").text();
    ht.find(".pointtop").text();
    istogladmin = true;
    $(".isadmin").hide();
    $(".notadmin").show();
    $("#myadmin").text("أدوات إداريه");
    if (u.evaluation >= 0 && u.evaluation < 2000) {
        ht.find(".star").html('<i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 2000 && u.evaluation < 4000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 4000 && u.evaluation < 6000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 6000 && u.evaluation < 8000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation >= 8000 && u.evaluation < 10000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star"></i>');
    } else if (u.evaluation > 10000) {
        ht.find(".star").html('<i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i><i class="fa fa-star" style="color:orange"></i>');
    }
    ht.find(".spic2").css("background-image", 'url("' + u.pich + '")').removeClass("fitimg").addClass("fitimg");
    ht.find(".u-pic").css("background-image", 'url("' + upic.join(".") + '")').removeClass("fitimg").addClass("fitimg");
    if(ybshort == "https://youtu.be/")
    {
        ht.find(".proyps").text(" ");
        ht.find(".proyps2").text("لايوجد ");
      
    }else{
        ht.find(".proyps").text(ybshort);
        ht.find(".proyps2").text("قم بنسخ الرابط ولصقة في الحائط للاستماع ");
    }
  
    if (u.time != null) {
        ht.find(".timetoday").text(new Date(new Date().getTime() - u.time).getTime().time() + " : متصل منذ");
    }
    ht.find(".user-name").text(u.topic);
    ht.find(".user-pow").text(u.power);
    if(u.stat==0){
        ht.find(".user-st").text("متصل");
        ht.find(".stat-s").css("color","green");
        
    }else if(u.stat==1){
        ht.find(".user-st").text("بعيد عن الجهاز");
        ht.find(".stat-s").css("color","#f0ad4e");
    }
    ht.find(".user-pow").text(u.power);
    ht.find('.pointtop').text(u.evaluation + ' : النقاط');
    ht.find(".u-msg").html(u.msg);
    if (uf[(u.co || "").toLocaleLowerCase()] != null) {
        ht.find(".u-co").text(uf[u.co.toLocaleLowerCase()]).append('<img class="fl" src="flag/' + (u.co.toLowerCase().replace("il", "ps") || "tn") + '.png">');
    } else {
        ht.find(".u-co").text("--");
    }
    var ico = getico(u);
    var rtxt = "بدون غرفه";
    var room = getroom(normalizeRoomId(u.roomid));
    if (power.unick == true || (power.mynick == true && id == myid)) {
        $(".u-topic").val(u.topic);
     
        
        $("#myadmin").show();
        ht.find(".nickbox").show();
        ht.find(".u-nickc").off().click(function () {
            send("unick", {
                id: id,
                nick: ht.find(".u-topic").val()
            });
        });
    } else {
        ht.find(".nickbox").hide();
    }
    if (power.loveu) {
        ht.find(".roomzbox").show();
        $("#myadmin").show();
        ht.find(".rpwd").val("");
        var pba = ht.find(".roomz");
        pba.empty();
        for (var i = 0; i < rooms.length; i++) {
            var hh = $("<option></option>");
            hh.attr("value", rooms[i].id);
            if (rooms[i].id == myroom) {
                hh.css("color", "blue");
                hh.attr("selected", "true");
            }
            hh.text("[" +
                $("#rooms .r" + rooms[i].id).attr("v").padStart(2, "0") +
                "]" +
                rooms[i].topic);
            pba.append(hh);
        }
        var options = $("#rooms .roomz option");
        var arr = options.map(function (_, o) {
            return {
                t: $(o).text(),
                v: o.value
            };
        }).get();
        arr.sort(function (o1, o2) {
            var t1 = o1.t.toLowerCase(),
                t2 = o2.t.toLowerCase();
            return t1 > t2 ? -1 : t1 < t2 ? 1 : 0;
        });
        ht.find(".uroomz").off().click(function () {
            send("action", {
                cmd: "rinvite",
                id: id,
                rid: pba.val(),
                pwd: ht.find(".rpwd").val()
            });
        });
    } else {
        ht.find(".roomzbox").hide();
    }
    if (power.ulike) {
        $("#myadmin").show();
        ht.find(".likebox").show();
        ht.find(".likebox .likec").val(u.rep);
        ht.find(".ulikec").off().click(function () {
            var likes = parseInt(ht.find(".likebox .likec").val()) || 0;
            send("setLikes", {
                id: u.id,
                likes: likes
            });
        });
    } else {
        ht.find(".likebox").hide();
    }
    if (power.unick) {
        ht.find(".msgbox").show();
        $("#myadmin").show();
        ht.find(".msgbox .usmsg").val(u.msg);
        ht.find(".usmsgs").off().click(function () {
            var msgs = ht.find(".msgbox .usmsg").val();
            send("setMsg", {
                id: u.id,
                msg: msgs
            });
        });
    } else {
        ht.find(".msgbox").hide();
    }
    if (power.edituser) {
        ht.find(".sitebadgebox").show();
        $("#myadmin").show();
        var selectedSiteBadgeId = (u.site_badge_id || "").toString().trim();
        if (!selectedSiteBadgeId) {
            var parsedUserBadge = parseSiteBadgeValue(u.site_badge || {});
            selectedSiteBadgeId = parsedUserBadge && parsedUserBadge.id ? String(parsedUserBadge.id).trim() : "";
        }
        loadSiteBadgesCatalog(function () {
            populateUserSiteBadgeSelect(ht, selectedSiteBadgeId);
        });
        ht.find(".usitebadge").off().click(function () {
            send("setSiteBadge", {
                id: u.id,
                badgeId: (ht.find(".user-site-badge").val() || "").trim()
            });
        });
    } else {
        ht.find(".sitebadgebox").hide();
    }
    if (power.setpower) {
        powers = powers.sort(function (a, b) {
            return b.rank - a.rank;
        });
        ht.find(".powerbox").show();
        $("#myadmin").show();
        var pb = ht.find(".userpower");
        pb.empty();
        pb.append("<option></option>");
        for (var i = 0; i < powers.length; i++) {
            var hh = $("<option></option>");
            if (powers[i].rank > power.rank) {
                hh = $("<option style='display:none'></option>");
            }
            hh.attr("value", powers[i].name);
            if (powers[i].name == u.power) {
                hh.css("color", "blue");
                hh.attr("selected", "true");
            }
            hh.text("[" + powers[i].rank + "] " + powers[i].name);
            pb.append(hh);
        }
        ht.find(".powerbox .userdays").val(0);
        ht.find(".upower").off().click(function () {
            var days = parseInt(ht.find(".userdays").val()) || 0;
            $.get("cp.nd?cmd=setpower&token=" + token + "&id=" + u.idreg.split("#")[1] + "&power=" + pb.val() + "&days=" + days, function (d) {
                var jq = JSON.parse(d);
                if (jq.err == true) {
                    alert(jq.msg);
                } else {
                    alert("تم ترقيه العضو");
                    send("setpoweron", {
                        id: u.id,
                        power: pb.val()
                    });
                }
            });
        });
    } else {
        ht.find(".powerbox").hide();
    }
    if (room != null) {
        if (room.ops != null) {
            if (room.ops.indexOf(getuser(myid).lid) != -1 || room.owner == getuser(myid).lid || power.roomowner) {
                rowner = true;
            }
        }
        rtxt = '<div class="fl btn btn-primary dots roomh border" style="padding:0px 5px;max-width:180px;" onclick="rjoin(\'' + room.id + '\')"><img style="max-width:24px;" src=\'' + room.pic + "'>" + room.topic + "</div>";
        ht.find(".u-room").html(rtxt);
        ht.find(".u-room").show();
    } else {
        ht.find(".u-room").hide();
    }
    renderProfileRoomSection(ht, id);
    ht.off("hidden.bs.modal.profileRoomWatch").on("hidden.bs.modal.profileRoomWatch", function () {
        ht.removeAttr("data-profile-user-id");
        ht.removeAttr("data-profile-user-lid");
    });
    if (rowner) {
        ht.find(".urkick,.umod").show();
    } else {
        ht.find(".urkick,.umod").hide();
    }
    if (ismuted(u)) {
        ht.find(".umute").hide();
        ht.find(".uunmute").show();
    } else {
        ht.find(".umute").show();
        ht.find(".uunmute").hide();
    }
    ht.find(".ureport").hide();
    if (power.setpower != true) {
        ht.find(".uthem").hide();
        ht.find(".ucover").hide();
        ht.find(".ubnr").hide();
    } else {
        ht.find(".ubnr").show();
        ht.find(".uthem").show();
        ht.find(".ucover").show();
    }
    if (power.history != true) {
        ht.find(".uh").hide();
    } else {
        ht.find(".uh").show();
    }
    if (power.kick < 1) {
        ht.find(".ukick").hide();
        ht.find(".udelpic").hide();
    } else {
        ht.find(".ukick").show();
        ht.find(".udelpic").show();
    }
    if (!power.ban) {
        ht.find(".uban").hide();
    } else {
        ht.find(".uban").show();
    }
    if (power.upgrades < 1) {
        ht.find(".ugift").hide();
        ht.find(".ugiftico").hide();
    } else {
        ht.find(".ugift").show();
        ht.find(".ugiftico").show();
    }
    if (!power.meiut) {
        ht.find(".meiut").hide();
    } else {
        ht.find(".meiut").show();
    }
    ht.find(".uh").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        ht.modal("hide");
        var div = $('<div style="height:100%;" class="u-div break light"></div>');
        popdiv(div, "كشف النكات");
        $.get("uh?token=" + token + "&u2=" + id, function (d) {
            if (typeof d == "object") {
                $.each(d, function (i, e) {
                    var dd = $("<div class='borderg'></div>");
                    dd.append($("<div></div>").text(e.username));
                    dd.append($("<div></div>").text(e.topic));
                    dd.append($("<div></div>").text(e.ip));
                    dd.append($("<div></div>").text(e.fp));
                    div.append(dd);
                });
            } else {
                div.text(d);
            }
        });
    });
    ht.find(".umute").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        muteit(u);
        ht.find(".umute").hide();
        ht.find(".uunmute").show();
    });
    ht.find(".uunmute").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        unmute(u);
        ht.find(".umute").show();
        ht.find(".uunmute").hide();
    });
    ht.find(".umod").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("op+", {
            lid: u.lid
        });
    });
    ht.find(".ffff").css("background-color", "").off().click(function () {
        var btn = $(this);
        if (btn.attr("data-like-pending") === "1") {
            return;
        }
        btn.attr("data-like-pending", "1").css("background-color", "indianred");
        applyOptimisticProfileLike(id);
        send("action", {
            cmd: "like",
            id: id
        });
        setTimeout(function () {
            btn.removeAttr("data-like-pending");
        }, 1200);
    })
    ht.find(".ulike").css("background-color", "").off().click(function () {
        var btn = $(this);
        if (btn.attr("data-like-pending") === "1") {
            return;
        }
        btn.attr("data-like-pending", "1").css("background-color", "indianred");
        applyOptimisticProfileLike(id);
        send("action", {
            cmd: "like",
            id: id
        });
        setTimeout(function () {
            btn.removeAttr("data-like-pending");
        }, 1200);
    }).text(abbreviateNumber(u.rep || 0) + "");
    ht.find(".pointtop").text((u.evaluation || 0) + " : النقاط | " + (u.rep || 0) + " : اللايكات | " + formatCoinNumber(u.coin || 0) + " : كوين");
    ht.find(".ureport").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "report",
            id: id
        });
    });
    ht.find(".ukick").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "kick",
            id: id
        });
        ht.modal("hide");
    });
    ht.find(".udelpic").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "delpic",
            id: id
        });
    });
    ht.find(".urkick").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "roomkick",
            id: id
        });
        ht.modal("hide");
    });
    ht.find(".meiut").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred").text(!u.meiut ? "الغاء الاسكات" : "اسكات");
        send("action", {
            cmd: "meiut",
            id: id
        });
        ht.modal("hide");
    });
    if (u.meiut) {
        $(".meiut").css("background-color", "indianred").text("الغاء الاسكات");
    } else {
        $(".meiut").css("background-color", "").text("اسكات");
    }
    ht.find(".uban").css("background-color", "").off().click(function () {
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "ban",
            id: id
        });
        ht.modal("hide");
    });
    ht.find(".unot").css("background-color", "").off().click(function () {
        var m = prompt("اكتب رسالتك", "");
        if (m == null || m == "") {
            return;
        }
        $(this).css("background-color", "indianred");
        send("action", {
            cmd: "not",
            id: id,
            msg: m
        });
    });
    ht.find(".ugift").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break fl" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(giftsGit, function (i, g) {
            if (!g || !g.file) return;
            var coin = Math.max(1, parseInt(g.coin, 10) || 1);
            dd.append(
                '<span style="display:inline-block;padding:2px;margin:3px;border:1px solid #ddd;border-radius:6px;">' +
                '<img style="padding:2px;margin:2px;max-width:80px;max-height:40px;" class="btn hand borderg corner" src="gifts_git/' + g.file + '" onclick="gift(\'' + id + '\',\'' + g.file + '\',\'' + coin + '\');$(\'.ugift\').popover(\'hide\');">' +
                '<small style="display:block;text-align:center;">' + coin + "</small></span>"
            );
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='gift(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله الهديه</button>');
        ht.find(".ugift").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "أرسل هديه !",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".ugiftico").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break fl" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(dro3, function (i, e) {
            if (!e) return;
            dd.append(
                "<img style='padding:5px;margin:4px;max-width:80px;max-height:40px;' class='btn hand borderg corner' src='dro3/" +
                e +
                "' onclick='giftIcon(\"" +
                id +
                "\",\"" +
                e +
                "\");$(\".ugiftico\").popover(\"hide\");'>"
            );
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban' onclick='giftIcon(\"" + id + "\",\"\");$(this).parent().pop(\"remove\")'>إزاله الهدية</button>");
        ht.find(".ugiftico").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "إهداء أيقونة",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".ubnr").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(sico, function (i, e) {
            dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='sico/" + e + "' onclick='ubnr(\"" + id + '","' + e + '");$(this).parent().pop("remove")\'>');
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='ubnr(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله البنر</button>');
        ht.find(".ubnr").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "البنر",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".uthem").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(them, function (i, e) {
            dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='them/" + e + "' onclick='uthem(\"" + id + '","' + e + '");$(this).parent().pop("remove")\'>');
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='uthem(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله الثيم</button>');
        ht.find(".uthem").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "الثيم",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.find(".ucover").popover("hide").css("background-color", "").off().click(function () {
        var dd = $('<div class="break" style="height:50%;min-width:340px;background-color:white;"></div>');
        $.each(cover, function (i, e) {
            dd.append("<img style='padding:5px;margin:4px;max-width:160px;max-height:40px;' class='btn hand borderg corner' src='cover/" + e + "' onclick='ucover(\"" + id + '","' + e + '");$(this).parent().pop("remove")\'>');
        });
        dd.append("<button style='padding:5px;margin:4px;' class='btn btn-primary hand borderg corner fa fa-ban'  onclick='ucover(\"" + id + '","");$(this).parent().pop("remove")\\\'>إزاله الاطار</button>');
        ht.find(".ucover").popover({
            placment: "bottom",
            content: dd[0].outerHTML + "",
            trigger: "focus",
            title: "الاطار",
            html: true
        }).popover("show");
        $(".popover-content").html(dd[0].outerHTML);
    });
    ht.modal({
        backdrop: "static"
    });
    var uico = "";
    var giftIco = getGiftIco(u);
    if (giftIco != "") {
        uico += '<img class="fl u-gico" alt="" src="' + giftIco + '" style="max-height:18px;margin-right:2px;">';
    }
    if (ico != "") {
        uico += '<img class="fl u-ico"  alt="" src="' + ico + '">';
    }
    ht.find(".modal-title").html("<img style='width:18px;height:18px;' src='" + u.pic + "'>" + uico + u.topic);
    ht.find(".upm").off().click(function () {
        ht.modal("hide");
        openw(id, true);
    });
    fixSize(1);
}
function popdiv(div, title) {
    if ($("#uh").length) {
        $("#uh").parent().parent().remove();
    }
    newpop(title, div);
}
function newpop(title, body) {
    var p = $($("#pop").html());
    p.find(".title").append(title);
    p.find(".pphide").addClass("phide");
    p.find(".body").append(body);
    $(".dad").append(p);
    p.show();
    return p;
}
function rusers(rid) {
    var targetRoomId = normalizeRoomId(rid);
    var r = getroom(targetRoomId);
    if (r == null) {
        return [];
    }
    return $.grep(users, function (e) {
        return normalizeRoomId(e.roomid) === targetRoomId;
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
function ChangePassword() {
    var ChangePass = prompt("الرجاء إدخال كلمة المرور الجديدة");
    if (ChangePass != null) {
        send("chpass", {
            pass: ChangePass
        });
    }
}
function normalizeMicLocksForForm(input) {
    var locks = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    if (input && typeof input === "object") {
        for (var i = 1; i <= 5; i++) {
            var key = String(i);
            locks[key] = input[key] ? 1 : 0;
        }
    }
    return locks;
}
function readMicLocksFromForm(ht) {
    var locks = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    ht.find(".miclock").each(function () {
        var slot = String($(this).attr("data-slot") || "");
        if (!slot) return;
        locks[slot] = $(this).val() === "1" ? 1 : 0;
    });
    return locks;
}
function applyMicLocksToForm(ht, locks) {
    var norm = normalizeMicLocksForForm(locks);
    ht.find(".miclock").each(function () {
        var slot = String($(this).attr("data-slot") || "");
        $(this).val(norm[slot] ? "1" : "0");
    });
}
function refreshMicLocksFormVisibility(ht) {
    var micCount = parseInt(ht.find(".micnumber").val(), 10);
    if (isNaN(micCount)) micCount = 0;
    if (micCount < 0) micCount = 0;
    if (micCount > 5) micCount = 5;
    var micEnabled = ht.find(".broadcast").prop("checked");
    ht.find(".miclock-row").each(function () {
        var row = $(this);
        var slot = parseInt(row.attr("data-slot"), 10);
        var visible = micEnabled && slot >= 1 && slot <= micCount;
        row.toggle(visible);
        if (!visible) {
            row.find(".miclock").val("0");
        }
    });
}
function parseRoomOwnerMetaForForm(value) {
    if (!value) {
        return null;
    }
    if (typeof value === "object") {
        return value;
    }
    if (typeof value === "string") {
        try {
            return JSON.parse(value);
        } catch (e) {
            return null;
        }
    }
    return null;
}
function getOwnerBadgeIdFromForm(ht) {
    return (ht.find(".rbadgeid").val() || "").trim();
}
function setOwnerBadgeIdToForm(ht, badgeId) {
    ht.find(".rbadgeid").val((badgeId || "").toString());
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
        if (typeof done === "function") done(list);
    }).fail(function () {
        roomBadgesCatalog = [];
        if (typeof done === "function") done([]);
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
        if (typeof done === "function") done(list);
    }).fail(function () {
        siteBadgesCatalog = [];
        if (typeof done === "function") done([]);
    });
}
function populateUserSiteBadgeSelect(ht, selectedBadgeId) {
    var select = ht.find(".user-site-badge");
    if (!select.length) {
        return;
    }
    var selected = (selectedBadgeId || "").toString().trim();
    select.html("");
    select.append($("<option></option>").val("").text("بدون شارة"));
    $.each(siteBadgesCatalog || [], function (i, badge) {
        var id = (badge && badge.id) ? String(badge.id).trim() : "";
        if (!id) {
            return;
        }
        var name = (badge && badge.name) ? String(badge.name).trim() : id;
        select.append($("<option></option>").val(id).text(name));
    });
    select.val(selected);
}
function populateRoomBadgeSelect(ht, selectedBadgeId) {
    var select = ht.find(".rbadgeid");
    if (!select.length) {
        return;
    }
    var selected = (selectedBadgeId || "").toString().trim();
    select.html("");
    select.append($("<option></option>").val("").text("بدون شارة"));
    $.each(roomBadgesCatalog || [], function (i, badge) {
        var id = (badge && badge.id) ? String(badge.id).trim() : "";
        if (!id) {
            return;
        }
        var name = (badge && badge.name) ? String(badge.name).trim() : id;
        select.append($("<option></option>").val(id).text(name));
    });
    select.val(selected);
}
function populateRoomOwnerSelect(ht, roomId, selectedValue) {
    var select = ht.find(".rowneruser");
    if (!select.length) {
        return;
    }
    var target = (selectedValue || "system").toString().trim();
    if (!target) {
        target = "system";
    }
    var targetKey = target.toLowerCase();
    select.html("");
    select.append($("<option></option>").val("system").text("system"));
    var added = { "system": true };
    function appendMember(member) {
        var idreg = ((member && member.idreg) ? String(member.idreg) : "").trim();
        if (!idreg) {
            return;
        }
        var key = "#" + idreg.replace(/^#/, "");
        if (added[key]) {
            return;
        }
        added[key] = true;
        var title = (member && member.topic) ? String(member.topic).trim() : "";
        var uname = ((member && member.username) ? String(member.username).trim() : "");
        if (!title) {
            title = uname || "Member";
        }
        var caption = uname ? (title + " (" + uname + ")") : (title + " (" + key + ")");
        select.append($("<option></option>").val(key).text(caption));
    }
    if (roomId) {
        var members = rusers(roomId) || [];
        $.each(members, function (i, member) {
            appendMember(member);
        });
    }
    if (typeof users !== "undefined" && $.isArray(users)) {
        $.each(users, function (i, member) {
            appendMember(member);
        });
    }
    if (!added[targetKey]) {
        var extraLabel = target;
        if (target !== "system") {
            extraLabel = "Selected (" + target + ")";
        }
        select.append($("<option></option>").val(target).text(extraLabel));
    }
    select.val(target);
}
function mkr() {
    picroom = "room.png";
    $("#ops").children().remove();
    var ht = $("#mkr");
    ht.find(".rsave").hide();
    ht.find(".rdelete").hide();
    ht.find(".modal-title").text("إنشاء غرفه جديدة");
    ht.modal({
        backdrop: "static"
    });
    ht.find(".rtopic").val("");
    ht.find(".rabout").val("");
    ht.find(".rpwd").val("");
    ht.find(".picroom").attr("src", "room.png");
    ht.find(".picroom").attr("onclick", "sendpicroom();");
    ht.find(".rwelcome").val("");
    ht.find(".rmax").val("");
    ht.find(".rlike").val("");
    ht.find(".micnumber").val("");
    populateRoomOwnerSelect(ht, null, "system");
    populateRoomBadgeSelect(ht, "");
    loadRoomBadgesCatalog(function () {
        populateRoomBadgeSelect(ht, "");
    });
    ht.find(".rdel").prop("checked", false).parent().show();
    ht.find(".broadcast").prop("checked", false).parent().show();
    applyMicLocksToForm(ht, null);
    ht.find(".micnumber, .broadcast").off(".miclocks").on("input.miclocks change.miclocks", function () {
        refreshMicLocksFormVisibility(ht);
    });
    refreshMicLocksFormVisibility(ht);
    ht.find(".rmake").show().off().click(function () {
        if (ht.find(".rtopic").val().trim().length <= 0) return alert("لا يمكن ترك اسم الغرفة فارغاً ");
        if (ht.find(".rabout").val().trim().length <= 0) return alert("لا يمكن ترك وصف الغرفة فارغاً ");
        if (ht.find(".rwelcome").val().trim().length <= 0) return alert("لا يمكن ترك  رسالة الترحيب فارغا");
        if (ht.find(".micnumber").val().trim().length <= 0) return alert("لايمكن ترك عدد المايكات فارغ");
        if (ht.find(".rmax").val().trim().length <= 0 || ht.find(".rmax").val() > 40 || ht.find(".rmax").val() < 2) return alert("يجب ان يكون عدداعظاء الروم لا يزيد عن 40 او اقل من 2");
        roomSavePending = true;
        roomSavePendingMode = "create";
        roomSavePendingRoomId = "";
        send("r+", {
            topic: ht.find(".rtopic").val(),
            about: ht.find(".rabout").val(),
            welcome: ht.find(".rwelcome").val(),
            pass: ht.find(".rpwd").val(),
            max: ht.find(".rmax").val(),
            like: ht.find(".rlike").val(),
            delete: ht.find(".rdel").prop("checked"),
            broadcast: ht.find(".broadcast").prop("checked"),
            mic: ht.find(".micnumber").val(),
            micLocks: readMicLocksFromForm(ht),
            ownerTargetUser: (ht.find(".rowneruser").val() || "system").trim(),
            ownerBadgeId: getOwnerBadgeIdFromForm(ht),
            pic: picroom,
            color: ht.find(".colorrooms").val(),
        });
        ht.modal("hide");
    });
}
function mkr2() {
    
    picroom = "room.png";
    $("#ops").children().remove();
    var ht = $("#mkr2");
    
    ht.find(".rsave").hide();
    ht.find(".rdelete").hide();
    ht.find(".modal-title").text("إنشاء غرفه جديدة");
    ht.modal({
        backdrop: "static"
    });
    ht.find(".bodys").children().remove();;
  var cc= ht.find(".bodys");
    $.get("stor10", function (d) {
        if (typeof d == "string") {
            d = JSON.parse(d);
        }
        var data = d;
      
           
        var utop = $("#utop").html();
    
      var sv;
      var x=0;
        $.each(data, function (i, e) {
            // console.log(e.sid+ ":"+sid1);
            // console.log(e.item+ ":"+item1);
            
            if (e.item==item1) {
           
                
                 sv=i;
                  x++;
               
                    var uh = $(utop);
                    uh.find(".ntop").text(x);
                    uh.find(".u-topic").text(e.topic);
                    var p=getuserbylid(e.sid);
                    uh.find(".u-pic").css("background-image", 'url("' + e.photo + '")');
                   
              
                    cc.append(uh);
               
                   
            };
            ht.find(".modal-title").text("   شاهدها    "+ x);
       
        });
    });
    
 
}
    


function removeimgroom() {
    picroom = "room.png";
    $(".picroom").attr("src", "room.png");
}
function redit(e) {

    $("#ops").children().remove();
    if (e == null) {
        e = myroom;
    }
    var r = getroom(e);
    if (r == null) {
        return;
    }
    var ht = $("#mkr");
    ht.find(".modal-title").text("إداره الغرفه");
    ht.find(".rsave").show().off().click(function () {
        if (ht.find(".rtopic").val().trim().length <= 0) return alert("لا يمكن ترك اسم الغرفة فارغاً ");
        if (ht.find(".rabout").val().trim().length <= 0) return alert("لا يمكن ترك وصف الغرفة فارغاً ");
        if (ht.find(".rwelcome").val().trim().length <= 0) return alert("لا يمكن ترك  رسالة الترحيب فارغا");
        if (ht.find(".rmax").val().trim().length <= 0 || ht.find(".rmax").val() > 40 || ht.find(".rmax").val() < 2) return alert("يجب ان يكون عدداعظاء الروم لا يزيد عن 40 او اقل من 2");
        roomSavePending = true;
        roomSavePendingMode = "edit";
        roomSavePendingRoomId = e;
        send("r^", {
            id: e,
            topic: ht.find(".rtopic").val(),
            about: ht.find(".rabout").val(),
            welcome: ht.find(".rwelcome").val(),
            broadcast: ht.find(".broadcast").prop("checked"),
            pass: ht.find(".rpwd").val(),
            max: ht.find(".rmax").val(),
            like: ht.find(".rlike").val(),
            mic: ht.find(".micnumber").val(),
            micLocks: readMicLocksFromForm(ht),
            ownerTargetUser: (ht.find(".rowneruser").val() || "").trim(),
            ownerBadgeId: getOwnerBadgeIdFromForm(ht),
            pic: picroom,
            color: ht.find(".colorrooms").val(),
        });
        ht.modal("hide");
    });

    ht.find(".rdelete").show().off().click(function () {
        send("r-", {
            id: e
        });
        ht.modal("hide");
    });
    ht.modal({
        backdrop: "static",
        title: "ffff"
    });
    ht.find(".rpwd").val("");
    ht.find(".rtopic").val(r.topic);
    ht.find(".rabout").val(r.about);
    ht.find(".rwelcome").val(r.welcome);
    ht.find(".broadcast").prop("checked", r.broadcast);
    ht.find(".rmax").val(r.max);
    ht.find(".rlike").val(r.rmli);
    var roomStageCount = (typeof r.stage_count !== "undefined") ? r.stage_count : r.mic;
    ht.find(".colorrooms").val(r.color).css("background-color", r.color),
        ht.find(".micnumber").val(roomStageCount),
        setTimeout(function () {
            ht.find(".picroom").attr("src", r.pic + "?1");
            picroom = r.pic;
        }, 50);
    var sourceLocks = null;
    if (r.micLocks && typeof r.micLocks === "object") {
        sourceLocks = r.micLocks;
    } else if (r.stage_state) {
        try {
            sourceLocks = (typeof r.stage_state === "string") ? JSON.parse(r.stage_state) : r.stage_state;
        } catch (err) {
            sourceLocks = null;
        }
    } else if (e == myroom && typeof roomLockedSlots !== "undefined") {
        sourceLocks = roomLockedSlots;
    }
    applyMicLocksToForm(ht, sourceLocks);
    ht.find(".micnumber, .broadcast").off(".miclocks").on("input.miclocks change.miclocks", function () {
        refreshMicLocksFormVisibility(ht);
    });
    refreshMicLocksFormVisibility(ht);
    var ownerMeta = parseRoomOwnerMetaForForm(r.room_owner_meta);
    var ownerFieldValue = "system";
    if (ownerMeta && ownerMeta.ownerId && ownerMeta.ownerId != "#1") {
        ownerFieldValue = ownerMeta.ownerId;
    } else if (r.owner && r.owner != "#1") {
        ownerFieldValue = String(r.owner).startsWith("#") ? r.owner : ("#" + r.owner);
    }
    populateRoomOwnerSelect(ht, e, ownerFieldValue);
    var selectedBadgeId = "";
    if (ownerMeta && ownerMeta.badge_id) {
        selectedBadgeId = String(ownerMeta.badge_id || "").trim();
    }
    populateRoomBadgeSelect(ht, selectedBadgeId);
    loadRoomBadgesCatalog(function () {
        populateRoomBadgeSelect(ht, selectedBadgeId);
    });
    ht.find(".picroom").attr("onclick", "sendpicroom('" + r.id + "');");
    ht.find(".rmake").hide();
    ht.find(".rdel").parent().hide();
    send("ops", {});
}
function updaterooms() {
    if (needUpdate == false) {
        return;
    }
    var u = getuser(myid);
    if (u == null) {
        return;
    }
    $(".brooms").text(rooms.length);
    $.each(rooms, function (i, e) {
        var ht = $(".r" + e.id);
        if (e.owner == (u.lid || "") || e.owner == (u.idreg || "")) {
            ht.css("background-color", "snow");
        }
        var count = parseInt(roomCountsCache[e.id], 10) || 0;
        ht.find(".uc").html(count + "/" + e.max).attr("v", count);
        ht.attr("v", count);
    });
    updateRoomHeader();
}
function updater(r) {
    var ht = $(".r" + r.id);
    ht.find(".u-pic").attr("src", r.pic + "?1");
    ht.find(".u-topic").text(r.topic).css("color", r.color);
    ht.find(".u-msg").text(r.about);

    if (r.broadcast) {
        if (ht.find(".istoa").length == 0) {
            ht.find(".uc").removeClass("fa-user");
            ht.find(".uc").addClass("fa-microphone");
            ht.find(".uc").removeClass("label-primary");
            ht.find(".uc").addClass("label-danger");
        }
    } else {
        $(".r" + r.id + ">span.istoa").remove();
        ht.find(".uc").removeClass("fa-microphone");
        ht.find(".uc").addClass("fa-user");
        ht.find(".uc").removeClass("");
        ht.find(".uc").addClass("label-primary");
        getMicBarRoot().html("");
        istalkromm = false;
        getMicBarRoot().css("padding", "0px");
        $("#d2").css("padding-top", "0px");
    }
    if (r.needpass) {
        ht.find(".u-topic").prepend('<img src="imgs/lock.png" style="margin:2px;margin-top:4px;" class="fl">');
    }
}
function addroom(r) {
    var ht = $(rhtml);
    ht.addClass("r" + r.id);
    ht.attr("onclick", "rjoin('" + r.id + "');");
    var count = parseInt(roomCountsCache[r.id], 10) || 0;
    ht.find(".uc").text(count + "/" + r.max).attr("v", count);
    ht.attr("v", count);
    $("#rooms").append(ht);
    updater(r);
}
function getuserbylid(id) {
    return $.grep(users, function (value) {
        return value.lid == id;
    })[0];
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
    return rcach[id];
}
function wclose(id) {
    $("#c" + id).remove();
    $(".w" + id).remove();
    msgs();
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
        console.log(err);
        return "ERR";
    }
}
function onvnot(vnot, id) {
    $(vnot).on("touchstart mousedown", function (e) {
        hl($(vnot), "danger");
        record(function (blob) {
            onrec(blob, id);
        }, $(vnot));
    });
    $(vnot).on("touchend mouseup", function (e) {
        hl($(vnot), "primary");
        recordStop();
    });
}
function openw(id, open) {
    var u = getuser(id);
    if (u == null) {
        return;
    }
    if ($("#c" + id).length == 0) {
        var uhh = $(uhtml);
        var ico = getico(u);
        var them = getico(u);
        if (ico != "") {
            uhh.find(".u-ico").attr("src", ico);
        }
        if (them != "") {
            uhh.find(".u-them").attr("src", them);
        }
        uhh.find(".u-msg").text("..");
        uhh.find(".uhash").text(u.idreg);
        uhh.find(".u-pic").css({
            "background-image": 'url("' + removegifpic(u.pic) + '")'
        });
        $("<div id='c" + id + "' onclick='' style='width:99%;padding: 2px;' class='cc noflow chroo   hand break'></div>").prependTo("#chats");
        $("#c" + id).append(uhh).append("<div onclick=\"wclose('" + id + '\\\')" style="    margin-top: -30px;margin-right: 2px;" class="label border mini label-danger fr fa fa-times">حذف</div>').find(".uzr").css("width", "100%").attr("onclick", "openw('" + id + "',true);").find(".u-msg").addClass("dots");
        var dod = $($("#cw").html());
        $(dod).addClass("w" + id);
        $(dod).find(".emo").addClass("emo" + id);
        $(dod).find(".giftpm").addClass("giftpm" + id);
        dod.find(".fa-user").click(function () {
            upro(id);
            $("#upro").css("z-index", "2002");
        });
        dod.find(".head .u-pic").css("background-image", 'url("' + removegifpic(u.pic) + '")');
        var uh = $(uhtml);
        if (ico != "") {
            uh.find(".u-ico").attr("src", ico);
        }
        if (them != "") {
            uh.find(".u-them").attr("src", them);
        }
        uh.find(".head .u-pic").css("width", "28px").css("height", "28px").css("margin-top", "-2px").parent().click(function () {
            upro(id);
        });
        uh.css("width", "70%").find(".u-msg").remove();
        $(dod).find(".uh").append(uh);
        $(dod).find(".d2").attr("id", "d2" + id);
        $(dod).find(".wc").click(function () {
            wclose(id);
        });
        $(dod).find(".fa-share-alt").click(function () {
            sendfile(id);
        });
        $(dod).find(".typ").hide();
        $(dod).find(".sndpm").click(function (e) {
            e.preventDefault();
            sendpm({
                data: {
                    uid: id
                }
            });
        });
        $(dod).find(".microphone").click(function () {
            StartRecorder(id);
        });
        $(dod).find(".stopmico").click(function () {
            StopRecorder();
        });
        $(dod).find(".call").click(function () {
            call(id);
        });
        $(dod).find(".call").remove();
        $(dod).find(".tbox").addClass("tbox" + id).keyup(function (e) {
            if (e.keyCode == 13) {
                e.preventDefault();
                sendpm({
                    data: {
                        uid: id
                    }
                });
            }
            if (updateTypingT) updateTyping(id);
        }).on("focus", function () {
            tbox = $(this).parent().parent().parent();
            tboxid = id;
            tboxl = -1;
        }).on("blur", function () { });
        var ubg = u.bg;
        if (ubg == "") {
            ubg = "#FAFAFA";
        }
        $(dod).find(".head").append(uhead());
        dod.find(".u-ico").attr("src", ico);
        $(".dad").append(dod);
        emopop(".emo" + id);
        pmgiftpop(".giftpm" + id, id);
        $(dod).find(".head .u-pic").css("background-image", "url('" + removegifpic(u.pic) + "')").css("width", "20px").css("height", "20px").parent().click(function () {
            upro(id);
            $("#upro").css("z-index", "2002");
        });
        $(dod).find(".head .u-topic").css("color", u.ucol).css("background-color", ubg).html(u.topic);
        $(dod).find(".head .phide").click(function () {
            $(dod).removeClass("active").hide();
        });
        $("#c" + id).find(".uzr").click(function () {
            $("#c" + id).removeClass("unread");
            msgs();
        });
        updateu(id);
    }
    if (open) {
        $(".phide").trigger("click");
        $(".w" + id).css("display", "").addClass("active").show();
        $(".pn2").hide();
        setTimeout(function () {
            fixSize(1);
            $(".w" + id).find(".d2").scrollTop($(".w" + id).find(".d2")[0].scrollHeight);
        }, 50);
        $("#dpnl").hide();
    } else {
        if ($(".w" + id).css("display") == "none") {
            $("#c" + id).addClass("unread");
        }
    }
    msgs();
}
function popover(el, data, pos) {
    var e = $(el);
    e.popover({
        placement: pos || "top",
        html: true,
        content: function () {
            return $(data)[0].outerHTML;
        },
        title: "",
    });
}
function msgs() {
    var co = $("#chats").find(".unread").length;
    if (co != 0) {
        $(".chats").find(".badge").text(co);
        hl($(".chats"), "warning");
    } else {
        $(".chats").find(".badge").text("");
        hl($(".chats"), "primary");
    }
}
var uhd = "*";
function uhead() {
    if (uhd == "*") {
        uhd = $("#uhead").html();
    }
    return uhd;
}
function loadpro() {
    if (!String.prototype.padStart) {
        String.prototype.padStart = function padStart(targetLength, padString) {
            targetLength = targetLength >> 0;
            padString = String(padString !== undefined ? padString : " ");
            if (this.length >= targetLength) {
                return String(this);
            } else {
                targetLength = targetLength - this.length;
                if (targetLength > padString.length) {
                    padString += padString.repeat(targetLength / padString.length);
                }
                return padString.slice(0, targetLength) + String(this);
            }
        };
    }
    jQuery.fn.sort = (function () {
        var sort = [].sort;
        return function (comparator, getSortable) {
            getSortable = getSortable || function () {
                return this;
            };
            var placements = this.map(function () {
                var sortElement = getSortable.call(this),
                    parentNode = sortElement.parentNode,
                    nextSibling = parentNode.insertBefore(document.createTextNode(""), sortElement.nextSibling);
                return function () {
                    if (parentNode === this) {
                        throw new Error("You can't sort elements if any one is a descendant of another.");
                    }
                    parentNode.insertBefore(this, nextSibling);
                    parentNode.removeChild(nextSibling);
                };
            });
            return sort.call(this, comparator).each(function (i) {
                placements[i].call(getSortable.call(this));
            });
        };
    })();
    if (!Array.prototype.findall) {
        Array.prototype.findall = function (fun) {
            "use strict";
            if (this === void 0 || this === null) {
                throw new TypeError();
            }
            var funn = fun;
            var t = Object(this);
            var len = t.length >>> 0;
            if (typeof fun !== "function") {
                funn = function (i, e) {
                    var k = Object.keys(fun);
                    var isok = 0;
                    k.forEach(function (ee, ii) {
                        if (funn[ee] == e[ee]) {
                            isok += 1;
                        }
                    });
                    return isok == k.length;
                };
            }
            var arr = [];
            var thisArg = arguments.length >= 2 ? arguments[1] : void 0;
            for (var i = 0; i < len; i++) {
                if (i in t) {
                    var val = t[i];
                    if (funn.call(thisArg, val, i, t)) {
                        arr.push(val);
                    }
                }
            }
            return arr;
        };
    }
    if (!Array.prototype.findone) {
        Array.prototype.findone = function (fun) {
            "use strict";
            if (this === void 0 || this === null) {
                throw new TypeError();
            }
            var funn = fun;
            var t = Object(this);
            var len = t.length >>> 0;
            if (typeof fun !== "function") {
                funn = function (i, e) {
                    var k = Object.keys(fun);
                    var isok = 0;
                    k.forEach(function (ee, ii) {
                        if (funn[ee] == e[ee]) {
                            isok += 1;
                        }
                    });
                    return isok == k.length;
                };
            }
            var thisArg = arguments.length >= 2 ? arguments[1] : void 0;
            for (var i = 0; i < len; i++) {
                if (i in t) {
                    var val = t[i];
                    if (funn.call(thisArg, val, i, t)) {
                        return val;
                    }
                }
            }
            return null;
        };
    }
    if (!Array.prototype.forEach) {
        Array.prototype.forEach = function (callback, thisArg) {
            var T, k;
            if (this == null) {
                throw new TypeError(" this is null or not defined");
            }
            var O = Object(this);
            var len = O.length >>> 0;
            if (typeof callback !== "function") {
                throw new TypeError(callback + " is not a function");
            }
            if (arguments.length > 1) {
                T = thisArg;
            }
            k = 0;
            while (k < len) {
                var kValue;
                if (k in O) {
                    kValue = O[k];
                    callback.call(T, kValue, k, O);
                }
                k++;
            }
        };
    }
    Array.prototype.remove = function () {
        var what, a = arguments,
            L = a.length,
            ax;
        while (L && this.length) {
            what = a[--L];
            while ((ax = this.indexOf(what)) !== -1) {
                this.splice(ax, 1);
            }
        }
        return this;
    };
}
(function ($) {
    $.fn.popTitle = function (html) {
        var popclose = this.parent().parent().find(".phide").detach();
        this.parent().parent().find(".pophead").html(html).prepend(popclose);
        return this;
    };
    $.fn.pop = function (options) {
        if (this.hasClass("pop")) {
            return this.find(".popbody").children(0).pop(options);
        }
        switch (options) {
            case "show":
                if (this.parent().hasClass("popbody") == false) {
                    this.pop();
                }
                $(".pop").css("z-index", 2000);
                this.parent().parent().css("z-index", 2001);
                this.parent().parent().css("display", "");
                fixSize();
                return this;
                break;
            case "hide":
                this.parent().parent().css("display", "none");
                return this;
                break;
            case "remove":
                this.parent().parent().remove();
                return this;
                break;
        }
        var settings = $.extend({
            width: "50%",
            height: "50%",
            top: "5px",
            left: "5px",
            title: "",
            close: "hide",
            bg: $(document.body).css("background-color")
        }, options);
        var popup = $('<div class="pop corner" style="border:1px solid lightgrey;display:none;max-width:95%;position:absolute;z-index:2000;top:' + settings.top + ";left:" + settings.left + '"></div>').css({
            "background-color": settings.bg,
            width: settings.width,
            height: settings.height,
        });
        var pophead = $('<div class="pophead dots corner bg-primary" style="padding:2px;width:100%!important;"></div>').first();
        var popbody = $('<div style="margin-top:-5px;" class="popbody"></div>');
        var oldpar = this.parent();
        popbody.append(this);
        pophead.html(settings.title);
        pophead.prepend("<span onclick=\"$(this).pop('" + settings.close + '\')" class="phide pull-right clickable border label label-danger"><i class="fa fa-times"></i></span>');
        popup.on("resize", function () {
            popbody.css("height", popup.height() - pophead.outerHeight(true) + "px");
        });
        popup.append(pophead);
        popup.append(popbody);
        if (oldpar.length == 0) {
            $("#content").append(popup);
        } else {
            oldpar.append(popup);
        }
        return this;
    };
})(jQuery);
function getCSSRule(ruleName, deleteFlag) {
    ruleName = ruleName.toLowerCase();
    if (document.styleSheets) {
        for (var i = 0; i < document.styleSheets.length; i++) {
            var styleSheet = document.styleSheets[i];
            var ii = 0;
            var cssRule = false;
            do {
                if (styleSheet.cssRules) {
                    cssRule = styleSheet.cssRules[ii];
                } else {
                    cssRule = styleSheet.rules[ii];
                }
                if (cssRule) {
                    if (cssRule.selectorText == ruleName) {
                        if (deleteFlag == "delete") {
                            if (styleSheet.cssRules) {
                                styleSheet.deleteRule(ii);
                            } else {
                                styleSheet.removeRule(ii);
                            }
                            return true;
                        } else {
                            return cssRule;
                        }
                    }
                }
                ii++;
            } while (cssRule);
        }
    }
    return false;
}
function killCSSRule(ruleName) {
    return getCSSRule(ruleName, "delete");
}
function addCSSRule(ruleName) {
    if (document.styleSheets) {
        if (!getCSSRule(ruleName)) {
            if (document.styleSheets[0].addRule) {
                document.styleSheets[0].addRule(ruleName, null, 0);
            } else {
                document.styleSheets[0].insertRule(ruleName + " { }", 0);
            }
        }
    }
    return getCSSRule(ruleName);
}
function sendpic() {
    var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
    e.trigger("click");
    var xx;
    $(e).on("change", function () {
        $(".spic").attr("src", "imgs/ajax-loader.gif");
        var formData = new FormData();
        formData.append("photo", $(e).prop("files")[0]);
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "pic?secid=u&fn=" + $(e).val().split(".").pop(),
            type: "POST",
            data: formData,
            datatype: "json",
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                $(".spic").attr("src", data);
                send("setpic", {
                    pic: data
                });
            },
            error: function (e) {
                $(".spic").attr("src", "");
                alert("فشل إرسال الصوره تأكد ان حجم الصوره مناسب");
            },
        });
    });
}
function sendpic2() {
    var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
    e.trigger("click");
    var xx;
    $(e).on("change", function () {
        $(".spic2").attr("src", "imgs/ajax-loader.gif");
        var formData = new FormData();
        formData.append("photo", $(e).prop("files")[0]);
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "pic2?secidd=uu&fnn=" + $(e).val().split(".").pop(),
            type: "POST",
            data: formData,
            datatype: "json",
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                $(".spic2").attr("src", data);
                send("setpic2", {
                    pic2: data
                });
            },
            error: function (e) {
                $(".spic2").attr("src", "");
                alert("فشل إرسال الصوره تأكد ان حجم الصوره مناسب");
            },
        });
    });
}
function sendpicroom(id) {
    var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
    e.trigger("click");
    var xx;
    $(e).on("change", function () {
        $(".picroom").attr("src", "imgs/ajax-loader.gif");
        var formData = new FormData();
        formData.append("photo", $(e).prop("files")[0]);
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "picroom?secid=u&fn=" + $(e).val().split(".").pop(),
            //      url: 'pic?secid=room&fo=pic',
            type: 'POST',
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                $(".picroom").attr("src", data);
                picroom = data;
            },
            error: function (e) {
                $(".spic").attr("src", "");
                alert("فشل إرسال الصوره تأكد ان حجم الصوره مناسب");
            },
        });
    });
}

function sendfile(id, onsend) {
    pickedfile = null;
    var e = $("<div></div>").first();
    if (onsend == "startrecorder") {
        e.append("<input type='file' accept='audio/*' capture style='display:none;'/>");
    } else {
        e.append("<input type='file'  accept='image/*, video/*, audio/*' style='display:none;'/>");
    }
    e.children("input").trigger("click");
    var xx;
    $(e).children("input").on("change", function () {
        var sp = $("<div class='mm msg fl' style='width:100%;'><a class='fn fl'></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>");
        $("#d2" + id).append(sp);
        var formData = new FormData();
        formData.append("photo", $(e).children("input").prop("files")[0]);
        $(sp).find(".cancl").click(function () {
            $(sp).remove();
            xx.abort();
        });
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                        $(sp.find(".fn")).text("%" + parseInt(percentComplete * 100) + " | " + $(e).children("input").val().split("\\").pop());
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "upload?secid=u&token=" + token + "&fn=" + $(e).children("input").val().split(".").pop(),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                pickedfile = data;
                if (onsend != null && onsend != "startrecorder") {
                    onsend(data);
                } else {
                    send("pm", {
                        msg: "",
                        link: data,
                        id: id
                    });
                }
                $(e).remove();
                $(sp).remove();
            },
            error: function () {
                $(sp).remove();
            },
        });
    });
}

function sendfile2(id, onsend) {
    pickedfile = null;
    var e = $("<div></div>").first();
    if (onsend == "startrecorder") {
        e.append("<input type='file' accept='audio/*' capture style='display:none;'/>");
    } else {
        e.append("<input type='file'  accept='image/*, video/*, audio/*' style='display:none;'/>");
    }
    e.children("input").trigger("click");
    var xx;
    $(e).children("input").on("change", function () {
        var sp = $("<div class='mm msg fl' style='width:100%;'><a class='fn fl'></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>");
        $("#d2" + id).append(sp);
        var formData = new FormData();
        formData.append("photo", $(e).children("input").prop("files")[0]);
        $(sp).find(".cancl").click(function () {
            $(sp).remove();
            xx.abort();
        });
        xx = $.ajax({
            xhr: function () {
                var xhr = new window.XMLHttpRequest();
                xhr.upload.addEventListener("progress", function (evt) {
                    if (evt.lengthComputable) {
                        var percentComplete = evt.loaded / evt.total;
                        $(sp.find(".fn")).text("%" + parseInt(percentComplete * 100) + " | " + $(e).children("input").val().split("\\").pop());
                    }
                }, false);
                return xhr;
            },
            timeout: 0,
            url: "upload?secid=u&token=" + token + "&fn=" + $(e).children("input").val().split(".").pop(),
            type: "POST",
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            success: function (data) {
                pickedfile = data;
                if (onsend != null && onsend != "startrecorder") {
                    onsend(data);
                } else {
                    send("sevf", {
                        msg: "",
                        link: data,
                        id: id
                    });
                }
                $(e).remove();
                $(sp).remove();
            },
            error: function () {
                $(sp).remove();
            },
        });
    });
}
function encode(e) {
    return encodeURIComponent(e).split("'").join("%27");
}
function decode(e) {
    return decodeURIComponent(e);
}
function isls() {
    return "undefined" != typeof Storage;
}
function setv(e, t) {
    isls() ? localStorage.setItem(e, t) : setCookie(e, t);
}
function getv(e) {
    if (isls()) {
        var t = localStorage.getItem(e);
        return ("null" == t || null == t) && (t = ""), t;
    }
    return getCookie(e);
}
function setCookie(e, t) {
    var o = new Date();
    o.setTime(o.getTime() + 28771200000);
    var n = "expires=" + o.toUTCString();
    document.cookie = e + "=" + encode(t) + "; " + n;
}
function getCookie(e) {
    for (var t, o = e + "=", n = document.cookie.split(";"), d = 0; d < n.length; d++) {
        for (t = n[d];
            " " == t.charAt(0);) t = t.substring(1);
        if (-1 != t.indexOf(o)) return decode(t.substring(o.length, t.length));
    }
    return "";
}
async function fg(e) {
    try {
        var t = ic.get(e.user, e.it);
        t || (t = await fr(e.user, e.it));
        var o = new RTCSessionDescription(e.sdp);
        await t.setRemoteDescription(o), await t.setLocalDescription(await t.createAnswer()), fm({
            it: e.it,
            target: e.user,
            type: "video-answer",
            sdp: t.localDescription
        });
    } catch (e) {
        fl(e);
    }
}
async function fh(e) {
    var t = ic.get(e.user, e.it);
    await t.setRemoteDescription(e.sdp).catch(fl);
}
async function fi(e) {
    var t = ic.get(e.user, e.it),
        o = new RTCIceCandidate(e.candidate);
    try {
        await t.addIceCandidate(o);
    } catch (e) {
        fl(e);
    }
}
function fk(e, t, o) {
    switch (e.name) {
        case "NotFoundError":
            fs("غير قادر على الانظام الى البث الصوتي بسبب ان هناك مشكله بالوصل الى الميكروفون الخاص بك");
            break;
        case "SecurityError":
        case "PermissionDeniedError":
            break;
        default:
            fs("خطأ في الى الميكروفون");
    }
    fj(o, t);
}
function fl(e) {
    console.log(`Error ${e.name}: ${e.message}`);
}
function fs(e) {
    ondata("not", {
        force: !0,
        msg: e,
        user: ""
    });
}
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
    }).catch(function () {});
}
window.__storsDeferredLoader = stors;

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
        script.src = "/js/app-send-pm.js?z1";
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
        script.src = "/js/app-send-wall.js?z1";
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
        script.src = "/js/app-send-room.js?z1";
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
        script.src = "/js/app-social.js?z1";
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
function ensureAppMicProvidersLoaded() {
    if (window.__appMicProvidersReady) {
        return Promise.resolve(true);
    }
    if (__appMicProvidersLoaderPromise) {
        return __appMicProvidersLoaderPromise;
    }
    __appMicProvidersLoaderPromise = new Promise(function (resolve, reject) {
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
        script.src = "/js/app-mic-providers.js?z1";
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
    return __appMicProvidersLoaderPromise;
}

function normalizeMicProviderName(value) {
    var raw = String(value || "").trim().toUpperCase();
    return raw === "JITSI" ? "JITSI" : "LIVEKIT";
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
