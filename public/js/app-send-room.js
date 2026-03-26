var pendingRoomMsgAcks = Object.create(null);
var pendingRoomMsgAckOrder = [];
var pendingRoomLocalEchoes = Object.create(null);
var ROOM_LATENCY_COMPONENT_TOLERANCE_MS = 50;
var ROOM_LOCAL_PENDING_NOTE_DELAY_MS = 3000;
var ROOM_SHORTCUT_EXPANSION_CACHE_MAX = 200;
var roomShortcutRulesSource = null;
var compiledRoomShortcutRules = [];
var roomShortcutExpansionCache = new Map();
var cachedRoomMessageInputBox = null;
var cachedRoomMessageInputEl = null;
var roomSendTouchGuardUntil = 0;
window.__roomMsgLatencyDebugEnabled = window.__roomMsgLatencyDebugEnabled === true;

function getRoomShortcutRules() {
    return Array.isArray(window.ROOM_SHORTCUTS) ? window.ROOM_SHORTCUTS : [];
}

function getRoomMessageInputBox() {
    if (cachedRoomMessageInputBox && cachedRoomMessageInputBox.length && document.documentElement.contains(cachedRoomMessageInputBox[0])) {
        return cachedRoomMessageInputBox;
    }
    cachedRoomMessageInputBox = $("#tbox");
    cachedRoomMessageInputEl = cachedRoomMessageInputBox.length ? cachedRoomMessageInputBox[0] : null;
    return cachedRoomMessageInputBox;
}

function getRoomMessageInputElement() {
    if (cachedRoomMessageInputEl && document.documentElement.contains(cachedRoomMessageInputEl)) {
        return cachedRoomMessageInputEl;
    }
    var box = getRoomMessageInputBox();
    cachedRoomMessageInputEl = box.length ? box[0] : null;
    return cachedRoomMessageInputEl;
}

function readAndResetRoomMessageInputValue() {
    var inputEl = getRoomMessageInputElement();
    if (!inputEl) {
        return "";
    }
    var value = String(inputEl.value || "");
    inputEl.value = "";
    try {
        inputEl.focus();
    } catch (e) {}
    return value;
}

