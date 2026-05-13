var pendingRoomMsgAcks = Object.create(null);
var pendingRoomMsgAckOrder = [];
var pendingRoomLocalEchoes = Object.create(null);
var ROOM_LATENCY_COMPONENT_TOLERANCE_MS = 50;
var ROOM_LATENCY_HISTORY_LIMIT = 60;
var ROOM_LATENCY_PANEL_MAX_ROWS = 12;
var ROOM_LATENCY_PANEL_COLLAPSED_STORAGE_KEY = "room-msg-latency-panel-collapsed";
var ROOM_LATENCY_SOCKET_PROBE_INTERVAL_MS = 5000;
var ROOM_LATENCY_SOCKET_PROBE_TIMEOUT_MS = 8000;
var ROOM_LOCAL_PENDING_NOTE_DELAY_MS = 3000;
var ROOM_SHORTCUT_EXPANSION_CACHE_MAX = 200;
var roomShortcutRulesSource = null;
var compiledRoomShortcutRules = [];
var roomShortcutExpansionCache = new Map();
var cachedRoomMessageInputBox = null;
var cachedRoomMessageInputEl = null;
var roomSendTouchGuardUntil = 0;
var roomLatencyEntries = window.__roomMsgLatencyEntries || [];
var roomLatencyEntryByCid = Object.create(null);
var roomLatencyPanelInitialized = false;
var roomLatencySocketProbeState = window.__roomLatencySocketProbeState || {
    socketRef: null,
    watcherTimerId: 0,
    intervalTimerId: 0,
    timeoutTimerId: 0,
    pending: false,
    lastSocketPongMs: null,
    avgSocketPongMs: null,
    maxSocketPongMs: null,
    socketPongCount: 0,
    lastProbeRttMs: null,
    avgProbeRttMs: null,
    maxProbeRttMs: null,
    probeCount: 0,
    lastLoopLagMs: null,
    lastLoopP95Ms: null,
    lastLoopMaxMs: null,
    lastProbeServerMs: null,
    lastProbeAt: 0,
    lastProbeTimedOutAt: 0
};
window.__roomMsgLatencyEntries = roomLatencyEntries;
window.__roomLatencySocketProbeState = roomLatencySocketProbeState;
window.__roomMessageTraceEnabled =
    window.APP_CLIENT_TRACKING_ENABLED === true &&
    (window.__roomMessageTraceEnabled === true ||
        (typeof getUrlParameter === "function" && getUrlParameter("roomtrace") == "1"));
window.__roomMsgLatencyDebugEnabled =
    !!window.__roomMessageTraceEnabled &&
    (window.__roomMsgLatencyDebugEnabled === true ||
        (typeof getUrlParameter === "function" && getUrlParameter("debug") == "1"));
window.__roomMsgLatencyServerLogPath = window.__roomMsgLatencyServerLogPath || "tmp/room-message-latency.log";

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
    } catch (e) { }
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
        var changed = false;
        for (var r = 0; r < rules.length; r++) {
            var next = text.replace(rules[r].regex, rules[r].replacement);
            if (next !== text) {
                text = next;
                changed = true;
            }
        }
        // Early exit: if no rule matched in this pass, further passes won't match either
        if (!changed) {
            break;
        }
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
    if (result.clockAdjusted) {
        parts.push("clock-adjusted=" + result.clockOffsetMs + "ms");
    }
    if (result.clockSkewDetected) {
        parts.push("clock-skew-unresolved");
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
    if (result.eventLoopLagMs != null) {
        parts.push("loop=" + result.eventLoopLagMs + "ms");
    }
    console.log(parts.join(" | "), result);
}

