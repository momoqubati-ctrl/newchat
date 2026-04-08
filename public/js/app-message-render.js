(function () {
function getRoomMessageThemeMode() {
    var raw = String((window.ROOM_MESSAGE_THEME || "classic")).trim().toLowerCase();
    return raw === "bubble" ? "bubble" : "classic";
}

function shouldUseBubbleMessageTheme(wid, data) {
    if (getRoomMessageThemeMode() !== "bubble") {
        return false;
    }
    if (String(wid || "") !== "#d2") {
        return false;
    }
    if (!data || data.bid != null) {
        return false;
    }
    if (String(data.class || "").indexOf("hmsg") !== -1) {
        return false;
    }
    return true;
}

function resolveBubbleMessageTone(data, userObj) {
    var msgData = data || {};
    var topic = String(msgData.topic || "").trim();
    var pic = String(msgData.pic || "").trim().toLowerCase();
    var className = String(msgData.class || "").trim().toLowerCase();
    var userLoginType = String((userObj && userObj.islogin) || msgData.islogin || "").trim();

    if (userLoginType === "بوت" || topic.indexOf("بوت") !== -1) {
        return "bot";
    }
    if (className.indexOf("pmsgc") !== -1 && pic.indexOf("prv1.png") !== -1) {
        return "welcome";
    }
    if (className.indexOf("pmsgc") !== -1 && pic.indexOf("room.png") !== -1) {
        return "periodic";
    }
    if (className.indexOf("pmsgc") !== -1 || className.indexOf("ppmsgc") !== -1) {
        return "announcement";
    }
    return "member";
}

function applyBubbleMessageTheme(msg) {
    if (!msg || !msg.length) {
        return;
    }
    var msgPic = msg.find(".u-pic");
    var msgPicShell = msg.find(".u-avatar-verified-shell").first();
    var msgPicHost = msgPicShell.length ? msgPicShell : msgPic;
    var msgAgo = msg.find(".tago");
    var msgReply = msg.find(".u-rply");
    var msgMeta = msg.children(".uzr.fl").first();
    var msgBody = msg.find(".u-msg").first();
    var msgTopic = msg.find(".u-topic").first();
    var msgIcon = msg.find(".u-ico").first();
    var mainWrap = msg.children(".room-msg-theme-bubble-main").first();
    if (!mainWrap.length) {
        mainWrap = $("<div class='room-msg-theme-bubble-main'></div>");
        if (msgPicHost.length) {
            mainWrap.append(msgPicHost);
        }
        if (msgMeta.length) {
            mainWrap.append(msgMeta);
        }
        if (msgReply.length) {
            msgReply.after(mainWrap);
        } else {
            msg.append(mainWrap);
        }
    }
    msgMeta = mainWrap.children(".uzr.fl").first();
    var headRow = msgMeta.find("> div.fl").first();
    if (msgAgo.length && headRow.length && msgAgo.parent()[0] !== headRow[0]) {
        msgAgo.prependTo(headRow);
    }
    msgMeta.children("br").first().remove();
    msg.addClass("room-msg-theme-bubble");
    setImportantStyles(msg, {
        display: "block",
        width: "100%",
        "min-height": "0",
        "padding-top": "3px",
        "padding-bottom": "3px",
        "padding-right": "0",
        "padding-left": "0",
        "background-color": "transparent",
        border: "0",
        "box-shadow": "none"
    });
    setImportantStyles(mainWrap, {
        display: "flex",
        "align-items": "flex-start",
        gap: "8px",
        width: "100%",
        direction: "ltr"
    });
    setImportantStyles(msgPicHost, {
        float: "none",
        display: "block",
        width: "46px",
        height: "46px",
        "min-width": "46px",
        "max-width": "46px",
        margin: "0",
        flex: "0 0 46px",
        overflow: "visible"
    });
    setImportantStyles(msgPic, {
        float: "none",
        display: "block",
        width: "46px",
        height: "46px",
        "min-width": "46px",
        "max-width": "46px",
        margin: "0",
        flex: "0 0 46px",
        "border-radius": "50%",
        overflow: "hidden",
        "background-size": "cover",
        border: "3px solid #607D8B",
        "background-position": "center center"
    });
    setImportantStyles(msgMeta, {
        width: "auto",
        margin: "0",
        padding: "0",
        overflow: "visible"
    });
    setImportantStyles(headRow, {
        display: "flex",
        "align-items": "center",
        "justify-content": "flex-start",
        gap: "6px",
        width: "100%",
        float: "none",
        "flex-wrap": "wrap",
        margin: "0"
    });
    setImportantStyles(msgAgo, {
        float: "none",
        margin: "0 0 0 2px",
        padding: "0",
        color: "#8d95a5",
        "font-size": "11px",
        order: "-1"
    });
    setImportantStyles(msgIcon, {
        margin: "0 0 0 2px"
    });
    setImportantStyles(msgTopic, {
        display: "inline-flex",
        "align-items": "center",
        float: "none",
        padding: "0 2px",
        margin: "0",
        "max-width": "none",
        "white-space": "normal",
        overflow: "visible",
        "text-overflow": "clip"
    });
    setImportantStyles(msgBody, {
        display: "inline-block",
        float: "none",
        clear: "both",
        padding: "6px 12px",
        "min-width": "170px",
        "max-width": "min(100%, 300px)",
        color: "#ffffff",
        "margin-top": "3px",
        "font-weight": "700",
        "font-size": "16px",
        "text-align": "center",
        "border-radius": "18px",
        "margin-top": "0",
         "box-shadow": "inset -3px 0 0 #f04452, 0 12px 22px rgba(11,140,57,.18)"
       
    });
    var bodyRow = msgMeta.children(".room-msg-theme-bubble-body-row").first();
    if (!bodyRow.length) {
        bodyRow = $("<div class='room-msg-theme-bubble-body-row'></div>");
        msgBody.after(bodyRow);
        bodyRow.append(msgBody);
    }
    setImportantStyles(bodyRow, {
        display: "inline-flex",
        "align-items": "flex-end",
        gap: "4px",
        "margin-top": "3px",
        "max-width": "min(100%, 340px)"
    });
    var actionsWrap = msgMeta.children(".room-msg-inline-actions").first();
    if (!actionsWrap.length) {
        actionsWrap = $("<span class='room-msg-inline-actions'></span>");
        bodyRow.append(actionsWrap);
    } else if (actionsWrap.parent()[0] !== bodyRow[0]) {
        bodyRow.append(actionsWrap);
    }
    setImportantStyles(actionsWrap, {
        display: "inline-flex",
        "align-items": "flex-end",
        gap: "4px",
        margin: "0",
        padding: "0"
    });
    msg.children(".btn.minix.btn-primary.fa, .room-msg-inline-action").each(function () {
        var node = this;
        var type = node.classList.contains("fa-reply") ? "reply" : "delete";
        actionsWrap[0].appendChild(decorateBubbleMessageAction(node, type));
    });
    if (msgReply.length && $.trim(msgReply.text())) {
        setImportantStyles(msgReply, {
            display: "block",
            float: "none",
            width: "100%",
            margin: "0 0 4px 0",
            padding: "6px 12px",
            "background-color": "#f7fafc",
            "border-radius": "14px",
            border: "1px solid #e3e8ef"
        });
    }
}

function applyBubbleMessageTone(msg, tone) {
    if (!msg || !msg.length) {
        return;
    }
    var msgBody = msg.find(".u-msg").first();
    msg.removeClass("room-msg-tone-member room-msg-tone-welcome room-msg-tone-periodic room-msg-tone-bot room-msg-tone-announcement");
    msg.addClass("room-msg-tone-" + tone);
    if (tone === "welcome") {
        setImportantStyles(msgBody, {
            background: "linear-gradient(180deg,#0b8f6a,#067457)",
            color: "#ffffff",
            "box-shadow": "inset -3px 0 0 #ffd166, 0 12px 22px rgba(6,116,87,.18)"
        });
        return;
    }
    if (tone === "periodic") {
        setImportantStyles(msgBody, {
            background: "linear-gradient(180deg,#1f6feb,#1657b8)",
            color: "#ffffff",
            "box-shadow": "inset -3px 0 0 #8ec5ff, 0 12px 22px rgba(22,87,184,.18)"
        });
        return;
    }
    if (tone === "bot") {
        setImportantStyles(msgBody, {
            background: "linear-gradient(180deg,#7c3aed,#5b21b6)",
            color: "#ffffff",
            "box-shadow": "inset -3px 0 0 #34d399, 0 12px 22px rgba(91,33,182,.2)"
        });
        return;
    }
    if (tone === "announcement") {
        setImportantStyles(msgBody, {
            background: "linear-gradient(180deg,#f97316,#ea580c)",
            color: "#ffffff",
            "box-shadow": "inset -3px 0 0 #7c2d12, 0 12px 22px rgba(234,88,12,.2)"
        });
        return;
    }
    setImportantStyles(msgBody, {
        background: "linear-gradient(180deg,#0e9d42,#0b8c39)",
        color: "#ffffff",
        "box-shadow": "inset -3px 0 0 #f04452, 0 12px 22px rgba(11,140,57,.18)"
    });
}

var cachedMessageTemplateHtml = "";
var cachedMessageTemplateNode = null;
var cachedMessageContainers = {};
var ROOM_MESSAGE_USER_META_CACHE_LIMIT = 300;
var ROOM_MESSAGE_HTML_RENDER_CACHE_LIMIT = 500;
var DEFERRED_ROOM_MESSAGE_ENHANCEMENT_DELAY_MS = 120;
var ROOM_DEFERRED_MESSAGE_ENHANCEMENT_BATCH_SIZE = 4;
var roomMessageUserMetaCache = new Map();
var roomMessageHtmlRenderCache = new Map();
var cachedMessageActionTemplateNodes = {};
var deferredRoomMessageEnhancementQueue = [];
var deferredRoomMessageEnhancementScheduled = false;

function setCachedRoomMessageHtml(cacheKey, value) {
    if (!cacheKey) {
        return value;
    }
    if (roomMessageHtmlRenderCache.has(cacheKey)) {
        roomMessageHtmlRenderCache.delete(cacheKey);
    }
    roomMessageHtmlRenderCache.set(cacheKey, value);
    if (roomMessageHtmlRenderCache.size > ROOM_MESSAGE_HTML_RENDER_CACHE_LIMIT) {
        var oldestKey = roomMessageHtmlRenderCache.keys().next();
        if (!oldestKey.done) {
            roomMessageHtmlRenderCache.delete(oldestKey.value);
        }
    }
    return value;
}

function getCachedRoomMessageHtml(cacheKey) {
    if (!cacheKey || !roomMessageHtmlRenderCache.has(cacheKey)) {
        return null;
    }
    var cached = roomMessageHtmlRenderCache.get(cacheKey);
    roomMessageHtmlRenderCache.delete(cacheKey);
    roomMessageHtmlRenderCache.set(cacheKey, cached);
    return cached;
}

function getRoomMessageHtmlRenderCacheKey(wid, data) {
    var msgText = String(data && data.msg != null ? data.msg : "");
    if (!msgText || msgText.length > 600) {
        return "";
    }
    var emoVersion = (typeof buildEmoRenderCacheVersionToken === "function")
        ? String(buildEmoRenderCacheVersionToken() || "")
        : "";
    var winnerKey = "";
    if (data && data.brbWinner) {
        try {
            winnerKey = JSON.stringify(data.brbWinner);
        } catch (e) {
            winnerKey = String(data.brbWinner && data.brbWinner.name || "winner");
        }
    }
    return [
        String(wid || ""),
        emoVersion,
        String(data && data.bid != null ? data.bid : ""),
        winnerKey,
        msgText
    ].join("\u001f");
}

function createMessageTemplateInstance() {
    var templateHtml = String(umsg || "").trim();
    if (!templateHtml) {
        return $(umsg);
    }
    if (!cachedMessageTemplateNode || cachedMessageTemplateHtml !== templateHtml) {
        var wrapper = document.createElement("div");
        wrapper.innerHTML = templateHtml;
        cachedMessageTemplateNode = wrapper.firstElementChild ? wrapper.firstElementChild.cloneNode(true) : null;
        cachedMessageTemplateHtml = templateHtml;
    }
    if (!cachedMessageTemplateNode) {
        return $(umsg);
    }
    return $(cachedMessageTemplateNode.cloneNode(true));
}

function resolveMessageContainer(wid) {
    if (!wid) {
        return $();
    }
    if (wid.jquery) {
        return wid;
    }
    if (wid.nodeType === 1) {
        return $(wid);
    }
    var cacheKey = String(wid || "");
    var cached = cachedMessageContainers[cacheKey];
    if (cached && cached.length && document.documentElement.contains(cached[0])) {
        return cached;
    }
    var resolved = $(wid);
    if (resolved.length) {
        cachedMessageContainers[cacheKey] = resolved;
    }
    return resolved;
}

function getRoomMessageUserMetaCacheKey(user, data) {
    if (!user) {
        return "";
    }
    return [
        String(user.id || data && data.uid || ""),
        String(parseInt(user.meta_ts, 10) || 0),
        String(user.ico || ""),
        String(user.power || ""),
        String(user.ucol || ""),
        String(user.bg || "")
    ].join("|");
}

function setCachedRoomMessageUserMeta(cacheKey, value) {
    if (!cacheKey) {
        return value;
    }
    if (roomMessageUserMetaCache.has(cacheKey)) {
        roomMessageUserMetaCache.delete(cacheKey);
    }
    roomMessageUserMetaCache.set(cacheKey, value);
    if (roomMessageUserMetaCache.size > ROOM_MESSAGE_USER_META_CACHE_LIMIT) {
        var oldestKey = roomMessageUserMetaCache.keys().next();
        if (!oldestKey.done) {
            roomMessageUserMetaCache.delete(oldestKey.value);
        }
    }
    return value;
}

function getResolvedRoomMessageUserMeta(user, data) {
    if (!user) {
        return {
            ico: "",
            topicColor: data.ucol || "#000",
            topicBg: data.bg || ""
        };
    }
    var cacheKey = getRoomMessageUserMetaCacheKey(user, data);
    if (cacheKey && roomMessageUserMetaCache.has(cacheKey)) {
        var cached = roomMessageUserMetaCache.get(cacheKey);
        roomMessageUserMetaCache.delete(cacheKey);
        roomMessageUserMetaCache.set(cacheKey, cached);
        return cached;
    }
    return setCachedRoomMessageUserMeta(cacheKey, {
        ico: getico(user),
        topicColor: user.ucol || data.ucol || "",
        topicBg: user.bg || data.bg || ""
    });
}

function createCachedMessageActionNode(templateKey, templateHtml) {
    if (!cachedMessageActionTemplateNodes[templateKey]) {
        var wrapper = document.createElement("div");
        wrapper.innerHTML = templateHtml;
        cachedMessageActionTemplateNodes[templateKey] = wrapper.firstElementChild ? wrapper.firstElementChild.cloneNode(true) : null;
    }
    return cachedMessageActionTemplateNodes[templateKey]
        ? cachedMessageActionTemplateNodes[templateKey].cloneNode(true)
        : null;
}
function decorateBubbleMessageAction(actionNode, actionType) {
    if (!actionNode) {
        return null;
    }
    var type = String(actionType || "delete");
    var iconClass = type === "reply" ? "fa-reply" : "fa-times";
    var title = type === "reply" ? "رد على الرسالة" : "حذف الرسالة";
    actionNode.removeAttribute("style");
    actionNode.className = "room-msg-inline-action room-msg-inline-action-" + type + " fa " + iconClass;
    actionNode.setAttribute("title", title);
    actionNode.setAttribute("aria-label", title);
    actionNode.innerHTML = "";
    return actionNode;
}
function appendRoomMessageActionNode(ctx, actionNode, actionType) {
    if (!actionNode) {
        return;
    }
    var shouldUseBubbleActions = !!(ctx && ctx.useBubbleMessageTheme);
    if (shouldUseBubbleActions && ctx && ctx.msg) {
        applyBubbleMessageTheme(ctx.msg);
    }
    var actionsWrap = ctx && ctx.msgEl ? ctx.msgEl.querySelector(".room-msg-inline-actions") : null;
    if (actionsWrap && shouldUseBubbleActions) {
        actionsWrap.appendChild(decorateBubbleMessageAction(actionNode, actionType));
        return;
    }
    if (ctx.msgEl) {
        ctx.msgEl.appendChild(actionNode);
    } else if (ctx.msg) {
        ctx.msg.append(actionNode);
    }
}

function createMessageRenderContext(data) {
    var msg = createMessageTemplateInstance();
    var msgEl = msg[0] || null;
    return {
        msg: msg,
        msgEl: msgEl,
        msgPicEl: msgEl ? msgEl.querySelector(".u-pic") : null,
        msgAgoEl: msgEl ? msgEl.querySelector(".tago") : null,
        msgTopicEl: msgEl ? msgEl.querySelector(".u-topic") : null,
        msgReplyEl: msgEl ? msgEl.querySelector(".u-rply") : null,
        msgBodyEl: msgEl ? msgEl.querySelector(".u-msg") : null,
        msgIconEl: msgEl ? msgEl.querySelector(".u-ico") : null,
        msgUserRowEl: msgEl ? msgEl.querySelector(".uzr") : null,
        user: getuser(data.uid),
        myUser: null
    };
}

function buildRenderedMessageHtml(wid, data) {
    var cacheKey = getRoomMessageHtmlRenderCacheKey(wid, data);
    var cachedHtml = getCachedRoomMessageHtml(cacheKey);
    if (cachedHtml != null) {
        return cachedHtml;
    }
    var renderedMsg = emo(data.msg);
    var normalizedMsg = "";
    var yt = [];
    var allowInlineYoutubeSwap = wid != "#d2" && wid != ".d2bc" && typeof renderedMsg === "string" && renderedMsg.indexOf("uplink") === -1;
    if (allowInlineYoutubeSwap && renderedMsg.indexOf("youtu") !== -1) {
        normalizedMsg = renderedMsg.replace(/\n/g, "");
        yt = ytVidId(normalizedMsg);
    }
    if (yt.length > 1 && allowInlineYoutubeSwap) {
        renderedMsg = renderedMsg.replace(yt[1], "<button onclick='ytube(\"https://www.youtube.com/embed/" +
            yt[0] +
            "\",this);' style='font-size:40px!important;width:100%;max-width:200px;' class='btn fa fa-youtube'><img style='width:80px;' alt='[YouTube]' onerror='$(this).parent().remove();' src='https://img.youtube.com/vi/" +
            yt[0] +
            "/0.jpg' ></button>");
    }
    if (data.brbWinner) {
        renderedMsg = renderBrbWinnerMarkup(data.brbWinner, renderedMsg || "فائز بوت برب");
    }
    if (typeof renderedMsg === "string" && renderedMsg.indexOf("sendfile/") !== -1) {
        renderedMsg = renderedMsg.replace(/(^|[\s>])(https?:\/\/[^\s<>"']*sendfile\/[^\s<>"']+)(?=$|[\s<])/gi, function (match, prefix, url) {
            return prefix + '<a href="' + url + '" class="uplink">' + url + "</a>";
        });
    }
    if (typeof renderedMsg === "string" && renderedMsg.indexOf("uploads/") !== -1) {
        renderedMsg = renderedMsg.replace(/(^|[\s>])(https?:\/\/[^\s<>"']*uploads\/[^\s<>"']+)(?=$|[\s<])/gi, function (match, prefix, url) {
            return prefix + '<a href="' + url + '" class="uplink">' + url + "</a>";
        });
    }
    if (typeof renderedMsg === "string" && /(?:youtube\.com|youtu\.be)/i.test(renderedMsg)) {
        renderedMsg = renderedMsg.replace(/(^|[\s>])((?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?[^\s<>"']*v=|shorts\/|live\/|embed\/)|youtu\.be\/)[^\s<>"']+)(?=$|[\s<])/gi, function (match, prefix, url) {
            var safeUrl = /^https?:\/\//i.test(url) ? url : ("https://" + url.replace(/^\/+/, ""));
            return prefix + '<a href="' + safeUrl + '" class="uplink">' + safeUrl + "</a>";
        });
    }
    return setCachedRoomMessageHtml(cacheKey, renderedMsg);
}
function shouldDeferMessageEnhancements(wid, data, options) {
    if (!options || !options.deferEnhancements) {
        return false;
    }
    if (String(wid || "") !== "#d2") {
        return false;
    }
    if (!data || data.bid != null) {
        return false;
    }
    return true;
}
function buildInitialMessageHtml(wid, data, options) {
    if (shouldDeferMessageEnhancements(wid, data, options) && !data.brbWinner) {
        return String(data && data.msg != null ? data.msg : "");
    }
    return buildRenderedMessageHtml(wid, data);
}

function resolveMessageTimestamp(data) {
    var rawTs = data && data.t != null ? data.t : (data && data._sts != null ? data._sts : null);
    var parsedTs = parseInt(rawTs, 10);
    if (!parsedTs || !isFinite(parsedTs)) {
        return Date.now();
    }
    return parsedTs;
}

function applyBaseMessageContent(ctx, wid, data, options) {
    if (ctx.msgPicEl) {
        ctx.msgPicEl.style.backgroundImage = 'url("' + removegifpic(data.pic) + '")';
        ctx.msgPicEl.setAttribute("onclick", "upro('" + data.uid + "');");
    }
    if (ctx.msgAgoEl) {
        ctx.msgAgoEl.setAttribute("ago", String(resolveMessageTimestamp(data)));
    }
    if (ctx.msgTopicEl) {
        ctx.msgTopicEl.innerHTML = data.topic;
        ctx.msgTopicEl.style.color = data.ucol || "";
    }
    if (data.reply && ctx.msgReplyEl) {
        if (ctx.msgEl) {
            ctx.msgEl.style.background = "aliceblue";
        }
        ctx.msgReplyEl.style.display = "block";
        ctx.msgReplyEl.innerHTML = '<div class="grid-container" style="margin-left:0px;border-radius:0px;border-left:4px solid cornflowerblue">' +
            '<div class="item3" style="text-align:left">' +
            data.reply.topic +
            "</div>" +
            '<div class="item5" style="text-align:left">' +
            data.reply.msg +
            "</div>" +
            '<hr style="margin:0;"></div>';
    }
    data.msg = buildInitialMessageHtml(wid, data, options);
    if (ctx.msgBodyEl) {
        ctx.msgBodyEl.innerHTML = data.msg;
        if (!ctx.useBubbleMessageTheme) {
            ctx.msgBodyEl.style.color = data.mcol || "";
        }
    }
    if (data.class != null) {
        ctx.msg.addClass(data.class);
    }
    ctx.msg.addClass("mm");
}

function applyMessageUserIdentity(ctx, data) {
    if (ctx.user != null) {
        var userMeta = getResolvedRoomMessageUserMeta(ctx.user, data);
        if (userMeta.ico != "" && ctx.msgIconEl) {
            ctx.msgIconEl.setAttribute("src", userMeta.ico);
        }
        if (ctx.msgTopicEl) {
            ctx.msgTopicEl.style.color = userMeta.topicColor || "";
            ctx.msgTopicEl.style.backgroundColor = userMeta.topicBg || "";
        }
        return;
    }
    if (ctx.msgIconEl && ctx.msgIconEl.parentNode) {
        ctx.msgIconEl.parentNode.removeChild(ctx.msgIconEl);
        ctx.msgIconEl = null;
    }
    if (ctx.msgTopicEl) {
        ctx.msgTopicEl.style.color = data.ucol || "#000";
        ctx.msgTopicEl.style.backgroundColor = data.bg || "";
    }
}

function applyMessageDecorations(ctx, wid, data) {
    applySiteBadgeInline(ctx.msg, ctx.user);
    applyOwnerBadgeInline(ctx.msg, ctx.user);
    if (typeof applyVerifiedBadgeToAvatarWrap === "function") {
        applyVerifiedBadgeToAvatarWrap(ctx.msg, ctx.user || data, {
            pic: ctx.msgPicEl ? $(ctx.msgPicEl) : $(),
            size: 46,
            badgeSize: 16,
            badgeLeft: "31px",
            badgeTop: "31px",
            display: "block",
            float: "left",
            margin: "1px 0 0 1px"
        });
    }
    if (shouldUseBubbleMessageTheme(wid, data)) {
        applyBubbleMessageTheme(ctx.msg);
        applyBubbleMessageTone(ctx.msg, resolveBubbleMessageTone(data, ctx.user));
    }
}

function applyWallMessageFeatures(ctx, data) {
    if (ctx.msgUserRowEl) {
        ctx.msgUserRowEl.style.width = "78%";
    }
    if (ctx.msgEl) {
        ctx.msgEl.style.width = "100%";
    }
    ctx.msg.addClass("bid" + data.bid);
    var commentsPayload = parseArrayPayload(data.bcc);
    var likesPayload = parseArrayPayload(data.likes);
    ctx.myUser = ctx.myUser || getuser(myid);
    if (power.delbc || (ctx.myUser && data.lid == ctx.myUser.lid)) {
        ctx.msg.append('<a id="remove" onclick="send(\'delbc\',{bid:\'' + data.bid + '\'})" style="padding:1px;padding-left:3px;border:2px solid #b01813;background-color:#b01813 !important;border-radius:6px;margin:1px 0 0 1px;" class="btn minix btn-primary fa fa-times ' + (dbcb == false ? "fl" : "fr") + '">&nbsp;</a>');
    }
    var initialLikeCount = resolveWallHeartCount(data, likesPayload);
    ctx.msg.append("<a id='like' onclick=\"return wallLikeClick(this,'" + data.bid + "',2,event)\" style=\"min-width:26px;height:22px;padding:0 6px;border:1px solid rgba(255,255,255,.35);background:linear-gradient(135deg,#f8b4b4,#ee7f91);border-radius:999px;margin:1px 3px 0 1px;display:inline-flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:1;color:#fff;box-shadow:0 6px 14px rgba(238,127,145,.22), inset 0 1px 0 rgba(255,255,255,.28);font-weight:700;text-shadow:none;backdrop-filter:blur(6px);\" class=\"like2 btn minix btn-danger fa fa-heart fr\">" + (initialLikeCount > 0 ? initialLikeCount : "&nbsp;") + "</a>");
    ctx.msg.append('<a id="giftbc" tabindex="0" onclick="wallGiftPop(this,\'' + (data.lid || "") + '\',\'' + (data.uid || "") + '\',event);return false;" style="width:22px;height:22px;padding:0;border:1px solid rgba(255,255,255,.35);background:linear-gradient(135deg,#b9ebc7,#73bf93) !important;border-radius:999px;margin:1px 0 0 1px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;line-height:1;color:#fff;box-shadow:0 6px 14px rgba(115,191,147,.2), inset 0 1px 0 rgba(255,255,255,.28);text-shadow:none;backdrop-filter:blur(6px);" class="btn minix btn-primary fa fa-gift fr">&nbsp;</a>');
    if (cooment == true) {
        ctx.msg.append('<a id="cooment" onclick="$(this).parent().children(\'.sco\').toggle();return false;" style="min-width:26px;height:22px;padding:0 6px;border:1px solid rgba(255,255,255,.32);background:linear-gradient(135deg,#94a8bb,#6c8198) !important;border-radius:999px;margin:1px 0 0 1px;display:inline-flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:1;color:#fff;box-shadow:0 6px 14px rgba(108,129,152,.18), inset 0 1px 0 rgba(255,255,255,.24);font-weight:700;text-shadow:none;backdrop-filter:blur(6px);" class="wall-comment-toggle btn minix btn-primary fa fa-comment fr">' + (commentsPayload.length || 0) + '</a>');
        ctx.msg.append('<div class="sco wall-comment-box" style="display: none;width: 100%;"><input class="fl" style="margin-left:10px" placeholder="أكتب تعليقك هنا" type="text" ><button onclick="send(\'sco\',{bid:\'' + data.bid + '\',c:$(this).parent().children(\'input\').val()});$(this).parent().toggle()" style="margin-top:2px;margin-left:2px;" class="fa fa-send sndbc fl btn btn-primary">إرسال</button></div>');
        var commentsWrap = $('<div class="bccos" style="float: right;width: 100%;padding: 2px" ></div>');
        $.each(commentsPayload, function (i, e) {
            $('<div style="border: 1px solid;float: right;width: 100%;padding: 2px;margin-bottom: -1px;" class="fl"><div class="fl" style="width: 87%;text-align: right;" c><span class="fr" style="width: 100%;">' + e.topic + '</span><span class="fl" style="color: #7e7c7c;width: 100%">' + e.pccus + '</span></div><img class="fr" src="' + e.pic + '" style="width: 30px;"></div>').prependTo(commentsWrap);
        });
        ctx.msg.append(commentsWrap);
    }
}

function applyRoomMessageFeatures(ctx, data) {
    if (data.mi == null) {
        return;
    }
    var messageMeta = ensureRoomMessageMeta(data.mi);
    ctx.msg.addClass("mi" + data.mi);
    ctx.msg.attr("data-mi", String(data.mi));
    if (messageMeta && !messageMeta.likeIndex) {
        messageMeta.likeIndex = Object.create(null);
    }
    if (power.delmsg) {
        var deleteAction = createCachedMessageActionNode(
            "room-delete",
            '<div style="display:inline-flex;margin-top:10px;padding:4px;top:0px;right:-34px;" class="btn minix btn-primary fa fa-times fr">&nbsp;</div>'
        );
        if (deleteAction) {
            deleteAction.setAttribute("onclick", "send('delmsg',{mi:'" + data.mi + "',topic:$(this).closest('.mm').find('.u-topic').first().text()})");
            appendRoomMessageActionNode(ctx, deleteAction, "delete");
        }
    }
    if (!data.reply && isrepl) {
        var replyAction = createCachedMessageActionNode(
            "room-reply",
            '<div style="display:flex;margin-top:25px;margin-right:2px;padding:4px;" class="btn minix btn-primary fa fa-reply fr">&nbsp;</div>'
        );
        if (replyAction) {
            replyAction.setAttribute("onclick", "replaymsg({id:'" + data.mi + "',msg:$(this).closest('.mm').find('.u-msg').first().text(),topic:$(this).closest('.mm').find('.u-topic').first().text()})");
            appendRoomMessageActionNode(ctx, replyAction, "reply");
        }
    }
}
function applyDeferredMessageEnhancements(ctx, wid, data, options) {
    if (!shouldDeferMessageEnhancements(wid, data, options)) {
        return;
    }
    if (!ctx.msgEl || !document.documentElement.contains(ctx.msgEl)) {
        return;
    }
    data.msg = buildRenderedMessageHtml(wid, data);
    if (ctx.msgBodyEl) {
        ctx.msgBodyEl.innerHTML = data.msg;
        ctx.msgBodyEl.style.color = data.mcol || "";
    }
    applyMessageDecorations(ctx, wid, data);
    if (shouldEnhanceInlineMediaMessage(data)) {
        enhanceMessageMediaLinks(ctx.msg);
    }
    ctx.msg.removeAttr("data-room-enhance-pending");
}
function flushDeferredMessageEnhancements(deadline) {
    deferredRoomMessageEnhancementScheduled = false;
    var processed = 0;
    while (deferredRoomMessageEnhancementQueue.length) {
        var hasBudget = true;
        if (deadline && typeof deadline.timeRemaining === "function" && !deadline.didTimeout) {
            hasBudget = deadline.timeRemaining() > 3 || processed === 0;
        }
        if (!hasBudget) {
            break;
        }
        var entry = deferredRoomMessageEnhancementQueue.shift();
        if (!entry || !entry.ctx || !entry.ctx.msgEl) {
            continue;
        }
        if (entry.ctx.msgEl.__roomEnhancementQueued) {
            entry.ctx.msgEl.__roomEnhancementQueued = false;
        }
        applyDeferredMessageEnhancements(entry.ctx, entry.wid, entry.data, entry.options);
        processed += 1;
        if (processed >= ROOM_DEFERRED_MESSAGE_ENHANCEMENT_BATCH_SIZE) {
            break;
        }
    }
    if (deferredRoomMessageEnhancementQueue.length) {
        scheduleDeferredMessageEnhancementsFlush();
    }
}
function scheduleDeferredMessageEnhancementsFlush() {
    if (deferredRoomMessageEnhancementScheduled) {
        return;
    }
    deferredRoomMessageEnhancementScheduled = true;
    if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(flushDeferredMessageEnhancements, {
            timeout: DEFERRED_ROOM_MESSAGE_ENHANCEMENT_DELAY_MS
        });
        return;
    }
    var scheduleFn = window.requestAnimationFrame || function (cb) {
        return cb();
    };
    setTimeout(function () {
        scheduleFn(function () {
            flushDeferredMessageEnhancements(null);
        });
    }, DEFERRED_ROOM_MESSAGE_ENHANCEMENT_DELAY_MS);
}
function scheduleDeferredMessageEnhancements(ctx, wid, data, options) {
    if (!shouldDeferMessageEnhancements(wid, data, options) || !ctx || !ctx.msgEl) {
        return;
    }
    if (ctx.msgEl.__roomEnhancementQueued) {
        return;
    }
    ctx.msgEl.__roomEnhancementQueued = true;
    ctx.msg.attr("data-room-enhance-pending", "1");
    deferredRoomMessageEnhancementQueue.push({
        ctx: ctx,
        wid: wid,
        data: data,
        options: options ? Object.assign({}, options) : {}
    });
    scheduleDeferredMessageEnhancementsFlush();
}

function appendMessageToContainer(ctx, wid, data, options) {
    var isBroadcast = wid == ".d2bc";
    var container = resolveMessageContainer(wid);
    var preCapturedScrollState = null;
    if (isBroadcast && typeof captureWallFeedScrollState === "function") {
        preCapturedScrollState = captureWallFeedScrollState(container);
    } else if (!isBroadcast && typeof captureRoomFeedScrollState === "function") {
        preCapturedScrollState = captureRoomFeedScrollState(container, options);
    }
    if (!shouldDeferMessageEnhancements(wid, data, options) && shouldEnhanceInlineMediaMessage(data)) {
        enhanceMessageMediaLinks(ctx.msg);
    }
    if (isBroadcast) {
        ctx.msg.prependTo(container);
    } else {
        ctx.msg.appendTo(container);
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
    trimMessageList(container, isBroadcast);
    if (!options.skipViewportUpdate) {
        keepMessageViewportStable(container, ctx.msg, isBroadcast, Object.assign({}, options, {
            preCapturedScrollState: preCapturedScrollState
        }));
    }
    return ctx.msg;
}

function shouldEnhanceInlineMediaMessage(data) {
    var raw = String(data && data.msg || "");
    if (!raw) {
        return false;
    }
    if (raw.indexOf("uplink") !== -1) {
        return true;
    }
    return /https?:\/\/[^\s"'<>]*sendfile\/[^\s"'<>]+/i.test(raw);
}

function AddMsg(wid, data, options) {
    options = options || {};

    if (wid == "stor") {


        return
    }
    var context = createMessageRenderContext(data);
    context.useBubbleMessageTheme = shouldUseBubbleMessageTheme(wid, data);
    var shouldDeferEnhancementsNow = shouldDeferMessageEnhancements(wid, data, options);
    applyBaseMessageContent(context, wid, data, options);
    applyMessageUserIdentity(context, data);
    if (!shouldDeferEnhancementsNow || context.useBubbleMessageTheme) {
        applyMessageDecorations(context, wid, data);
    }
    if (data.bid != null) {
        applyWallMessageFeatures(context, data);
    } else {
        applyRoomMessageFeatures(context, data);
    }
    var renderedMessage = appendMessageToContainer(context, wid, data, options);
    scheduleDeferredMessageEnhancements(context, wid, data, options);
    return renderedMessage;
}
var isclose = false;
window.__appRealAddMsg = AddMsg;
window.__appMessageRenderReady = true;
})();
