var pendingRoomMsgAcks = Object.create(null);
var pendingRoomMsgAckOrder = [];
var pendingRoomLocalEchoes = Object.create(null);
var ROOM_PENDING_ECHO_DELAY_MS = 350;
window.__roomMsgLatencyDebugEnabled = window.__roomMsgLatencyDebugEnabled === true;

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

function createRoomMessageTraceMeta(msg) {
    prunePendingRoomMsgAcks();
    var cid = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    var cts = Date.now();
    pendingRoomMsgAcks[cid] = {
        sentAt: cts,
        rawMsg: normalizeLatencyTrackedMessage(msg)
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
    if (pending.delayId) {
        clearTimeout(pending.delayId);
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
function markPendingRoomLocalEchoFailed(cid) {
    var pending = pendingRoomLocalEchoes[cid];
    if (!pending || !pending.el || !pending.el.length) {
        return;
    }
    pending.el.css({
        border: "1px solid #d9534f"
    });
    pending.el.find(".u-msg").append('<div class="room-local-failed" style="margin-top:4px;color:#b94a48;font-size:11px;">تعذر تأكيد الإرسال من السيرفر</div>');
}
function renderPendingRoomLocalEcho(msg, traceMeta) {
    var me = typeof getuser === "function" ? getuser(myid) : null;
    var pendingData = {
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
    var rendered = AddMsg("#d2", pendingData);
    if (rendered && rendered.length) {
        rendered.addClass("room-local-pending").attr("data-cid", traceMeta._cid);
        rendered.find(".u-msg").prepend('<span class="room-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="بانتظار تأكيد السيرفر"></i></span>');
    }
    pendingRoomLocalEchoes[traceMeta._cid] = {
        el: rendered,
        createdAt: Date.now(),
        timeoutId: setTimeout(function () {
            markPendingRoomLocalEchoFailed(traceMeta._cid);
        }, 15000)
    };
}

function renderPendingRoomLocalEcho(msg, traceMeta) {
    pendingRoomLocalEchoes[traceMeta._cid] = {
        el: null,
        createdAt: Date.now(),
        delayId: setTimeout(function () {
            var pending = pendingRoomLocalEchoes[traceMeta._cid];
            if (!pending) {
                return;
            }
            var me = typeof getuser === "function" ? getuser(myid) : null;
            var pendingData = {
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
            var rendered = AddMsg("#d2", pendingData);
            if (rendered && rendered.length) {
                rendered.addClass("room-local-pending").attr("data-cid", traceMeta._cid);
                rendered.find(".u-msg").prepend('<span class="room-local-pending-note" style="display:inline-block;margin-left:6px;color:rgba(49,112,143,.42);font-size:12px;vertical-align:middle;"><i class="fa fa-clock-o" title="ط¨ط§ظ†طھط¸ط§ط± طھط£ظƒظٹط¯ ط§ظ„ط³ظٹط±ظپط±"></i></span>');
            }
            pending.el = rendered;
            pending.delayId = null;
        }, ROOM_PENDING_ECHO_DELAY_MS),
        timeoutId: setTimeout(function () {
            markPendingRoomLocalEchoFailed(traceMeta._cid);
        }, 15000)
    };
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
        if (!incomingMsg || !item.rawMsg) {
            continue;
        }
        if (incomingMsg === item.rawMsg || incomingMsg.indexOf(item.rawMsg) !== -1 || item.rawMsg.indexOf(incomingMsg) !== -1) {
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
        if (window.__roomMsgLatencyDebugEnabled && data && String(data.uid || "") === String(myid || "") && window.console && console.debug) {
            window.__lastRoomMsgAckMiss = data;
            console.debug("[ROOM-MSG-LATENCY] ack-miss", data);
        }
        return null;
    }
    var sentAt = resolved.item.sentAt;
    delete pendingRoomMsgAcks[resolved.cid];
    pendingRoomMsgAckOrder = pendingRoomMsgAckOrder.filter(function (cid) {
        return cid !== resolved.cid;
    });
    var now = Date.now();
    var total = now - sentAt;
    var serverStamp = data._sts ? Number(data._sts) : null;
    var clientStamp = data._cts ? Number(data._cts) : sentAt;
    var serverTransit = serverStamp ? (now - serverStamp) : null;
    var clientToServer = serverStamp && clientStamp ? Math.max(0, serverStamp - clientStamp) : null;
    var serverProcessing = total;
    if (clientToServer != null) {
        serverProcessing -= clientToServer;
    }
    if (serverTransit != null) {
        serverProcessing -= serverTransit;
    }
    if (serverProcessing != null) {
        serverProcessing = Math.max(0, serverProcessing);
    }
    var result = {
        totalMs: total,
        clientToServerMs: clientToServer,
        serverProcessingMs: serverProcessing,
        serverToClientMs: serverTransit,
        serverStamp: serverStamp,
        clientStamp: clientStamp,
        clientSentAt: sentAt,
        receivedAt: now
    };
    window.__lastRoomMsgLatency = result;
    if (!window.__roomMsgLatencyStats) {
        window.__roomMsgLatencyStats = {
            count: 0,
            totalMs: 0,
            maxMs: 0
        };
    }
    window.__roomMsgLatencyStats.count += 1;
    window.__roomMsgLatencyStats.totalMs += total;
    if (total > window.__roomMsgLatencyStats.maxMs) {
        window.__roomMsgLatencyStats.maxMs = total;
    }
    logRoomMessageLatency(result);
    return {
        cid: resolved.cid,
        latency: result
    };
}

function Tsend() {
    var m = $("#tbox").val().split("\n").join("");
    $("#tbox").val("");
    $("#tbox").focus();
    if (m == "%0A" || m == "%0a" || m == "" || m == "\n") {
        return;
    }
    var traceMeta = createRoomMessageTraceMeta(m);
    var outgoingPayload = {
        msg: toEnglishDigits(m),
        reply: isreplydone,
        _cid: traceMeta._cid,
        _cts: traceMeta._cts
    };
    if (shouldUseOptimisticRoomEcho(myroom)) {
        renderPendingRoomLocalEcho(m, traceMeta);
        (window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); })(function () {
            send("msg", outgoingPayload);
        });
    } else {
        send("msg", outgoingPayload);
    }
    norpl();
}

window.removePendingRoomLocalEcho = removePendingRoomLocalEcho;
window.__noteRoomMessageAckDeferredLoader = noteRoomMessageAck;
window.__TsendDeferredLoader = Tsend;
window.__appSendRoomReady = true;