function escapeRoomLatencyHtml(value) {
    return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatRoomLatencyClock(ts) {
    var date = ts ? new Date(Number(ts)) : null;
    if (!date || isNaN(date.getTime())) {
        return "--:--:--.---";
    }
    var hh = String(date.getHours()).padStart(2, "0");
    var mm = String(date.getMinutes()).padStart(2, "0");
    var ss = String(date.getSeconds()).padStart(2, "0");
    var ms = String(date.getMilliseconds()).padStart(3, "0");
    return hh + ":" + mm + ":" + ss + "." + ms;
}

function formatRoomLatencyValue(value) {
    if (value == null || value === "" || isNaN(Number(value))) {
        return "--";
    }
    return Math.max(0, Math.round(Number(value))) + "ms";
}

function formatRoomLatencyOffsetValue(value) {
    if (value == null || value === "" || isNaN(Number(value))) {
        return "--";
    }
    var numeric = Math.round(Number(value));
    return (numeric > 0 ? "+" : "") + numeric + "ms";
}

function formatRoomLatencyCompactValue(value) {
    if (value == null || value === "" || isNaN(Number(value))) {
        return "--";
    }
    var numeric = Math.round(Number(value));
    if (numeric <= 0) {
        return "<1ms";
    }
    return numeric + "ms";
}

function formatRoomLatencyPlainValue(value) {
    if (value == null || value === "" || isNaN(Number(value))) {
        return "--";
    }
    return Math.max(0, Math.round(Number(value))) + "ms";
}

function getActiveRoomLatencySocket() {
    if (typeof socket !== "undefined" && socket) {
        return socket;
    }
    if (window.socket) {
        return window.socket;
    }
    return null;
}

function updateRoomLatencyAverage(currentAvg, count, nextValue) {
    var numeric = Number(nextValue);
    if (!isFinite(numeric)) {
        return currentAvg;
    }
    if (!count) {
        return numeric;
    }
    return currentAvg + (numeric - currentAvg) / count;
}

function recordRoomLatencySocketPong(latencyMs) {
    var numeric = Number(latencyMs);
    if (!isFinite(numeric)) {
        return;
    }
    roomLatencySocketProbeState.socketPongCount += 1;
    roomLatencySocketProbeState.lastSocketPongMs = numeric;
    roomLatencySocketProbeState.avgSocketPongMs = updateRoomLatencyAverage(
        roomLatencySocketProbeState.avgSocketPongMs == null ? numeric : roomLatencySocketProbeState.avgSocketPongMs,
        roomLatencySocketProbeState.socketPongCount,
        numeric
    );
    if (roomLatencySocketProbeState.maxSocketPongMs == null || numeric > roomLatencySocketProbeState.maxSocketPongMs) {
        roomLatencySocketProbeState.maxSocketPongMs = numeric;
    }
    renderRoomLatencyPanel();
}

function finalizeRoomLatencySocketProbe(result) {
    var safeResult = result || {};
    var rttMs = safeResult.rttMs;
    if (rttMs != null && isFinite(Number(rttMs))) {
        var numericRtt = Number(rttMs);
        roomLatencySocketProbeState.probeCount += 1;
        roomLatencySocketProbeState.lastProbeRttMs = numericRtt;
        roomLatencySocketProbeState.avgProbeRttMs = updateRoomLatencyAverage(
            roomLatencySocketProbeState.avgProbeRttMs == null ? numericRtt : roomLatencySocketProbeState.avgProbeRttMs,
            roomLatencySocketProbeState.probeCount,
            numericRtt
        );
        if (roomLatencySocketProbeState.maxProbeRttMs == null || numericRtt > roomLatencySocketProbeState.maxProbeRttMs) {
            roomLatencySocketProbeState.maxProbeRttMs = numericRtt;
        }
    }
    roomLatencySocketProbeState.lastLoopLagMs = safeResult.loopLagMs != null ? Number(safeResult.loopLagMs) : roomLatencySocketProbeState.lastLoopLagMs;
    roomLatencySocketProbeState.lastLoopP95Ms = safeResult.loopP95LagMs != null ? Number(safeResult.loopP95LagMs) : roomLatencySocketProbeState.lastLoopP95Ms;
    roomLatencySocketProbeState.lastLoopMaxMs = safeResult.loopMaxLagMs != null ? Number(safeResult.loopMaxLagMs) : roomLatencySocketProbeState.lastLoopMaxMs;
    roomLatencySocketProbeState.lastProbeServerMs = safeResult.serverProcessingMs != null ? Number(safeResult.serverProcessingMs) : roomLatencySocketProbeState.lastProbeServerMs;
    roomLatencySocketProbeState.lastProbeAt = Date.now();
    roomLatencySocketProbeState.pending = false;
    if (roomLatencySocketProbeState.timeoutTimerId) {
        clearTimeout(roomLatencySocketProbeState.timeoutTimerId);
        roomLatencySocketProbeState.timeoutTimerId = 0;
    }
    renderRoomLatencyPanel();
}

function runRoomLatencySocketProbe(force) {
    var activeSocket = getActiveRoomLatencySocket();
    if (!activeSocket || !activeSocket.connected) {
        return false;
    }
    if (roomLatencySocketProbeState.pending && !force) {
        return false;
    }
    if (roomLatencySocketProbeState.timeoutTimerId) {
        clearTimeout(roomLatencySocketProbeState.timeoutTimerId);
        roomLatencySocketProbeState.timeoutTimerId = 0;
    }
    roomLatencySocketProbeState.pending = true;
    var startedAt = Date.now();
    roomLatencySocketProbeState.timeoutTimerId = setTimeout(function () {
        roomLatencySocketProbeState.pending = false;
        roomLatencySocketProbeState.lastProbeTimedOutAt = Date.now();
        renderRoomLatencyPanel();
    }, ROOM_LATENCY_SOCKET_PROBE_TIMEOUT_MS);
    try {
        activeSocket.emit("latency_probe", {
            cts: startedAt
        }, function (response) {
            var finishedAt = Date.now();
            var serverReceivedAt = response && response.receivedAt ? Number(response.receivedAt) : null;
            var serverProcessedAt = response && response.processedAt ? Number(response.processedAt) : serverReceivedAt;
            finalizeRoomLatencySocketProbe({
                rttMs: Math.max(0, finishedAt - startedAt),
                loopLagMs: response && response.loopLagMs,
                loopP95LagMs: response && response.loopP95LagMs,
                loopMaxLagMs: response && response.loopMaxLagMs,
                serverProcessingMs:
                    serverReceivedAt != null && serverProcessedAt != null
                        ? Math.max(0, serverProcessedAt - serverReceivedAt)
                        : null
            });
        });
    } catch (error) {
        if (roomLatencySocketProbeState.timeoutTimerId) {
            clearTimeout(roomLatencySocketProbeState.timeoutTimerId);
            roomLatencySocketProbeState.timeoutTimerId = 0;
        }
        roomLatencySocketProbeState.pending = false;
        renderRoomLatencyPanel();
        return false;
    }
    renderRoomLatencyPanel();
    return true;
}

function attachRoomLatencySocketHooks() {
    var activeSocket = getActiveRoomLatencySocket();
    if (!activeSocket || roomLatencySocketProbeState.socketRef === activeSocket) {
        return false;
    }
    roomLatencySocketProbeState.socketRef = activeSocket;
    if (activeSocket.__roomLatencyProbeHooksAttached) {
        return true;
    }
    activeSocket.__roomLatencyProbeHooksAttached = true;
    activeSocket.on("pong", function (latencyMs) {
        recordRoomLatencySocketPong(latencyMs);
    });
    activeSocket.on("connect", function () {
        setTimeout(function () {
            runRoomLatencySocketProbe(true);
        }, 250);
        renderRoomLatencyPanel();
    });
    activeSocket.on("disconnect", function () {
        roomLatencySocketProbeState.pending = false;
        renderRoomLatencyPanel();
    });
    return true;
}

function startRoomLatencySocketProbeLoop() {
    if (!window.__roomMessageTraceEnabled) {
        return;
    }
    if (!roomLatencySocketProbeState.watcherTimerId) {
        roomLatencySocketProbeState.watcherTimerId = setInterval(function () {
            attachRoomLatencySocketHooks();
        }, 1200);
    }
    if (!roomLatencySocketProbeState.intervalTimerId) {
        roomLatencySocketProbeState.intervalTimerId = setInterval(function () {
            attachRoomLatencySocketHooks();
            runRoomLatencySocketProbe(false);
        }, ROOM_LATENCY_SOCKET_PROBE_INTERVAL_MS);
    }
    attachRoomLatencySocketHooks();
    setTimeout(function () {
        runRoomLatencySocketProbe(true);
    }, 900);
}

function buildRoomLatencySummarySnapshot() {
    var total = 0;
    var totalCount = 0;
    var max = 0;
    for (var i = 0; i < roomLatencyEntries.length; i++) {
        var summaryValue = computeRoomLatencySummaryValue(roomLatencyEntries[i]);
        if (summaryValue == null) {
            continue;
        }
        total += Number(summaryValue);
        totalCount += 1;
        if (summaryValue > max) {
            max = Number(summaryValue);
        }
    }
    return {
        lastRttMs: roomLatencyEntries.length ? computeRoomLatencySummaryValue(roomLatencyEntries[0]) : null,
        avgRttMs: totalCount ? Math.round(total / totalCount) : null,
        maxRttMs: totalCount ? max : null,
        entriesCount: roomLatencyEntries.length
    };
}

function buildRoomLatencyCopyText() {
    var summary = buildRoomLatencySummarySnapshot();
    var activeSocket = getActiveRoomLatencySocket();
    var lines = [
        "Room Msg Trace Export",
        "copied_at=" + new Date().toISOString(),
        "page_time=" + formatRoomLatencyClock(Date.now()),
        "socket_connected=" + (!!(activeSocket && activeSocket.connected)),
        "room_id=" + String(typeof myroom === "undefined" || myroom == null ? "" : myroom),
        "user_id=" + String(typeof myid === "undefined" || myid == null ? "" : myid),
        "server_log=" + String(window.__roomMsgLatencyServerLogPath || ""),
        "entries_count=" + String(summary.entriesCount || 0),
        "last_rtt=" + formatRoomLatencyPlainValue(summary.lastRttMs),
        "avg_rtt=" + formatRoomLatencyPlainValue(summary.avgRttMs),
        "max_rtt=" + formatRoomLatencyPlainValue(summary.maxRttMs),
        "",
        "Probe",
        "socket_pong_last=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.lastSocketPongMs),
        "socket_pong_avg=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.avgSocketPongMs),
        "socket_pong_max=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.maxSocketPongMs),
        "probe_rtt_last=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.lastProbeRttMs),
        "probe_rtt_avg=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.avgProbeRttMs),
        "probe_rtt_max=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.maxProbeRttMs),
        "loop_lag_last=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.lastLoopLagMs),
        "loop_lag_p95=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.lastLoopP95Ms),
        "loop_lag_max=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.lastLoopMaxMs),
        "probe_server_last=" + formatRoomLatencyPlainValue(roomLatencySocketProbeState.lastProbeServerMs),
        "probe_pending=" + String(!!roomLatencySocketProbeState.pending),
        "probe_last_at=" + String(roomLatencySocketProbeState.lastProbeAt ? new Date(roomLatencySocketProbeState.lastProbeAt).toISOString() : ""),
        "probe_last_timeout_at=" + String(roomLatencySocketProbeState.lastProbeTimedOutAt ? new Date(roomLatencySocketProbeState.lastProbeTimedOutAt).toISOString() : "")
    ];
    if (roomLatencyEntries.length) {
        lines.push("", "Messages");
    }
    roomLatencyEntries.forEach(function (entry, index) {
        lines.push(
            [
                "#" + (index + 1),
                "time=" + formatRoomLatencyClock(entry.clientSentAt || entry.receivedAt || entry.createdAt),
                "status=" + String(getRoomLatencyEntryStatus(entry).label),
                "msg=" + String(entry.msg || ""),
                "rtt=" + formatRoomLatencyPlainValue(entry.totalToRenderMs != null ? entry.totalToRenderMs : entry.totalMs),
                "upload=" + formatRoomLatencyPlainValue(entry.clientToServerMs),
                "server=" + formatRoomLatencyPlainValue(entry.serverProcessingMs),
                "download=" + formatRoomLatencyPlainValue(entry.serverToClientMs),
                "render=" + formatRoomLatencyPlainValue(entry.renderMs),
                "loop=" + formatRoomLatencyPlainValue(entry.eventLoopLagMs),
                "loop_p95=" + formatRoomLatencyPlainValue(entry.eventLoopP95LagMs),
                "loop_max=" + formatRoomLatencyPlainValue(entry.eventLoopMaxLagMs),
                "offset=" + formatRoomLatencyOffsetValue(entry.clockOffsetMs),
                "adjusted=" + String(!!entry.clockAdjusted),
                "clock_skew=" + String(!!entry.clockSkewDetected),
                "received_at=" + String(entry.receivedAt ? new Date(entry.receivedAt).toISOString() : ""),
                "rendered_at=" + String(entry.renderedAt ? new Date(entry.renderedAt).toISOString() : "")
            ].join(" | ")
        );
    });
    return lines.join("\n");
}

function setRoomLatencyCopyButtonState(label, resetDelayMs) {
    var button = $("#room-latency-copy");
    if (!button.length) {
        return;
    }
    button.text(label);
    if (button.data("resetTimerId")) {
        clearTimeout(button.data("resetTimerId"));
    }
    if (!resetDelayMs) {
        return;
    }
    var timerId = setTimeout(function () {
        button.text("Copy");
        button.removeData("resetTimerId");
    }, resetDelayMs);
    button.data("resetTimerId", timerId);
}

function copyRoomLatencyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
        try {
            var textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.setAttribute("readonly", "readonly");
            textArea.style.position = "fixed";
            textArea.style.top = "-1000px";
            textArea.style.left = "-1000px";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            var copied = document.execCommand("copy");
            document.body.removeChild(textArea);
            if (copied) {
                resolve(true);
                return;
            }
        } catch (error) {
            reject(error);
            return;
        }
        reject(new Error("Copy command failed"));
    });
}