function escapeRoomShortcutRegex(value) {
    return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function clearRoomShortcutExpansionCache() {
    roomShortcutExpansionCache.clear();
}

function cacheRoomShortcutExpansion(sourceText, expandedText) {
    if (!sourceText || sourceText.length > 450) {
        return expandedText;
    }
    if (roomShortcutExpansionCache.has(sourceText)) {
        roomShortcutExpansionCache.delete(sourceText);
    }
    roomShortcutExpansionCache.set(sourceText, expandedText);
    if (roomShortcutExpansionCache.size > ROOM_SHORTCUT_EXPANSION_CACHE_MAX) {
        var oldestKey = roomShortcutExpansionCache.keys().next();
        if (!oldestKey.done) {
            roomShortcutExpansionCache.delete(oldestKey.value);
        }
    }
    return expandedText;
}

function getCachedRoomShortcutExpansion(sourceText) {
    if (!sourceText || !roomShortcutExpansionCache.has(sourceText)) {
        return null;
    }
    var cached = roomShortcutExpansionCache.get(sourceText);
    roomShortcutExpansionCache.delete(sourceText);
    roomShortcutExpansionCache.set(sourceText, cached);
    return cached;
}

function rebuildCompiledRoomShortcutRules(rules) {
    roomShortcutRulesSource = rules;
    compiledRoomShortcutRules = rules.reduce(function (acc, rule) {
        var from = String(rule && rule.text1 || "");
        if (!from) {
            return acc;
        }
        acc.push({
            regex: new RegExp("(^| )" + escapeRoomShortcutRegex(from) + "( |$|\\n)"),
            replacement: " " + String(rule && rule.text2 || "") + " "
        });
        return acc;
    }, []);
    clearRoomShortcutExpansionCache();
    return compiledRoomShortcutRules;
}

function getCompiledRoomShortcutRules() {
    var rules = getRoomShortcutRules();
    if (rules !== roomShortcutRulesSource) {
        return rebuildCompiledRoomShortcutRules(rules);
    }
    return compiledRoomShortcutRules;
}

function expandRoomShortcutMessageForClient(rawMsg) {
    var sourceText = String(rawMsg || "");
    if (!sourceText) {
        return "";
    }
    var cached = getCachedRoomShortcutExpansion(sourceText);
    if (cached != null) {
        return cached;
    }
    if (sourceText.indexOf("/:") !== -1) {
        return cacheRoomShortcutExpansion(sourceText, sourceText.split("<").join("&#x3C;"));
    }
    var rules = getCompiledRoomShortcutRules();
    if (!rules.length) {
        return cacheRoomShortcutExpansion(sourceText, sourceText.split("<").join("&#x3C;"));
    }
    var text = sourceText;
    for (var pass = 0; pass < 3; pass++) {
        text = rules.reduce(function (acc, rule) {
            return acc.replace(rule.regex, rule.replacement);
        }, text);
    }
    return cacheRoomShortcutExpansion(sourceText, text.split("<").join("&#x3C;"));
}

function normalizeLatencyTrackedMessage(msg) {
    return String(msg || "").replace(/\s+/g, " ").trim();
}

function prunePendingRoomMsgAcks() {
    var now = Date.now();
    pendingRoomMsgAckOrder = pendingRoomMsgAckOrder.filter(function (cid) {
        var item = pendingRoomMsgAcks[cid];
        if (!item) {
            return false;
        }
        if (now - item.sentAt > 15000) {
            delete pendingRoomMsgAcks[cid];
            return false;
        }
        return true;
    });
}

function logRoomMessageLatency(result) {
    if (!window.__roomMsgLatencyDebugEnabled || !window.console || !console.log) {
        return;
    }
    var parts = ["[ROOM-MSG-LATENCY] total=" + result.totalMs + "ms"];
    if (result.clockSkewDetected) {
        parts.push("clock-skew-detected");
    }
    if (result.clientToServerMs != null) {
        parts.push("client->server=" + result.clientToServerMs + "ms");
    }
    if (result.serverProcessingMs != null) {
        parts.push("server=" + result.serverProcessingMs + "ms");
    }
    if (result.serverToClientMs != null) {
        parts.push("server->client=" + result.serverToClientMs + "ms");
    }
    console.log(parts.join(" | "), result);
}

function scheduleRoomMessageSend(callback) {
    if (typeof callback !== "function") {
        return;
    }
    if (window.requestAnimationFrame) {
        window.requestAnimationFrame(callback);
        return;
    }
    setTimeout(callback, 15);
}

function isTouchLikeRoomSendEvent(event) {
    if (!event) {
        return false;
    }
    var pointerType = String(event.pointerType || "").toLowerCase();
    if (pointerType === "touch" || pointerType === "pen") {
        return true;
    }
    var eventType = String(event.type || "").toLowerCase();
    return eventType.indexOf("touch") === 0;
}

function stopRoomSendUiEvent(event) {
    if (!event) {
        return false;
    }
    try {
        event.preventDefault();
    } catch (e) {}
    try {
        event.stopPropagation();
    } catch (e2) {}
    return false;
}

function triggerRoomSendFromUi(event, source) {
    var safeSource = String(source || "click").toLowerCase();
    var now = Date.now();
    if (safeSource === "pointer") {
        if (!isTouchLikeRoomSendEvent(event)) {
            return true;
        }
        roomSendTouchGuardUntil = now + 450;
        stopRoomSendUiEvent(event);
        Tsend();
        return false;
    }
    if (now < roomSendTouchGuardUntil) {
        return stopRoomSendUiEvent(event);
    }
    stopRoomSendUiEvent(event);
    Tsend();
    return false;
}

function buildRoomLatencyBreakdown(sentAt, data) {
    var now = Date.now();
    var total = Math.max(0, now - sentAt);
    var serverStamp = data && data._sts ? Number(data._sts) : null;
    var clientStamp = data && data._cts ? Number(data._cts) : sentAt;
    var result = {
        totalMs: total,
        clientToServerMs: null,
        serverProcessingMs: null,
        serverToClientMs: null,
        serverStamp: serverStamp,
        clientStamp: clientStamp,
        clientSentAt: sentAt,
        receivedAt: now,
        clockSkewDetected: false
    };

    if (!serverStamp || !clientStamp) {
        return result;
    }

    var serverTransit = now - serverStamp;
    var clientToServer = serverStamp - clientStamp;
    var serverProcessing = total - clientToServer - serverTransit;
    var invalidBreakdown =
        clientToServer < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
        serverTransit < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
        clientToServer > total + ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
        serverTransit > total + ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
        serverProcessing < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS;

    if (invalidBreakdown) {
        result.clockSkewDetected = true;
        return result;
    }

    result.clientToServerMs = Math.max(0, Math.round(clientToServer));
    result.serverToClientMs = Math.max(0, Math.round(serverTransit));
    result.serverProcessingMs = Math.max(0, Math.round(serverProcessing));
    return result;
}

function createRoomMessageTraceMeta(msg, displayMsg) {
    prunePendingRoomMsgAcks();
    var cid = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    var cts = Date.now();
    pendingRoomMsgAcks[cid] = {
        sentAt: cts,
        rawMsg: normalizeLatencyTrackedMessage(msg),
        displayMsg: normalizeLatencyTrackedMessage(typeof displayMsg === "string" ? displayMsg : msg)
    };
    pendingRoomMsgAckOrder.push(cid);
    return {
        _cid: cid,
        _cts: cts
    };
}

function normalizeRoomMessageMode(mode) {
    return String(mode || "").toLowerCase() === "local" ? "local" : "real";
}

function getCurrentRoomMessageMode(roomId) {
    var room = typeof getroom === "function" ? getroom(roomId || myroom) : null;
    return normalizeRoomMessageMode(room && room.message_mode);
}

function shouldUseOptimisticRoomEcho(roomId) {
    return getCurrentRoomMessageMode(roomId) === "local";
}

function removePendingRoomLocalEcho(cid) {
    var pending = pendingRoomLocalEchoes[cid];
    if (!pending) {
        $(".room-local-pending[data-cid='" + cid + "']").remove();
        return;
    }
    if (pending.noteTimerId) {
        clearTimeout(pending.noteTimerId);
    }
    if (pending.timeoutId) {
        clearTimeout(pending.timeoutId);
    }
    if (pending.el && pending.el.length) {
        pending.el.remove();
    } else {
        $(".room-local-pending[data-cid='" + cid + "']").remove();
    }
    delete pendingRoomLocalEchoes[cid];
}

function finalizePendingRoomLocalEcho(cid, confirmedEl) {
    var pending = pendingRoomLocalEchoes[cid];
    if (!pending) {
        return false;
    }
    if (pending.noteTimerId) {
        clearTimeout(pending.noteTimerId);
    }
    if (pending.timeoutId) {
        clearTimeout(pending.timeoutId);
    }
    if (pending.el && pending.el.length && confirmedEl && confirmedEl.length && pending.el[0] !== confirmedEl[0]) {
        pending.el.replaceWith(confirmedEl);
    } else if (pending.el && pending.el.length) {
        pending.el.remove();
    } else if (!confirmedEl || !confirmedEl.length) {
        $(".room-local-pending[data-cid='" + cid + "']").remove();
    }
    delete pendingRoomLocalEchoes[cid];
    return true;
}

function hasRenderedPendingRoomLocalEcho(cid) {
    var pending = pendingRoomLocalEchoes[cid];
    return !!(pending && pending.el && pending.el.length);
}

function showPendingRoomLocalEchoSlowIndicator(cid) {
    var pending = pendingRoomLocalEchoes[cid];
    if (!pending || !pending.el || !pending.el.length) {
        return;
    }
    pending.noteTimerId = null;
    pending.el.find(".room-local-pending-note").css("display", "inline-block");
}

function markPendingRoomLocalEchoFailed(cid) {
    var pending = pendingRoomLocalEchoes[cid];
    if (!pending || !pending.el || !pending.el.length) {
        return;
    }
    showPendingRoomLocalEchoSlowIndicator(cid);
    pending.el.css({
        border: "1px solid #d9534f"
    });
    pending.el.find(".u-msg").append('<div class="room-local-failed" style="margin-top:4px;color:#b94a48;font-size:11px;">تعذر تأكيد الإرسال من السيرفر</div>');
}

function decoratePendingRoomLocalEcho(rendered, cid) {
    if (!rendered || !rendered.length) {
        return;
    }
    rendered.addClass("room-local-pending").attr("data-cid", cid);
    rendered.find(".u-msg").prepend('<span class="room-local-pending-note" style="display:none;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="بانتظار تأكيد السيرفر"></i></span>');
    if (power.delmsg && !rendered.find(".room-local-delete-placeholder").length) {
        rendered.append('<div title="بانتظار تأكيد الإرسال" style="display:inline-flex;margin-top:5px;padding:4px;top:0px;right:-34px;opacity:.38;pointer-events:none;" class="btn minix btn-primary fa fa-times fr room-local-delete-placeholder">&nbsp;</div>');
    }
}

function buildPendingRoomLocalEchoData(msg, traceMeta) {
    var me = typeof getuser === "function" ? getuser(myid) : null;
    return {
        _cid: traceMeta._cid,
        _cts: traceMeta._cts,
        uid: myid,
        topic: me && me.topic ? me.topic : "",
        pic: me && me.pic ? me.pic : "",
        ucol: me && me.ucol ? me.ucol : "#000",
        bg: me && me.bg ? me.bg : "",
        mcol: me && me.mcol ? me.mcol : "",
        msg: toEnglishDigits(msg),
        t: Date.now(),
        reply: isreplydone || null
    };
}

function renderPendingRoomLocalEcho(msg, traceMeta) {
    var rendered = AddMsg("#d2", buildPendingRoomLocalEchoData(msg, traceMeta));
    decoratePendingRoomLocalEcho(rendered, traceMeta._cid);
    pendingRoomLocalEchoes[traceMeta._cid] = {
        el: rendered,
        createdAt: Date.now(),
        noteTimerId: setTimeout(function () {
            showPendingRoomLocalEchoSlowIndicator(traceMeta._cid);
        }, ROOM_LOCAL_PENDING_NOTE_DELAY_MS),
        timeoutId: setTimeout(function () {
            markPendingRoomLocalEchoFailed(traceMeta._cid);
        }, 15000)
    };
    return rendered;
}

function resolvePendingRoomMsgAck(data) {
    prunePendingRoomMsgAcks();
    if (data && data._cid && pendingRoomMsgAcks[data._cid]) {
        return {
            cid: data._cid,
            item: pendingRoomMsgAcks[data._cid]
        };
    }
    if (!data || String(data.uid || "") !== String(myid || "")) {
        return null;
    }
    var incomingMsg = normalizeLatencyTrackedMessage(data.msg);
    var matchedCid = null;
    for (var i = 0; i < pendingRoomMsgAckOrder.length; i++) {
        var cid = pendingRoomMsgAckOrder[i];
        var item = pendingRoomMsgAcks[cid];
        if (!item) {
            continue;
        }
        if (!matchedCid) {
            matchedCid = cid;
        }
        if (!incomingMsg || (!item.rawMsg && !item.displayMsg)) {
            continue;
        }
        var rawMsg = item.rawMsg || "";
        var displayMsg = item.displayMsg || rawMsg;
        if (
            incomingMsg === rawMsg ||
            incomingMsg === displayMsg ||
            (rawMsg && (incomingMsg.indexOf(rawMsg) !== -1 || rawMsg.indexOf(incomingMsg) !== -1)) ||
            (displayMsg && (incomingMsg.indexOf(displayMsg) !== -1 || displayMsg.indexOf(incomingMsg) !== -1))
        ) {
            matchedCid = cid;
            break;
        }
    }
    if (!matchedCid) {
        return null;
    }
    return {
        cid: matchedCid,
        item: pendingRoomMsgAcks[matchedCid]
    };
}

function noteRoomMessageAck(data) {
    var resolved = resolvePendingRoomMsgAck(data);
    if (!resolved || !resolved.item) {
        if (window.__roomMsgLatencyDebugEnabled && data && String(data.uid || "") === String(myid || "")) {
            window.__lastRoomMsgAckMiss = data;
        }
        return null;
    }
    var sentAt = resolved.item.sentAt;
    delete pendingRoomMsgAcks[resolved.cid];
    pendingRoomMsgAckOrder = pendingRoomMsgAckOrder.filter(function (cid) {
        return cid !== resolved.cid;
    });
    var result = buildRoomLatencyBreakdown(sentAt, data);
    window.__lastRoomMsgLatency = result;
    window.__roomMsgClockSkewDetected = !!result.clockSkewDetected;
    if (!window.__roomMsgLatencyStats) {
        window.__roomMsgLatencyStats = {
            count: 0,
            totalMs: 0,
            maxMs: 0
        };
    }
    window.__roomMsgLatencyStats.count += 1;
    window.__roomMsgLatencyStats.totalMs += result.totalMs;
    if (result.totalMs > window.__roomMsgLatencyStats.maxMs) {
        window.__roomMsgLatencyStats.maxMs = result.totalMs;
    }
    logRoomMessageLatency(result);
    return {
        cid: resolved.cid,
        latency: result
    };
}

function Tsend() {
    var m = readAndResetRoomMessageInputValue().split("\n").join("");
    if (m == "%0A" || m == "%0a" || m == "" || m == "\n") {
        return;
    }
    var rawOutgoingMsg = toEnglishDigits(m);
    var displayOutgoingMsg = expandRoomShortcutMessageForClient(rawOutgoingMsg);
    var traceMeta = createRoomMessageTraceMeta(rawOutgoingMsg, displayOutgoingMsg);
    var outgoingPayload = {
        msg: displayOutgoingMsg,
        _rawmsg: rawOutgoingMsg,
        reply: isreplydone,
        _cid: traceMeta._cid,
        _cts: traceMeta._cts
    };
    if (shouldUseOptimisticRoomEcho(myroom)) {
        renderPendingRoomLocalEcho(displayOutgoingMsg, traceMeta);
        scheduleRoomMessageSend(function () {
            send("msg", outgoingPayload);
        });
    } else {
        send("msg", outgoingPayload);
    }
    norpl();
}

window.removePendingRoomLocalEcho = removePendingRoomLocalEcho;
window.finalizePendingRoomLocalEcho = finalizePendingRoomLocalEcho;
window.hasRenderedPendingRoomLocalEcho = hasRenderedPendingRoomLocalEcho;
window.__noteRoomMessageAckDeferredLoader = noteRoomMessageAck;
window.__TsendDeferredLoader = Tsend;
window.triggerRoomSendFromUi = triggerRoomSendFromUi;
window.__appSendRoomReady = true;
