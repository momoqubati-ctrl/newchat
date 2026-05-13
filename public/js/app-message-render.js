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
            "max-width": "100%",
            "box-sizing": "border-box",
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
            "min-width": "0",
            "max-width": "calc(100% - 54px)",
            flex: "1 1 auto",
            margin: "0",
            padding: "0",
            overflow: "visible",
            "box-sizing": "border-box"
        });
        setImportantStyles(headRow, {
            display: "flex",
            "align-items": "center",
            "justify-content": "flex-start",
            gap: "6px",
            width: "100%",
            "max-width": "100%",
            "min-width": "0",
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
            display: "inline-flex",
            width: "18px",
            height: "18px",
            "min-width": "18px",
            "max-width": "18px",
            "min-height": "18px",
            "max-height": "18px",
            flex: "0 0 18px",
            "object-fit": "contain",
            margin: "0 0 0 2px",
            "vertical-align": "middle"
        });
        setImportantStyles(msgTopic, {
            display: "inline-flex",
            "align-items": "center",
            float: "none",
            padding: "0 2px",
            margin: "0",
            "max-width": "100%",
            "min-width": "0",
            "white-space": "normal",
            overflow: "visible",
            "text-overflow": "clip",
            "overflow-wrap": "anywhere",
            "word-break": "break-word"
        });
        setImportantStyles(msgBody, {
            display: "inline-block",
            float: "none",
            clear: "both",
            "box-sizing": "border-box",
            padding: "6px 12px",
            "min-width": "120px",
            "max-width": "min(calc(100vw - 156px), 300px)",
            "min-height": "32px",
            "line-height": "1.45",
            color: "#ffffff",
            "margin-top": "3px",
            "font-weight": "700",
            "font-size": "14px",
            "text-align": "center",
            "border-radius": "18px",
            "margin-top": "0",
            "overflow-wrap": "anywhere",
            "word-break": "break-word",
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
            "align-items": "center",
            gap: "6px",
            "margin-top": "3px",
            "max-width": "min(calc(100vw - 72px), 386px)",
            width: "fit-content",
            "min-width": "0",
            "box-sizing": "border-box",
            "flex-wrap": "nowrap"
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
            "align-items": "center",
            "justify-content": "center",
            gap: "5px",
            margin: "0",
            padding: "0",
            "flex-direction": "row",
            "flex-wrap": "nowrap",
            "flex": "0 0 auto",
            "min-width": "49px"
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
            ctx.msgEl.classList.add("room-message-has-actions");
            var roomActionsWrap = ctx.msgEl.querySelector(".room-message-actions-row");
            if (!roomActionsWrap) {
                roomActionsWrap = document.createElement("div");
                roomActionsWrap.className = "room-message-actions-row";
                ctx.msgEl.appendChild(roomActionsWrap);
            }
            actionNode.removeAttribute("style");
            actionNode.classList.add("room-message-action-button");
            actionNode.classList.add("room-message-action-" + String(actionType || "delete"));
            roomActionsWrap.appendChild(actionNode);
        } else if (ctx.msg) {
            ctx.msg.append(actionNode);
        }
    }
    function appendPendingRoomActionPlaceholders(ctx, data) {
        if (!ctx || !ctx.msgEl || !ctx.useBubbleMessageTheme) {
            return;
        }
        applyBubbleMessageTheme(ctx.msg);
        var actionsWrap = ctx.msgEl.querySelector(".room-msg-inline-actions");
        if (!actionsWrap) {
            return;
        }
        function appendPlaceholder(className, markerClass, iconClass) {
            if (ctx.msgEl.querySelector("." + markerClass)) {
                return;
            }
            var placeholder = document.createElement("span");
            placeholder.className = "room-msg-inline-action " + className + " fa " + iconClass;
            placeholder.setAttribute("title", "بانتظار تأكيد الإرسال");
            placeholder.setAttribute("aria-label", "بانتظار تأكيد الإرسال");
            placeholder.style.opacity = ".38";
            placeholder.style.pointerEvents = "none";
            actionsWrap.appendChild(placeholder);
        }
        if (power.delmsg) {
            appendPlaceholder("room-msg-inline-action-delete room-local-delete-placeholder", "room-local-delete-placeholder", "fa-times");
        }
        if (!data || !data.reply) {
            appendPlaceholder("room-msg-inline-action-reply room-local-reply-placeholder", "room-local-reply-placeholder", "fa-reply");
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
        if (
            shouldUseBubbleMessageTheme(wid, data) &&
            typeof renderedMsg === "string" &&
            renderedMsg.indexOf("uplink") === -1 &&
            renderedMsg.indexOf("sendfile/") === -1 &&
            renderedMsg.indexOf("uploads/") === -1
        ) {
            renderedMsg = renderedMsg
                .replace(/<br\s*\/?>/gi, " ")
                .replace(/[\r\n]+/g, " ")
                .replace(/\s{2,}/g, " ")
                .trim();
        }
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
        renderedMsg = renderRoomMentionBubbles(renderedMsg);
        return setCachedRoomMessageHtml(cacheKey, renderedMsg);
    }
    function shouldDeferMessageEnhancements(wid, data, options) {
        if (options && options.atomicRoomRender) {
            return false;
        }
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

    function renderMessageTimestampLabel(timestampValue) {
        if (typeof agoo === "function") {
            return agoo(timestampValue);
        }
        return "";
    }

    function escapeMessageReplyHtml(value) {
        if (typeof escapeHtml === "function") {
            return escapeHtml(String(value == null ? "" : value));
        }
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function normalizeMentionDisplayName(value) {
        var name = String(value == null ? "" : value).trim();
        if (typeof gettext === "function") {
            name = gettext($("<div>" + name + "</div>")).trim();
        }
        return name.replace(/\s+/g, " ").slice(0, 80);
    }

    function escapeMentionRegex(value) {
        return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function getMentionableRoomNames() {
        var names = [];
        var seen = Object.create(null);
        function addName(value) {
            var name = normalizeMentionDisplayName(value);
            if (!name || seen[name]) {
                return;
            }
            seen[name] = true;
            names.push(name);
        }
        if (typeof users !== "undefined" && Array.isArray(users)) {
            users.forEach(function (user) {
                addName(user && user.topic);
            });
        }
        $(".u-topic").each(function () {
            addName($(this).text());
        });
        names.sort(function (a, b) {
            return b.length - a.length;
        });
        return names;
    }

    function buildMentionBubbleHtml(name) {
        return '<span class="room-mention-bubble" data-mention-name="' + escapeMessageReplyHtml(name) + '">@' + escapeMessageReplyHtml(name) + '</span>';
    }

    function renderMentionsInTextSegment(segment) {
        var output = String(segment || "");
        var names = getMentionableRoomNames();
        names.forEach(function (name) {
            var escapedName = escapeMentionRegex(name);
            var pattern = new RegExp("(^|[\\s\\u200f\\u200e])@" + escapedName + "(?=$|[\\s\\u061b\\u060c\\.,!؟?])", "g");
            output = output.replace(pattern, function (match, prefix) {
                return prefix + buildMentionBubbleHtml(name);
            });
        });
        output = output.replace(/(^|[\s\u200f\u200e])@([^\s<@]{2,40})(?=$|[\s\u061b\u060c\.,!؟?])/g, function (match, prefix, rawName) {
            if (match.indexOf('class="room-mention-bubble"') !== -1) {
                return match;
            }
            var name = normalizeMentionDisplayName(rawName);
            return name ? prefix + buildMentionBubbleHtml(name) : match;
        });
        return output;
    }

    function renderRoomMentionBubbles(html) {
        if (typeof html !== "string" || html.indexOf("@") === -1) {
            return html;
        }
        return html.split(/(<[^>]+>)/g).map(function (part) {
            if (!part || part.charAt(0) === "<") {
                return part;
            }
            return renderMentionsInTextSegment(part);
        }).join("");
    }

    function normalizeMessageReplyPayload(reply) {
        var source = reply && typeof reply === "object" ? reply : {};
        var topic = String(source.topic || "").trim();
        var msg = String(source.msg || "").trim();
        if (typeof gettext === "function") {
            topic = gettext($("<div>" + topic + "</div>")).trim();
            msg = gettext($("<div>" + msg + "</div>")).trim();
        }
        return {
            id: String(source.id || ""),
            topic: (topic || "رسالة").slice(0, 80),
            msg: msg.replace(/\s+/g, " ").slice(0, 180)
        };
    }

    function buildMessageReplyPreviewHtml(reply) {
        var replyData = normalizeMessageReplyPayload(reply);
        if (!replyData.msg) {
            return "";
        }
        return '<div class="room-message-reply-preview">' +
            '<div class="room-message-reply-preview__title"><i class="fa fa-reply"></i><span>رد على ' + escapeMessageReplyHtml(replyData.topic) + '</span></div>' +
            '<div class="room-message-reply-preview__text">' + escapeMessageReplyHtml(replyData.msg) + '</div>' +
            '</div>';
    }

    function applyBaseMessageContent(ctx, wid, data, options) {
        if (ctx.msgPicEl) {
            ctx.msgPicEl.style.backgroundImage = 'url("' + removegifpic(data.pic) + '")';
            ctx.msgPicEl.setAttribute("onclick", "upro('" + data.uid + "');");
        }
        if (ctx.msgAgoEl) {
            var messageTimestamp = resolveMessageTimestamp(data);
            ctx.msgAgoEl.setAttribute("ago", String(messageTimestamp));
            ctx.msgAgoEl.innerHTML = renderMessageTimestampLabel(messageTimestamp);
            ctx.msgAgoEl.style.display = "inline-block";
            ctx.msgAgoEl.style.visibility = "visible";
            ctx.msgAgoEl.style.minWidth = "18px";
            ctx.msgAgoEl.style.marginLeft = "0px";
        }
        if (ctx.msgTopicEl) {
            ctx.msgTopicEl.innerHTML = data.topic;
            ctx.msgTopicEl.style.color = data.ucol || "";
            ctx.msgTopicEl.setAttribute("data-mention-topic", normalizeMentionDisplayName(data.topic));
            ctx.msgTopicEl.setAttribute("title", "إضافة منشن");
            }
        if (data.reply && ctx.msgReplyEl) {
            var replyPreviewHtml = buildMessageReplyPreviewHtml(data.reply);
            if (!replyPreviewHtml) {
                data.reply = null;
            }
        }
        if (data.reply && ctx.msgReplyEl) {
            if (ctx.msgEl) {
                ctx.msgEl.style.background = "aliceblue";
            }
            ctx.msgReplyEl.style.display = "block";
            ctx.msgReplyEl.innerHTML = replyPreviewHtml;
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
                ctx.msgIconEl.setAttribute("width", "18");
                ctx.msgIconEl.setAttribute("height", "18");
                ctx.msgIconEl.setAttribute("decoding", "async");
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

    function resolveWallViewCount(data) {
        var keys = ["views", "view", "seen", "watch", "watchs", "view_count"];
        for (var i = 0; i < keys.length; i++) {
            if (data && typeof data[keys[i]] !== "undefined" && data[keys[i]] !== null && data[keys[i]] !== "") {
                return Math.max(0, parseInt(data[keys[i]], 10) || 0);
            }
        }
        return null;
    }

    function buildWallActionButton(config) {
        var id = config.id ? ' id="' + config.id + '"' : "";
        var title = config.title ? ' title="' + config.title + '"' : "";
        var tabindex = typeof config.tabindex !== "undefined" ? ' tabindex="' + config.tabindex + '"' : "";
        var onclick = config.onclick ? ' onclick="' + config.onclick + '"' : "";
        var count = typeof config.count === "number" ? config.count : null;
        var countMarkup = count !== null ? '<span class="wall-post-action__count">' + (count > 0 ? count : "&nbsp;") + "</span>" : "";
        return '<a' + id + title + tabindex + onclick + ' class="' + config.className + '">' +
            '<i class="fa ' + config.icon + ' wall-post-action__icon" aria-hidden="true"></i>' +
            '<span class="wall-post-action__label">' + config.label + "</span>" +
            countMarkup +
            "</a>";
    }

    function buildWallPostOptionsMenu(bid, canDelete) {
        var items = "";
        if (canDelete) {
            items += '<a href="#" class="wall-post-options-menu__item wall-post-options-menu__item--danger" onclick="return wallPostDeleteAction(\'' + bid + '\')"><i class="fa fa-trash"></i><span>حذف المنشور</span></a>';
        }
        items += '<a href="#" class="wall-post-options-menu__item" onclick="return wallPostReportAction(\'' + bid + '\')"><i class="fa fa-flag-o"></i><span>إبلاغ</span></a>';
        return '' +
            '<div class="wall-post-header-actions">' +
            '<a id="remove" href="#" title="خيارات المنشور" onclick="return toggleWallPostMenu(this,event)" aria-expanded="false" class="wall-post-option-btn btn minix">' +
            '<i class="fa fa-ellipsis-h wall-post-action__icon" aria-hidden="true"></i>' +
            '</a>' +
            '<div class="wall-post-options-menu" style="display:none;">' + items + '</div>' +
            '</div>';
    }

    function buildWallCommentBoxMarkup(bid) {
        return '<div class="sco wall-comment-box" style="display:none;">' +
            '<div class="wall-comment-composer">' +
            '<button type="button" class="wall-comment-emoji-btn" onclick="return false" title="إيموجي"><i class="fa fa-smile-o"></i></button>' +
            '<input class="wall-comment-input" placeholder="اكتب تعليقاً..." type="text" dir="rtl">' +
            '<button onclick="send(\'sco\',{bid:\'' + bid + '\',c:$(this).closest(\'.wall-comment-composer\').find(\'.wall-comment-input\').val()});$(this).closest(\'.wall-comment-box\').stop(true,true).slideUp(180)" class="sndbc wall-comment-send btn btn-primary" title="إرسال">' +
            '<i class="fa fa-paper-plane"></i>' +
            "</button>" +
            "</div>" +
            "</div>";
    }

    function createWallCommentNode(commentData) {
        var comment = commentData || {};
        var commentPic = removegifpic(String(comment.pic || ""));
        var commentAuthor = String(comment.pccus || comment.user || "عضو");
        var commentText = String(comment.topic || comment.msg || "");
        return $(
            '<div class="wall-comment-item">' +
            '<img class="wall-comment-avatar" src="' + commentPic + '" alt="">' +
            '<div class="wall-comment-bubble">' +
            '<div class="wall-comment-author">' + commentAuthor + "</div>" +
            '<div class="wall-comment-text">' + commentText + "</div>" +
            "</div>" +
            "</div>"
        );
    }

    function createWallReplyNode(replyData) {
        var reply = replyData || {};
        var replyPic = removegifpic(String(reply.pic || ""));
        var replyAuthor = String(reply.pccus || reply.user || "عضو");
        var replyText = extractCleanText(reply.topic || reply.msg || "");
        var replyTime = String(reply.time || "الآن");
        return $(
            '<div class="wall-comment-reply">' +
            '<img class="wall-comment-reply-avatar" src="' + replyPic + '" alt="">' +
            '<div class="wall-comment-reply-body">' +
            '<div><span class="wall-comment-reply-author">' + replyAuthor + '</span><span class="wall-comment-reply-time">' + replyTime + '</span></div>' +
            '<div class="wall-comment-reply-text">' + replyText + '</div>' +
            '</div>' +
            '</div>'
        );
    }
    function extractCleanText(rawHtml) {
        if (!rawHtml) return "";
        var str = String(rawHtml);
        if (str.indexOf('class="fl"') !== -1 && str.indexOf('class="fr"') !== -1) {
            try {
                var temp = $('<div>').html(str);
                var textSpan = temp.find('span.fr').first();
                if (textSpan.length) {
                    return textSpan.html();
                }
            } catch(e) {}
        }
        return str;
    }

    createWallCommentNode = function (commentData, postBid, commentIndex) {
        var comment = commentData || {};
        var commentPic = removegifpic(String(comment.pic || ""));
        var commentAuthor = String(comment.pccus || comment.user || "عضو");
        var commentText = extractCleanText(comment.topic || comment.msg || "");
        var commentCid = String(comment.cid || "");
        var commentTime = String(comment.time || "");
        var commentLikes = Math.max(0, parseInt(comment.likes || comment.like || 0, 10) || 0);
        var replies = parseArrayPayload(comment.replies);
        var item = $(
            '<div class="wall-comment-item">' +
            '<img class="wall-comment-avatar" src="' + commentPic + '" alt="" onclick="upro(\'' + String(comment.uid || comment.id || '') + '\')" style="cursor:pointer">' +
            '<div class="wall-comment-bubble">' +
            '<div class="wall-comment-meta-row">' +
            '<span class="wall-comment-author">' + commentAuthor + '</span>' +
            (commentTime ? '<span class="wall-comment-time">' + commentTime + '</span>' : '') +
            '</div>' +
            '<div class="wall-comment-text">' + commentText + '</div>' +
            '<div class="wall-comment-actions">' +
            '<span class="wall-comment-action-like" onclick="wallLikeCommentClick(this,event)">أعجبني</span>' +
            '<span class="wall-comment-action-reply" onclick="return toggleWallCommentReplyForm(this,event)">رد</span>' +
            (replies.length ? '<span class="wall-comment-replies-toggle" onclick="return toggleWallCommentReplies(this,event)">📌 عرض الردود (' + replies.length + ')</span>' : '') +
            '</div>' +
            '<div class="wall-comment-reply-form" style="display:none;">' +
            '<input class="wall-comment-reply-input" type="text" placeholder="اكتب رداً..." dir="rtl">' +
            '<button type="button" class="wall-comment-reply-send" onclick="return sendWallCommentReply(this,event)">إرسال</button>' +
            '</div>' +
            '<div class="wall-comment-replies" style="display:none;"></div>' +
            '</div>' +
            '<div class="wall-comment-like-btn" onclick="wallLikeCommentClick(this,event)">' +
            '<span class="wall-comment-like-count">' + (commentLikes > 0 ? commentLikes : '') + '</span>' +
            '<span class="wall-comment-like-heart">❤</span>' +
            '</div>' +
            '</div>'
        );
        item.attr("data-comment-cid", commentCid);
        item.attr("data-comment-index", String(commentIndex || 0));
        item.attr("data-post-bid", String(postBid || comment.bid || ""));
        item.attr("data-comment-likes", String(commentLikes));
        var repliesWrap = item.find(".wall-comment-replies").first();
        $.each(replies, function (i, reply) {
            repliesWrap.append(createWallReplyNode(reply));
        });
        return item;
    };
    if (typeof window !== "undefined") {
        window.createWallCommentNode = createWallCommentNode;
        window.createWallReplyNode = createWallReplyNode;
    }

    function createWallStatsRow(data, likeCount, commentCount) {
        var statsRow = $('<div class="wall-post-stats"></div>');
        var viewsCount = resolveWallViewCount(data);
        statsRow.append(
            '<div class="wall-post-stat wall-post-stat--likes">' +
            '<i class="fa fa-heart"></i>' +
            '<span class="wall-post-stat__value">' + likeCount + '</span>' +
            '<span class="wall-post-stat__label">إعجاب</span>' +
            "</div>"
        );
        statsRow.append(
            '<div class="wall-post-stat wall-post-stat--comments" onclick="return toggleWallComments(this,event)">' +
            '<i class="fa fa-comment-o"></i>' +
            '<span class="wall-post-stat__value">' + commentCount + '</span>' +
            '<span class="wall-post-stat__label">تعليق</span>' +
            "</div>"
        );
        if (viewsCount !== null) {
            statsRow.append(
                '<div class="wall-post-stat wall-post-stat--views">' +
                '<i class="fa fa-eye"></i>' +
                '<span class="wall-post-stat__value">' + viewsCount + '</span>' +
                '<span class="wall-post-stat__label">مشاهدة</span>' +
                "</div>"
            );
        }
        return statsRow;
    }

    function organizeWallPostImageGallery(content) {
        var host = $(content);
        if (!host.length) {
            return;
        }
        var body = host.find(".wall-post-text").first();
        if (!body.length) {
            return;
        }
        var mediaItems = $();
        mediaItems = mediaItems.add(body.children(".inline-image-preview-card"));
        mediaItems = mediaItems.add(body.children(".inline-local-media-card--image"));
        mediaItems = mediaItems.add(body.children("img"));
        mediaItems = mediaItems.add(body.children("a:has(> img)"));
        mediaItems = mediaItems.filter(function () {
            return !$(this).closest(".wall-post-media-grid").length;
        });
        if (!mediaItems.length) {
            return;
        }
        var grid = $('<div class="wall-post-media-grid"></div>');
        if (mediaItems.length === 1) {
            grid.addClass("wall-post-media-grid--single");
        } else {
            grid.addClass("wall-post-media-grid--multi");
        }
        mediaItems.each(function () {
            var node = $(this);
            var item = $('<div class="wall-post-media-grid__item"></div>');
            item.append(node.detach());
            grid.append(item);
        });
        body.append(grid);
    }

    function applyWallMessageFeatures(ctx, data) {
        var msg = ctx.msg;
        var msgPic = $(ctx.msgPicEl || []);
        var msgPicHost = msg.find(".u-avatar-verified-shell").first();
        var msgAgo = $(ctx.msgAgoEl || []);
        var msgMeta = $(ctx.msgUserRowEl || []);
        var msgBody = $(ctx.msgBodyEl || []);
        var msgReply = $(ctx.msgReplyEl || []);
        var msgIcon = $(ctx.msgIconEl || []);
        var msgTopic = $(ctx.msgTopicEl || []);

        if (ctx.msgUserRowEl) {
            ctx.msgUserRowEl.style.width = "";
        }
        if (ctx.msgEl) {
            ctx.msgEl.style.width = "100%";
        }
        ctx.msg.addClass("bid" + data.bid);
        ctx.msg.addClass("wall-post-card");
        var commentsPayload = parseArrayPayload(data.bcc);
        var likesPayload = parseArrayPayload(data.likes);
        ctx.myUser = ctx.myUser || getuser(myid);
        var initialLikeCount = resolveWallHeartCount(data, likesPayload);
        var actionsRow = $('<div class="wall-post-actions"></div>');
        var canDelete = !!(power.delbc || (ctx.myUser && data.lid == ctx.myUser.lid));
        var headerActions = $(buildWallPostOptionsMenu(data.bid, canDelete));
        actionsRow.append(
            buildWallActionButton({
                id: "like",
                title: "الإعجابات: " + initialLikeCount,
                onclick: "return wallLikeClick(this,'" + data.bid + "',2,event)",
                className: "like2 wall-post-action wall-post-action--like btn minix btn-danger",
                icon: "fa-heart",
                label: "إعجاب",
                count: initialLikeCount
            })
        );
        if (cooment == true) {
            actionsRow.append(
                buildWallActionButton({
                    id: "cooment",
                    title: "التعليقات: " + commentsPayload.length,
                    onclick: "return toggleWallComments(this,event)",
                    className: "wall-comment-toggle wall-post-action wall-post-action--comment btn minix btn-primary",
                    icon: "fa-comment-o",
                    label: "تعليق",
                    count: commentsPayload.length
                })
            );
            var commentBox = $(buildWallCommentBoxMarkup(data.bid));
            var commentsWrap = $('<div class="bccos wall-comments-list" style="display:none;"></div>');
            $.each(commentsPayload, function (i, e) {
                createWallCommentNode(e, data.bid, i).prependTo(commentsWrap);
            });
        }
        actionsRow.append(
            buildWallActionButton({
                id: "giftbc",
                title: "إرسال هدية",
                tabindex: 0,
                onclick: "wallGiftPop(this,'" + (data.lid || "") + "','" + (data.uid || "") + "',event);return false;",
                className: "wall-post-action wall-post-action--gift btn minix btn-primary",
                icon: "fa-gift",
                label: "هدية"
            })
        );
        msgMeta.children("br").first().remove();
        msgMeta.addClass("wall-post-meta");
        msgTopic.addClass("wall-post-author");
        msgBody.addClass("wall-post-text");
        msgReply.addClass("wall-post-reply");
        msgIcon.addClass("wall-post-status-icon");
        msgAgo.addClass("wall-post-time");

        var rawTitleRow = msgMeta.find("> div.fl").first();
        rawTitleRow.addClass("wall-post-title-row");
        if (msgIcon.length && msgIcon.parent()[0] !== rawTitleRow[0]) {
            rawTitleRow.prepend(msgIcon);
        }
        var subline = $('<div class="wall-post-subline"></div>');
        if (msgIcon.length) {
            subline.append(msgIcon);
        }
        if (msgAgo.length) {
            subline.append(msgAgo);
        }
        if (subline.children().length) {
            msgMeta.append(subline);
        }

        var header = $('<div class="wall-post-header"></div>');
        var identity = $('<div class="wall-post-identity"></div>');
        var avatarWrap = $('<div class="wall-post-avatar-wrap"></div>');
        avatarWrap.append(msgPicHost.length ? msgPicHost : msgPic);
        identity.append(avatarWrap).append(msgMeta);
        header.append(identity);
        if (headerActions.length) {
            header.append(headerActions);
        }

        var content = $('<div class="wall-post-content"></div>');
        if (msgReply.length && $.trim(msgReply.text())) {
            content.append(msgReply);
        }
        content.append(msgBody);
        organizeWallPostImageGallery(content);

        var shell = $('<div class="wall-post-shell"></div>');
        shell.append(header);
        shell.append(content);
        shell.append(createWallStatsRow(data, initialLikeCount, commentsPayload.length));
        shell.append(actionsRow);
        if (cooment == true) {
            shell.append(commentBox);
            shell.append(commentsWrap);
        }

        ctx.msg.empty().append(shell);
        if (msgBody.find("img, video, iframe, audio").length) {
            ctx.msg.addClass("wall-post-has-media");
        }
    }

    function applyRoomMessageFeatures(ctx, data) {
        if (data && data.pendingLocalEcho && data._cid != null) {
            appendPendingRoomActionPlaceholders(ctx, data);
        }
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
        if (!data.reply) {
            var replyAction = createCachedMessageActionNode(
                "room-reply",
                '<div style="display:inline-flex!important;align-items:center;justify-content:center;width:26px;height:26px;margin-top:10px;margin-right:2px;padding:0;" class="btn minix btn-primary fa fa-reply fr room-reply-action-visible" title="رد على الرسالة">&nbsp;</div>'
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
        if (!options.skipTrim) {
            trimMessageList(container, isBroadcast);
        }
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
        if (options.suppressInitialAnimation) {
            context.msg.addClass("room-msg-no-initial-animation");
        }
        var renderedMessage = appendMessageToContainer(context, wid, data, options);
        scheduleDeferredMessageEnhancements(context, wid, data, options);
        return renderedMessage;
    }
    var isclose = false;
    window.__appRealAddMsg = AddMsg;
    window.__appMessageRenderReady = true;
})();