function copyRoomLatencyPanelData() {
    var text = buildRoomLatencyCopyText();
    setRoomLatencyCopyButtonState("Copying...");
    copyRoomLatencyText(text).then(function () {
        setRoomLatencyCopyButtonState("Copied", 2200);
    }).catch(function () {
        setRoomLatencyCopyButtonState("Failed", 2600);
    });
}

function getRoomLatencyPanelCollapsed() {
    try {
        return window.localStorage && localStorage.getItem(ROOM_LATENCY_PANEL_COLLAPSED_STORAGE_KEY) === "1";
    } catch (e) { }
    return false;
}

function setRoomLatencyPanelCollapsed(collapsed) {
    var isCollapsed = !!collapsed;
    try {
        if (window.localStorage) {
            localStorage.setItem(ROOM_LATENCY_PANEL_COLLAPSED_STORAGE_KEY, isCollapsed ? "1" : "0");
        }
    } catch (e) { }
    $("#room-latency-panel").toggle(!isCollapsed);
    $("#room-latency-launcher").toggle(isCollapsed);
}

function ensureRoomLatencyPanel() {
    if (!window.__roomMessageTraceEnabled) {
        return false;
    }
    if (roomLatencyPanelInitialized && $("#room-latency-panel").length) {
        return true;
    }
    if (!window.jQuery || !document.body) {
        return false;
    }
    if (!$("#room-latency-style").length) {
        $("head").append(
            '<style id="room-latency-style">' +
            '#room-latency-launcher{position:fixed;left:12px;bottom:88px;z-index:10050;background:linear-gradient(135deg,#0d6efd,#18a0fb);color:#fff;border:none;border-radius:999px;padding:10px 14px;font-size:12px;font-weight:700;box-shadow:0 12px 28px rgba(7,32,64,.28);display:none;cursor:pointer;}' +
            '#room-latency-panel{position:fixed;left:12px;bottom:88px;width:360px;max-width:calc(100vw - 24px);max-height:56vh;z-index:10049;background:rgba(14,18,28,.96);color:#f3f7ff;border:1px solid rgba(255,255,255,.08);border-radius:18px;box-shadow:0 20px 48px rgba(4,12,24,.36);overflow:hidden;font-family:Tahoma,Arial,sans-serif;direction:ltr;}' +
            '#room-latency-panel *{box-sizing:border-box;}' +
            '.room-latency-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.08);background:linear-gradient(135deg,rgba(19,111,255,.18),rgba(36,204,167,.12));}' +
            '.room-latency-head-title{font-size:14px;font-weight:700;line-height:1.4;}' +
            '.room-latency-head-sub{font-size:11px;opacity:.72;margin-top:2px;}' +
            '.room-latency-head-actions{display:flex;gap:6px;}' +
            '.room-latency-head-actions button{border:none;border-radius:999px;padding:6px 10px;font-size:11px;font-weight:700;cursor:pointer;}' +
            '#room-latency-copy{background:#0d6efd;color:#fff;}' +
            '#room-latency-clear{background:#20324f;color:#fff;}' +
            '#room-latency-hide{background:#5e6b82;color:#fff;}' +
            '#room-latency-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:12px 14px 8px;}' +
            '.room-latency-chip{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:8px 10px;}' +
            '.room-latency-chip-label{font-size:10px;opacity:.64;text-transform:uppercase;letter-spacing:.04em;}' +
            '.room-latency-chip-value{font-size:15px;font-weight:700;margin-top:4px;}' +
            '#room-latency-probe{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:0 14px 10px;}' +
            '.room-latency-probe-chip{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:8px 10px;min-height:62px;}' +
            '.room-latency-probe-chip.pending{border-color:rgba(255,193,7,.3);}' +
            '#room-latency-list{padding:0 14px 12px;overflow:auto;max-height:calc(56vh - 235px);}' +
            '.room-latency-empty{padding:12px 0;color:rgba(243,247,255,.7);font-size:12px;}' +
            '.room-latency-row{padding:10px 0;border-top:1px solid rgba(255,255,255,.06);}' +
            '.room-latency-row:first-child{border-top:none;}' +
            '.room-latency-row-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;}' +
            '.room-latency-state{display:inline-flex;align-items:center;border-radius:999px;padding:4px 8px;font-size:10px;font-weight:700;}' +
            '.room-latency-state.pending{background:rgba(255,193,7,.16);color:#ffd86b;}' +
            '.room-latency-state.done{background:rgba(25,135,84,.16);color:#71f1b2;}' +
            '.room-latency-state.skew{background:rgba(220,53,69,.16);color:#ff9cad;}' +
            '.room-latency-msg{margin-top:7px;font-size:12px;line-height:1.6;color:#fff;word-break:break-word;}' +
            '.room-latency-note{margin-top:7px;font-size:11px;color:rgba(243,247,255,.7);line-height:1.5;}' +
            '.room-latency-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px;}' +
            '.room-latency-metric{background:rgba(255,255,255,.04);border-radius:10px;padding:7px 6px;min-height:54px;}' +
            '.room-latency-metric-label{font-size:9px;opacity:.62;text-transform:uppercase;}' +
            '.room-latency-metric-value{font-size:12px;font-weight:700;margin-top:5px;}' +
            '.room-latency-foot{padding:10px 14px 14px;border-top:1px solid rgba(255,255,255,.06);font-size:11px;color:rgba(243,247,255,.68);}' +
            '</style>'
        );
    }
    if (!$("#room-latency-launcher").length) {
        $("body").append('<button id="room-latency-launcher" type="button">Trace</button>');
    }
    if (!$("#room-latency-panel").length) {
        $("body").append(
            '<div id="room-latency-panel">' +
            '<div class="room-latency-head">' +
            '<div><div class="room-latency-head-title">Room Msg Trace</div><div class="room-latency-head-sub">client -> server -> ui render + socket probe</div></div>' +
            '<div class="room-latency-head-actions">' +
            '<button id="room-latency-copy" type="button">Copy</button>' +
            '<button id="room-latency-clear" type="button">Clear</button>' +
            '<button id="room-latency-hide" type="button">Hide</button>' +
            '</div>' +
            '</div>' +
            '<div id="room-latency-summary"></div>' +
            '<div id="room-latency-probe"></div>' +
            '<div id="room-latency-list"></div>' +
            '<div class="room-latency-foot">server log: ' + escapeRoomLatencyHtml(window.__roomMsgLatencyServerLogPath || "") + '</div>' +
            '</div>'
        );
    }
    $("#room-latency-launcher").off("click").on("click", function () {
        setRoomLatencyPanelCollapsed(false);
    });
    $("#room-latency-copy").off("click").on("click", function () {
        copyRoomLatencyPanelData();
    });
    $("#room-latency-hide").off("click").on("click", function () {
        setRoomLatencyPanelCollapsed(true);
    });
    $("#room-latency-clear").off("click").on("click", function () {
        clearRoomLatencyEntries();
    });
    roomLatencyPanelInitialized = true;
    setRoomLatencyPanelCollapsed(getRoomLatencyPanelCollapsed());
    return true;
}

function getRoomLatencyEntryStatus(entry) {
    if (!entry) {
        return {
            className: "pending",
            label: "pending"
        };
    }
    if (entry.clockSkewDetected) {
        return {
            className: "skew",
            label: "clock skew"
        };
    }
    if (entry.status === "rendered") {
        return {
            className: "done",
            label: entry.clockAdjusted ? "estimated" : "rendered"
        };
    }
    return {
        className: "pending",
        label: entry.clockAdjusted ? "estimating" : "received"
    };
}

function ensureRoomLatencyEntry(cid) {
    if (!cid) {
        return null;
    }
    var entry = roomLatencyEntryByCid[cid];
    if (entry) {
        return entry;
    }
    entry = {
        cid: cid,
        status: "pending",
        createdAt: Date.now()
    };
    roomLatencyEntryByCid[cid] = entry;
    roomLatencyEntries.unshift(entry);
    if (roomLatencyEntries.length > ROOM_LATENCY_HISTORY_LIMIT) {
        var removed = roomLatencyEntries.pop();
        if (removed && removed.cid) {
            delete roomLatencyEntryByCid[removed.cid];
        }
    }
    return entry;
}

function computeRoomLatencySummaryValue(entry) {
    if (!entry) {
        return null;
    }
    if (entry.totalToRenderMs != null) {
        return entry.totalToRenderMs;
    }
    return entry.totalMs;
}

function getRoomLatencyMetricLabels(entry) {
    var adjusted = !!(entry && entry.clockAdjusted);
    return {
        total: "RTT",
        upload: adjusted ? "Up Est." : "Upload",
        server: "Server",
        download: adjusted ? "Down Est." : "Download",
        render: "Render",
        offset: "Offset",
        loop: "Loop"
    };
}

// --- RAF-throttled render to coalesce multiple calls into a single paint ---
var _roomLatencyPanelRafId = 0;

function renderRoomLatencyPanel() {
    if (!window.__roomMessageTraceEnabled) {
        return false;
    }
    if (_roomLatencyPanelRafId) {
        return; // already scheduled
    }
    _roomLatencyPanelRafId = requestAnimationFrame(function () {
        _roomLatencyPanelRafId = 0;
        _renderRoomLatencyPanelNow();
    });
}

function _renderRoomLatencyPanelNow() {
    if (!window.__roomMessageTraceEnabled) {
        return false;
    }
    if (!ensureRoomLatencyPanel()) {
        return;
    }
    var entries = roomLatencyEntries.slice(0, ROOM_LATENCY_PANEL_MAX_ROWS);
    var total = 0;
    var totalCount = 0;
    var max = 0;
    for (var i = 0; i < roomLatencyEntries.length; i++) {
        var summaryValue = computeRoomLatencySummaryValue(roomLatencyEntries[i]);
        if (summaryValue == null) {
            continue;
        }
        total += Number(summaryValue);
        totalCount += 1;
        if (summaryValue > max) {
            max = Number(summaryValue);
        }
    }
    var avg = totalCount ? Math.round(total / totalCount) : null;
    var last = entries.length ? computeRoomLatencySummaryValue(entries[0]) : null;
    $("#room-latency-summary").html(
        '<div class="room-latency-chip"><div class="room-latency-chip-label">Last RTT</div><div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(last)) + '</div></div>' +
        '<div class="room-latency-chip"><div class="room-latency-chip-label">Avg RTT</div><div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(avg)) + '</div></div>' +
        '<div class="room-latency-chip"><div class="room-latency-chip-label">Max RTT</div><div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(max || null)) + '</div></div>'
    );
    $("#room-latency-probe").html(
        '<div class="room-latency-probe-chip ' + (roomLatencySocketProbeState.pending ? 'pending' : '') + '">' +
        '<div class="room-latency-chip-label">Socket Pong</div>' +
        '<div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.lastSocketPongMs)) + '</div>' +
        '<div class="room-latency-note">avg ' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.avgSocketPongMs)) + '</div>' +
        '</div>' +
        '<div class="room-latency-probe-chip ' + (roomLatencySocketProbeState.pending ? 'pending' : '') + '">' +
        '<div class="room-latency-chip-label">Probe RTT</div>' +
        '<div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.lastProbeRttMs)) + '</div>' +
        '<div class="room-latency-note">' + (roomLatencySocketProbeState.pending ? 'probing...' : 'avg ' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.avgProbeRttMs))) + '</div>' +
        '</div>' +
        '<div class="room-latency-probe-chip">' +
        '<div class="room-latency-chip-label">Loop Lag</div>' +
        '<div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.lastLoopLagMs)) + '</div>' +
        '<div class="room-latency-note">p95 ' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.lastLoopP95Ms)) + '</div>' +
        '</div>' +
        '<div class="room-latency-probe-chip">' +
        '<div class="room-latency-chip-label">Loop Max</div>' +
        '<div class="room-latency-chip-value">' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.lastLoopMaxMs)) + '</div>' +
        '<div class="room-latency-note">server ' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(roomLatencySocketProbeState.lastProbeServerMs)) + '</div>' +
        '</div>'
    );
    if (!entries.length) {
        $("#room-latency-list").html('<div class="room-latency-empty">No measurements yet.</div>');
        return;
    }
    $("#room-latency-list").html(entries.map(function (entry) {
        var status = getRoomLatencyEntryStatus(entry);
        var labels = getRoomLatencyMetricLabels(entry);
        var totalValue = entry.totalToRenderMs != null ? entry.totalToRenderMs : entry.totalMs;
        var note = entry.clockAdjusted && !entry.clockSkewDetected
            ? '<div class="room-latency-note">Upload/Download are estimated after clock offset correction.</div>'
            : '';
        return (
            '<div class="room-latency-row">' +
            '<div class="room-latency-row-head">' +
            '<span>' + escapeRoomLatencyHtml(formatRoomLatencyClock(entry.clientSentAt || entry.receivedAt || entry.createdAt)) + '</span>' +
            '<span class="room-latency-state ' + escapeRoomLatencyHtml(status.className) + '">' + escapeRoomLatencyHtml(status.label) + '</span>' +
            '</div>' +
            '<div class="room-latency-msg">' + escapeRoomLatencyHtml(entry.msg || "(empty)") + '</div>' +
            note +
            '<div class="room-latency-metrics">' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.total) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(totalValue)) + '</div></div>' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.upload) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(entry.clientToServerMs)) + '</div></div>' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.server) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(entry.serverProcessingMs)) + '</div></div>' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.download) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(entry.serverToClientMs)) + '</div></div>' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.render) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyValue(entry.renderMs)) + '</div></div>' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.loop) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyCompactValue(entry.eventLoopLagMs)) + '</div></div>' +
            '<div class="room-latency-metric"><div class="room-latency-metric-label">' + escapeRoomLatencyHtml(labels.offset) + '</div><div class="room-latency-metric-value">' + escapeRoomLatencyHtml(formatRoomLatencyOffsetValue(entry.clockOffsetMs)) + '</div></div>' +
            '</div>' +
            '</div>'
        );
    }).join(""));
}

function clearRoomLatencyEntries() {
    roomLatencyEntries.length = 0;
    roomLatencyEntryByCid = Object.create(null);
    window.__roomMsgLatencyEntries = roomLatencyEntries;
    if (window.__roomMessageTraceEnabled) {
        renderRoomLatencyPanel();
    }
}

function recordRoomMessageLatencyReceived(cid, result, item, data) {
    var entry = ensureRoomLatencyEntry(cid);
    if (!entry) {
        return null;
    }
    entry.msg = normalizeLatencyTrackedMessage((item && (item.displayMsg || item.rawMsg)) || (data && data.msg) || entry.msg);
    entry.clientSentAt = result && result.clientSentAt ? Number(result.clientSentAt) : (item && item.sentAt) || entry.clientSentAt || Date.now();
    entry.serverReceivedAt = data && data._srt ? Number(data._srt) : entry.serverReceivedAt;
    entry.serverStamp = result && result.serverStamp ? Number(result.serverStamp) : entry.serverStamp;
    entry.receivedAt = result && result.receivedAt ? Number(result.receivedAt) : Date.now();
    entry.totalMs = result && result.totalMs != null ? Number(result.totalMs) : entry.totalMs;
    entry.clientToServerMs = result && result.clientToServerMs != null ? Number(result.clientToServerMs) : entry.clientToServerMs;
    entry.serverProcessingMs = result && result.serverProcessingMs != null ? Number(result.serverProcessingMs) : entry.serverProcessingMs;
    entry.serverToClientMs = result && result.serverToClientMs != null ? Number(result.serverToClientMs) : entry.serverToClientMs;
    entry.eventLoopLagMs = data && data._ell != null ? Number(data._ell) : entry.eventLoopLagMs;
    entry.eventLoopAvgLagMs = data && data._ela != null ? Number(data._ela) : entry.eventLoopAvgLagMs;
    entry.eventLoopMaxLagMs = data && data._elx != null ? Number(data._elx) : entry.eventLoopMaxLagMs;
    entry.eventLoopP95LagMs = data && data._elp != null ? Number(data._elp) : entry.eventLoopP95LagMs;
    entry.clockAdjusted = !!(result && result.clockAdjusted);
    entry.clockOffsetMs = result && result.clockOffsetMs != null ? Number(result.clockOffsetMs) : entry.clockOffsetMs;
    entry.clockSkewDetected = !!(result && result.clockSkewDetected);
    entry.status = "received";
    window.__lastRoomMsgLatencyEntry = entry;
    renderRoomLatencyPanel();
    return entry;
}

function noteRoomMessageRenderComplete(cid, meta) {
    if (!window.__roomMessageTraceEnabled) {
        return null;
    }
    var entry = ensureRoomLatencyEntry(cid);
    if (!entry) {
        return null;
    }
    var renderedAt = meta && meta.renderedAt ? Number(meta.renderedAt) : Date.now();
    var renderStartedAt = meta && meta.renderStartedAt ? Number(meta.renderStartedAt) : (entry.receivedAt || renderedAt);
    entry.renderStartedAt = renderStartedAt;
    entry.renderedAt = renderedAt;
    entry.renderMs = Math.max(0, Math.round(renderedAt - renderStartedAt));
    entry.receiveToRenderMs = entry.receivedAt ? Math.max(0, Math.round(renderedAt - entry.receivedAt)) : null;
    entry.totalToRenderMs = entry.clientSentAt ? Math.max(0, Math.round(renderedAt - entry.clientSentAt)) : entry.totalMs;
    entry.status = "rendered";
    entry.hadPendingLocalEcho = !!(meta && meta.hadPendingLocalEcho);
    window.__lastRoomMsgLatencyEntry = entry;
    renderRoomLatencyPanel();
    if (window.__roomMsgLatencyDebugEnabled && window.console && console.log) {
        console.log("[ROOM-MSG-RENDER]", entry);
    }
    return entry;
}

function scheduleRoomMessageSend(callback) {
    if (typeof callback !== "function") {
        return;
    }
    if (window.requestAnimationFrame) {
        window.requestAnimationFrame(callback);
        return;
    }
    setTimeout(callback, 50);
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
    } catch (e) { }
    try {
        event.stopPropagation();
    } catch (e2) { }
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
    var serverReceiveStamp = data && data._srt ? Number(data._srt) : null;
    var serverStamp = data && data._sts ? Number(data._sts) : serverReceiveStamp;
    var clientStamp = data && data._cts ? Number(data._cts) : sentAt;
    var result = {
        totalMs: total,
        clientToServerMs: null,
        serverProcessingMs: null,
        serverToClientMs: null,
        serverReceiveStamp: serverReceiveStamp,
        serverStamp: serverStamp,
        clientStamp: clientStamp,
        clientSentAt: sentAt,
        receivedAt: now,
        eventLoopLagMs: data && data._ell != null ? Number(data._ell) : null,
        eventLoopP95LagMs: data && data._elp != null ? Number(data._elp) : null,
        clockAdjusted: false,
        clockOffsetMs: null,
        clockSkewDetected: false
    };

    if (!serverStamp || !clientStamp) {
        return result;
    }

    if (serverReceiveStamp) {
        var serverProcessing = serverStamp - serverReceiveStamp;
        var estimatedOffset = ((serverReceiveStamp - clientStamp) + (serverStamp - now)) / 2;
        var clientToServer = serverReceiveStamp - clientStamp - estimatedOffset;
        var serverTransit = now - serverStamp + estimatedOffset;
        var invalidNtpBreakdown =
            serverProcessing < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
            clientToServer < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
            serverTransit < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
            clientToServer + serverProcessing + serverTransit > total + ROOM_LATENCY_COMPONENT_TOLERANCE_MS;

        result.clockOffsetMs = Math.round(estimatedOffset);
        result.clockAdjusted = Math.abs(estimatedOffset) > ROOM_LATENCY_COMPONENT_TOLERANCE_MS;
        if (invalidNtpBreakdown) {
            result.clockSkewDetected = true;
            return result;
        }
        result.clientToServerMs = Math.max(0, Math.round(clientToServer));
        result.serverToClientMs = Math.max(0, Math.round(serverTransit));
        result.serverProcessingMs = Math.max(0, Math.round(serverProcessing));
        return result;
    }

    var fallbackOffset = serverStamp - (clientStamp + total / 2);
    var adjustedServerStamp = serverStamp - fallbackOffset;
    var serverTransitFallback = now - adjustedServerStamp;
    var clientToServerFallback = total - serverTransitFallback;
    result.clockOffsetMs = Math.round(fallbackOffset);
    result.clockAdjusted = Math.abs(fallbackOffset) > ROOM_LATENCY_COMPONENT_TOLERANCE_MS;
    if (
        clientToServerFallback < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS ||
        serverTransitFallback < -ROOM_LATENCY_COMPONENT_TOLERANCE_MS
    ) {
        result.clockSkewDetected = true;
        return result;
    }
    result.clientToServerMs = Math.max(0, Math.round(clientToServerFallback));
    result.serverToClientMs = Math.max(0, Math.round(serverTransitFallback));
    result.serverProcessingMs = 0;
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
    if (!window.__roomMessageTraceEnabled) {
        return {
            _cid: cid
        };
    }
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

function decoratePendingRoomLocalEcho(rendered, cid, pendingData) {
    if (!rendered || !rendered.length) {
        return;
    }
    rendered.addClass("room-local-pending").attr("data-cid", cid);
    rendered.find(".u-msg").prepend('<span class="room-local-pending-note" style="display:none;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="بانتظار تأكيد السيرفر"></i></span>');
    var shouldReserveDeleteAction = !!power.delmsg;
    var shouldReserveReplyAction = !pendingData || !pendingData.reply;
    if (shouldReserveDeleteAction || shouldReserveReplyAction) {
        var bubbleActionsWrap = rendered.find(".room-msg-inline-actions").first();
        if (bubbleActionsWrap.length) {
            if (shouldReserveDeleteAction && !rendered.find(".room-local-delete-placeholder").length) {
                bubbleActionsWrap.append('<span title="بانتظار تأكيد الإرسال" aria-label="بانتظار تأكيد الإرسال" class="room-msg-inline-action room-msg-inline-action-delete room-local-delete-placeholder fa fa-times" style="opacity:.38;pointer-events:none;"></span>');
            }
            if (shouldReserveReplyAction && !rendered.find(".room-local-reply-placeholder").length) {
                bubbleActionsWrap.append('<span title="بانتظار تأكيد الإرسال" aria-label="بانتظار تأكيد الإرسال" class="room-msg-inline-action room-msg-inline-action-reply room-local-reply-placeholder fa fa-reply" style="opacity:.38;pointer-events:none;"></span>');
            }
            return;
        }
        var actionsRow = rendered.children(".room-message-actions-row").first();
        if (!actionsRow.length) {
            actionsRow = $('<div class="room-message-actions-row"></div>');
            rendered.addClass("room-message-has-actions").append(actionsRow);
        }
        function appendPendingAction(type, iconClass, markerClass) {
            if (rendered.find("." + markerClass).length) {
                return;
            }
            actionsRow.append(
                '<span title="بانتظار تأكيد الإرسال" aria-label="بانتظار تأكيد الإرسال" ' +
                'class="btn minix btn-primary fa ' + iconClass + ' fr room-message-action-button room-message-action-' + type + ' ' + markerClass + '" ' +
                'style="opacity:.38;pointer-events:none;"></span>'
            );
        }
        if (shouldReserveDeleteAction) {
            appendPendingAction("delete", "fa-times", "room-local-delete-placeholder");
        }
        if (shouldReserveReplyAction) {
            appendPendingAction("reply", "fa-reply", "room-local-reply-placeholder");
        }
    }
}

function buildPendingRoomLocalEchoData(msg, traceMeta) {
    var me = typeof getuser === "function" ? getuser(myid) : null;
    return {
        _cid: traceMeta._cid,
        _cts: traceMeta._cts,
        pendingLocalEcho: true,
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
    var pendingData = buildPendingRoomLocalEchoData(msg, traceMeta);
    var rendered = AddMsg("#d2", pendingData);
    decoratePendingRoomLocalEcho(rendered, traceMeta._cid, pendingData);
    if (typeof forceRoomFeedToLatestReliable === "function") {
        forceRoomFeedToLatestReliable($("#d2"), {
            messageEl: rendered
        });
    } else if (typeof scrollRoomFeedToLatest === "function") {
        scrollRoomFeedToLatest($("#d2"), {
            force: true,
            immediate: true
        });
    }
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
    if (!window.__roomMessageTraceEnabled) {
        return {
            cid: resolved.cid,
            latency: null,
            entry: null
        };
    }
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
    var entry = recordRoomMessageLatencyReceived(resolved.cid, result, resolved.item, data);
    logRoomMessageLatency(result);
    return {
        cid: resolved.cid,
        latency: result,
        entry: entry
    };
}

function Tsend() {
    var m = readAndResetRoomMessageInputValue().split("\n").join("");
    if (m == "%0A" || m == "%0a" || m == "" || m == "\n") {
        return;
    }
    var rawOutgoingMsg = toEnglishDigits(m);
    var displayOutgoingMsg = expandRoomShortcutMessageForClient(rawOutgoingMsg);
    var outgoingPayload = {
        msg: rawOutgoingMsg,
        reply: isreplydone
    };
    var shouldOptimisticEcho = shouldUseOptimisticRoomEcho(myroom);
    var traceMeta = (window.__roomMessageTraceEnabled || shouldOptimisticEcho)
        ? createRoomMessageTraceMeta(rawOutgoingMsg, displayOutgoingMsg)
        : null;
    if (traceMeta && traceMeta._cid) {
        outgoingPayload._cid = traceMeta._cid;
    }
    if (traceMeta && traceMeta._cts) {
        outgoingPayload._cts = traceMeta._cts;
    }
    if (shouldOptimisticEcho && traceMeta) {
        renderPendingRoomLocalEcho(displayOutgoingMsg, traceMeta);
        scheduleRoomMessageSend(function () {
            send("msg", outgoingPayload);
        });
    } else {
        send("msg", outgoingPayload);
        if (typeof forceRoomFeedToLatestReliable === "function") {
            forceRoomFeedToLatestReliable($("#d2"));
        } else if (typeof scrollRoomFeedToLatest === "function") {
            scrollRoomFeedToLatest($("#d2"), {
                force: true,
                immediate: true
            });
        }
    }
    norpl();
}

function closeRoomComposerMenu() {
    var menu = $(".room-composer-menu");
    menu.removeClass("is-open");
    menu.find(".room-composer-menu__panel").hide();
    menu.find(".room-composer-menu__toggle").attr("aria-expanded", "false");
}

function toggleRoomComposerMenu() {
    var menu = $(".room-composer-menu");
    if (!menu.length) {
        return false;
    }
    if (menu.hasClass("is-open")) {
        closeRoomComposerMenu();
        return false;
    }
    closeRoomComposerMenu();
    menu.addClass("is-open");
    menu.find(".room-composer-menu__panel").show();
    menu.find(".room-composer-menu__toggle").attr("aria-expanded", "true");
    return false;
}

function ensureRoomComposerCarromShortcut() {
    var menu = $(".room-composer-menu");
    if (!menu.length) {
        return;
    }
    var panel = menu.find(".room-composer-menu__panel");
    if (!panel.length || panel.find(".room-composer-menu__item--carrom").length) {
        return;
    }
    panel.append(
        '<button type="button" onclick="closeRoomComposerMenu(); openCarromModal(); return false;" class="room-composer-menu__item room-composer-menu__item--carrom">' +
        '<span>لعبة الكيرم</span>' +
        '<i class="fa fa-circle-o"></i>' +
        '</button>'
    );
}

function getRoomUploadProgressRoot() {
    return $("#roomUploadProgress");
}

function setRoomMessageInputValue(value) {
    var inputEl = getRoomMessageInputElement();
    if (!inputEl) {
        return;
    }
    inputEl.value = String(value || "");
    try {
        inputEl.focus();
    } catch (e) { }
}

function readRoomMessageInputValue() {
    var inputEl = getRoomMessageInputElement();
    return inputEl ? String(inputEl.value || "") : "";
}

function normalizeRoomComposerLink(link) {
    var safeLink = String(link || "").trim();
    if (!safeLink) {
        return "";
    }
    if (/^https?:\/\//i.test(safeLink)) {
        return safeLink;
    }
    if (/^(sendfile|uploads)\//i.test(safeLink)) {
        try {
            return window.location.origin.replace(/\/+$/, "") + "/" + safeLink.replace(/^\/+/, "");
        } catch (e) {
            return "/" + safeLink.replace(/^\/+/, "");
        }
    }
    if (/^\//.test(safeLink)) {
        try {
            return window.location.origin.replace(/\/+$/, "") + safeLink;
        } catch (e2) {
            return safeLink;
        }
    }
    return safeLink;
}

function buildRoomComposerLinkedMessage(messageText, link) {
    var safeMessage = String(messageText || "").trim();
    var safeLink = normalizeRoomComposerLink(link);
    if (!safeLink) {
        return safeMessage;
    }
    return (safeMessage ? safeMessage + " " : "") + safeLink;
}

function dispatchRoomComposerMessage(messageText, link) {
    var outgoingMsg = buildRoomComposerLinkedMessage(messageText, link);
    if (outgoingMsg == "%0A" || outgoingMsg == "%0a" || outgoingMsg == "" || outgoingMsg == "\n") {
        return;
    }
    var payload = {
        msg: toEnglishDigits(outgoingMsg),
        reply: isreplydone
    };
    var shouldOptimisticEcho = shouldUseOptimisticRoomEcho(myroom);
    var traceMeta = (window.__roomMessageTraceEnabled || shouldOptimisticEcho)
        ? createRoomMessageTraceMeta(outgoingMsg, outgoingMsg)
        : null;
    if (traceMeta && traceMeta._cid) {
        payload._cid = traceMeta._cid;
    }
    if (traceMeta && traceMeta._cts) {
        payload._cts = traceMeta._cts;
    }
    if (shouldOptimisticEcho && traceMeta) {
        renderPendingRoomLocalEcho(outgoingMsg, traceMeta);
        scheduleRoomMessageSend(function () {
            send("msg", payload);
        });
    } else {
        send("msg", payload);
    }
    norpl();
}

function updateRoomUploadProgress(percent, labelText) {
    var progress = getRoomUploadProgressRoot();
    if (!progress.length) {
        return;
    }
    var safePercent = Math.max(0, Math.min(100, parseInt(percent, 10) || 0));
    progress.addClass("is-active").show();
    progress.find(".wall-upload-progress__name").text(labelText || "جاري رفع الملف...");
    progress.find(".wall-upload-progress__fill").css("width", safePercent + "%");
    progress.find(".wall-upload-progress__value").text(safePercent + "%");
}

function resetRoomUploadProgress() {
    var progress = getRoomUploadProgressRoot();
    if (!progress.length) {
        return;
    }
    progress.removeClass("is-active").hide();
    progress.find(".wall-upload-progress__name").text("جاري رفع الملف...");
    progress.find(".wall-upload-progress__fill").css("width", "0%");
    progress.find(".wall-upload-progress__value").text("0%");
    progress.find(".wall-upload-progress__cancel").off("click");
}

function uploadRoomComposerBlob(blob, options) {
    var deferred = $.Deferred();
    var opts = options || {};
    var extension = String(opts.extension || "").replace(/^\./, "").toLowerCase();
    var fileName = String(opts.fileName || "");
    var labelText = String(opts.labelText || "جاري رفع الملف...");
    if (!extension) {
        if (blob && blob.name && String(blob.name).indexOf(".") !== -1) {
            extension = String(blob.name).split(".").pop().toLowerCase();
        } else {
            var mimeType = String((opts.mimeType || (blob && blob.type) || "")).toLowerCase();
            if (mimeType.indexOf("mp4") !== -1 || mimeType.indexOf("m4a") !== -1) {
                extension = "m4a";
            } else if (mimeType.indexOf("ogg") !== -1) {
                extension = "ogg";
            } else if (mimeType.indexOf("webm") !== -1) {
                extension = "webm";
            } else if (mimeType.indexOf("png") !== -1) {
                extension = "png";
            } else if (mimeType.indexOf("jpeg") !== -1 || mimeType.indexOf("jpg") !== -1) {
                extension = "jpg";
            } else if (mimeType.indexOf("gif") !== -1) {
                extension = "gif";
            } else if (mimeType.indexOf("video") !== -1) {
                extension = "mp4";
            } else if (mimeType.indexOf("audio") !== -1) {
                extension = "webm";
            } else {
                extension = "bin";
            }
        }
    }
    if (!fileName) {
        fileName = "room-upload-" + Date.now() + "." + extension;
    }
    var formData = new FormData();
    formData.append("photo", blob, fileName);
    var request = $.ajax({
        xhr: function () {
            var xhr = new window.XMLHttpRequest();
            xhr.upload.addEventListener("progress", function (evt) {
                if (evt.lengthComputable) {
                    updateRoomUploadProgress(parseInt((evt.loaded / evt.total) * 100, 10), labelText);
                }
            }, false);
            return xhr;
        },
        timeout: 0,
        url: "upload?secid=u&token=" + token + "&fn=" + extension,
        type: "POST",
        data: formData,
        cache: false,
        processData: false,
        contentType: false,
        success: function (data) {
            resetRoomUploadProgress();
            deferred.resolve(data);
        },
        error: function () {
            resetRoomUploadProgress();
            deferred.reject();
        }
    });
    getRoomUploadProgressRoot().find(".wall-upload-progress__cancel").off("click").on("click", function () {
        try {
            request.abort();
        } catch (e) { }
        resetRoomUploadProgress();
        deferred.reject();
    });
    updateRoomUploadProgress(0, labelText);
    return deferred.promise();
}

function openRoomComposerFilePicker() {
    closeRoomComposerMenu();
    var picker = $("<input type='file' accept='image/*, video/*, audio/*' style='display:none;' />");
    $("body").append(picker);
    picker.on("change", function () {
        var file = picker.prop("files") && picker.prop("files")[0];
        var messageText = readRoomMessageInputValue();
        if (!file) {
            picker.remove();
            return;
        }
        uploadRoomComposerBlob(file, {
            fileName: file.name || "",
            mimeType: file.type || "",
            labelText: "جاري رفع الوسائط إلى الغرفة..."
        }).done(function (link) {
            setRoomMessageInputValue("");
            dispatchRoomComposerMessage(messageText, link);
        }).always(function () {
            picker.remove();
        });
    });
    picker.trigger("click");
}

var roomVoiceRecorderState = {
    stream: null,
    recorder: null,
    chunks: [],
    startedAt: 0,
    timerId: null,
    mimeType: "",
    active: false
};

function getRoomVoiceRecorderRoot() {
    return $("#roomVoiceRecorder");
}

function formatRoomVoiceRecorderDuration(ms) {
    var totalSeconds = Math.max(0, Math.floor((parseInt(ms, 10) || 0) / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

function updateRoomVoiceRecorderClock() {
    var root = getRoomVoiceRecorderRoot();
    if (!root.length) {
        return;
    }
    root.find(".wall-voice-recorder__time").text(formatRoomVoiceRecorderDuration(Date.now() - (roomVoiceRecorderState.startedAt || Date.now())));
}

function stopRoomVoiceRecorderStream() {
    if (roomVoiceRecorderState.stream) {
        try {
            roomVoiceRecorderState.stream.getTracks().forEach(function (track) {
                track.stop();
            });
        } catch (e) { }
    }
    roomVoiceRecorderState.stream = null;
}

function resetRoomVoiceRecorderUi() {
    clearInterval(roomVoiceRecorderState.timerId);
    roomVoiceRecorderState.timerId = null;
    roomVoiceRecorderState.startedAt = 0;
    roomVoiceRecorderState.active = false;
    $("#room > .tablebox.footer").removeClass("room-voice-recording");
    getRoomVoiceRecorderRoot().find(".wall-voice-recorder__time").text("0:00");
}

function cancelRoomVoiceRecorder() {
    try {
        if (roomVoiceRecorderState.recorder && roomVoiceRecorderState.recorder.state !== "inactive") {
            roomVoiceRecorderState.recorder.onstop = null;
            roomVoiceRecorderState.recorder.stop();
        }
    } catch (e) { }
    roomVoiceRecorderState.recorder = null;
    roomVoiceRecorderState.chunks = [];
    stopRoomVoiceRecorderStream();
    resetRoomVoiceRecorderUi();
}

function resolveRoomVoiceMimeType() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
        return "";
    }
    var candidates = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg;codecs=opus"
    ];
    for (var i = 0; i < candidates.length; i++) {
        if (MediaRecorder.isTypeSupported(candidates[i])) {
            return candidates[i];
        }
    }
    return "";
}

function finishRoomVoiceRecorderAndSend() {
    if (!roomVoiceRecorderState.recorder || roomVoiceRecorderState.recorder.state === "inactive") {
        return;
    }
    var typedMessage = readRoomMessageInputValue();
    var recorder = roomVoiceRecorderState.recorder;
    recorder.onstop = function () {
        var blob = new Blob(roomVoiceRecorderState.chunks, {
            type: roomVoiceRecorderState.mimeType || "audio/webm"
        });
        roomVoiceRecorderState.recorder = null;
        roomVoiceRecorderState.chunks = [];
        stopRoomVoiceRecorderStream();
        resetRoomVoiceRecorderUi();
        uploadRoomComposerBlob(blob, {
            fileName: "room-voice-" + Date.now() + ".webm",
            mimeType: roomVoiceRecorderState.mimeType,
            labelText: "جاري رفع التسجيل الصوتي..."
        }).done(function (link) {
            setRoomMessageInputValue("");
            dispatchRoomComposerMessage(typedMessage, link);
        }).fail(function () { });
    };
    try {
        recorder.stop();
    } catch (e) {
        cancelRoomVoiceRecorder();
    }
}

function startRoomVoiceRecorder() {
    closeRoomComposerMenu();
    if (roomVoiceRecorderState.active) {
        return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function" || typeof MediaRecorder === "undefined") {
        alert("التسجيل الصوتي غير مدعوم في هذا المتصفح");
        return;
    }
    navigator.mediaDevices.getUserMedia({
        audio: true
    }).then(function (stream) {
        var mimeType = resolveRoomVoiceMimeType();
        var recorder = mimeType ? new MediaRecorder(stream, {
            mimeType: mimeType
        }) : new MediaRecorder(stream);
        roomVoiceRecorderState.stream = stream;
        roomVoiceRecorderState.recorder = recorder;
        roomVoiceRecorderState.chunks = [];
        roomVoiceRecorderState.mimeType = mimeType || recorder.mimeType || "audio/webm";
        roomVoiceRecorderState.startedAt = Date.now();
        roomVoiceRecorderState.active = true;
        $("#room > .tablebox.footer").addClass("room-voice-recording");
        updateRoomVoiceRecorderClock();
        clearInterval(roomVoiceRecorderState.timerId);
        roomVoiceRecorderState.timerId = setInterval(updateRoomVoiceRecorderClock, 250);
        recorder.ondataavailable = function (evt) {
            if (evt.data && evt.data.size > 0) {
                roomVoiceRecorderState.chunks.push(evt.data);
            }
        };
        recorder.onstop = function () {
            stopRoomVoiceRecorderStream();
        };
        recorder.start();
    }).catch(function () {
        alert("تعذر الوصول إلى الميكروفون");
        cancelRoomVoiceRecorder();
    });
}

window.removePendingRoomLocalEcho = removePendingRoomLocalEcho;
window.finalizePendingRoomLocalEcho = finalizePendingRoomLocalEcho;
window.hasRenderedPendingRoomLocalEcho = hasRenderedPendingRoomLocalEcho;
window.noteRoomMessageRenderComplete = noteRoomMessageRenderComplete;
window.__noteRoomMessageAckDeferredLoader = noteRoomMessageAck;
window.__noteRoomMessageRenderCompleteDeferredLoader = noteRoomMessageRenderComplete;
window.__TsendDeferredLoader = Tsend;
window.triggerRoomSendFromUi = triggerRoomSendFromUi;
window.dispatchRoomComposerMessage = dispatchRoomComposerMessage;
window.toggleRoomComposerMenu = toggleRoomComposerMenu;
window.closeRoomComposerMenu = closeRoomComposerMenu;
window.openRoomComposerFilePicker = openRoomComposerFilePicker;
window.startRoomVoiceRecorder = startRoomVoiceRecorder;
window.cancelRoomVoiceRecorder = cancelRoomVoiceRecorder;
window.finishRoomVoiceRecorderAndSend = finishRoomVoiceRecorderAndSend;
window.__appSendRoomReady = true;
$(function () {
    ensureRoomComposerCarromShortcut();
    if (!window.__roomMessageTraceEnabled) {
        $("#room-latency-panel").remove();
    } else {
        ensureRoomLatencyPanel();
        renderRoomLatencyPanel();
        startRoomLatencySocketProbeLoop();
    }
    $(document).off("click.roomComposerMenu").on("click.roomComposerMenu", function (ev) {
        if (!$(ev.target).closest(".room-composer-menu").length) {
            closeRoomComposerMenu();
        }
    });
    $(document).off("keydown.roomComposerMenu").on("keydown.roomComposerMenu", function (ev) {
        if (ev.key === "Escape") {
            closeRoomComposerMenu();
        }
    });
});
