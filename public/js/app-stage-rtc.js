(function () {
function ft(e) {
    var leavingUserId = String(e || "");
    if (!leavingUserId) {
        return;
    }

    try {
        $.each(ic && ic.peeres ? ic.peeres : {}, function (slotKey, peers) {
            var peerObj = peers && peers[leavingUserId];
            if (peerObj) {
                fj(leavingUserId, peerObj.it || slotKey);
            }
        });
    } catch (peerCleanupErr) {}

    $.each(ia, function (slot, state) {
        if (state && state.id === leavingUserId) {
            ia[slot].id = "";
            ia[slot].ev = !1;
            resetMicSlotUi(slot);
        }
    });

    updateStageListenersCount();

    if (myid === leavingUserId) {
        disconnectStageRtcSession({ reason: "self-stage-leave" });
        scheduleStagePresenceUiRefresh();
    }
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
function shouldUseLegacyStageRtcSafe() {
    try {
        if (typeof shouldUseLegacyStageRtc === "function") {
            return !!shouldUseLegacyStageRtc();
        }
    } catch (e) {}
    var provider = "LIVEKIT";
    try {
        if (typeof getConfiguredMicProviderName === "function") {
            provider = getConfiguredMicProviderName();
        } else if (typeof window.MIC_PROVIDER === "string" && window.MIC_PROVIDER.trim()) {
            provider = String(window.MIC_PROVIDER).trim().toUpperCase();
        }
    } catch (e2) {}
    if (provider === "JITSI") {
        return true;
    }
    if (provider === "LIVEKIT") {
        return !(typeof livekitLocalTrack !== "undefined" && livekitLocalTrack);
    }
    return true;
}
function ensureStageSlotState(slotId) {
    var slotKey = String(slotId || "");
    if (!slotKey) {
        return { id: "", ev: false };
    }
    if (!ia || typeof ia !== "object") {
        ia = {};
    }
    if (!ia[slotKey] || typeof ia[slotKey] !== "object") {
        ia[slotKey] = { id: "", ev: false };
    } else {
        if (typeof ia[slotKey].id === "undefined") {
            ia[slotKey].id = "";
        }
        if (typeof ia[slotKey].ev === "undefined") {
            ia[slotKey].ev = false;
        }
    }
    return ia[slotKey];
}
function getMyStageSlotSafe() {
    try {
        if (typeof getMyStageSlot === "function") {
            return String(getMyStageSlot() || "");
        }
    } catch (e) {}
    if (!ia || typeof ia !== "object" || !myid) {
        return "";
    }
    for (var i = 1; i <= 5; i++) {
        var key = String(i);
        if (ia[key] && ia[key].ev && ia[key].id === myid) {
            return key;
        }
    }
    return "";
}
var stagePresenceUiRefreshTimer = 0;
var currentStageSpeakingUserId = "";
var stageRoomTransitionPending = false;
var stageRoomTransitionTarget = "";
var stageActiveRoomContext = "";
var lastStageLocalAudioEnabled = null;
var lastStageLocalMutedState = null;
var lastStageListenerBootstrapAt = 0;
var lastStageListenerBootstrapRoomId = "";
var lastStageListenersCountValue = null;
var stageAuthoritativeListenersCountByRoom = {};
var STAGE_LISTENER_BOOTSTRAP_THROTTLE_MS = 300;
window.__stageMicStateSyncSuppressed = 0;
function stageTrace(label, payload) {
    try {
        if (window.STAGE_TRACE !== true) {
            return;
        }
        console.log("[STAGE_TRACE]", label, payload || {});
    } catch (e) {}
}
function getEffectiveStageRoomId(preferredRoomId) {
    var preferred = String(preferredRoomId || "");
    if (preferred) {
        return preferred;
    }
    var transitionRoomId = String(stageRoomTransitionTarget || "");
    if (transitionRoomId) {
        return transitionRoomId;
    }
    var activeStageRoomId = String(stageActiveRoomContext || "");
    if (activeStageRoomId) {
        return activeStageRoomId;
    }
    return String(myroom || "");
}
function doesRoomSupportStageMics(roomId) {
    var safeRoomId = String(roomId || "");
    if (!safeRoomId) {
        return false;
    }
    try {
        if (typeof roomSupportsStageMics === "function") {
            return !!roomSupportsStageMics(getroom(safeRoomId));
        }
    } catch (e) {}
    try {
        var room = getroom(safeRoomId);
        var broadcastEnabled = !!(room && (room.broadcast === true || room.broadcast === 1 || room.broadcast === "1"));
        var micCount = room ? parseInt((typeof room.stage_count !== "undefined" ? room.stage_count : room.mic), 10) : 0;
        return !!(broadcastEnabled && (isNaN(micCount) || micCount > 0));
    } catch (e2) {}
    return false;
}
function shouldAcceptStageEventForActiveRoom(evt) {
    var roomId = getEffectiveStageRoomId(evt && evt.roomid);
    if (doesRoomSupportStageMics(roomId)) {
        return true;
    }
    resetStageRoomSnapshotUi();
    return false;
}
function createEmptyStageSlotsState() {
    return {
        "1": { id: "", ev: false },
        "2": { id: "", ev: false },
        "3": { id: "", ev: false },
        "4": { id: "", ev: false },
        "5": { id: "", ev: false }
    };
}
function getStageSpeakerIdsMap() {
    var map = {};
    if (!ia || typeof ia !== "object") {
        return map;
    }
    $.each(ia, function (slotKey, slotState) {
        if (slotState && slotState.ev && slotState.id) {
            map[String(slotState.id)] = true;
        }
    });
    return map;
}
function normalizeStageListenerCountValue(value) {
    var count = parseInt(value, 10);
    if (!isFinite(count)) {
        return null;
    }
    return Math.max(0, count);
}
function setAuthoritativeStageListenersCount(roomId, count, options) {
    options = options || {};
    var safeRoomId = String(roomId || "");
    var normalizedCount = normalizeStageListenerCountValue(count);
    if (!safeRoomId || normalizedCount === null) {
        return false;
    }
    stageAuthoritativeListenersCountByRoom[safeRoomId] = normalizedCount;
    if (options.refreshUi !== false) {
        updateStageListenersCount();
    }
    return true;
}
function getStageListenersCount() {
    var roomId = getEffectiveStageRoomId();
    var authoritativeCount = normalizeStageListenerCountValue(stageAuthoritativeListenersCountByRoom[roomId]);
    if (authoritativeCount !== null) {
        return authoritativeCount;
    }
    if (!roomId || !users || typeof users.length !== "number") {
        return 0;
    }
    var speakerIds = getStageSpeakerIdsMap();
    var count = 0;
    var countedSelf = false;
    for (var i = 0; i < users.length; i++) {
        var row = users[i];
        if (!row || !row.id || row.s != null) {
            continue;
        }
        var rowRoomId = "";
        try {
            rowRoomId = String(typeof normalizeRoomId === "function" ? normalizeRoomId(row.roomid) : (row.roomid || ""));
        } catch (e) {
            rowRoomId = String(row.roomid || "");
        }
        if (rowRoomId !== roomId) {
            continue;
        }
        if (row.offline === true || (parseInt(row.stat, 10) || 0) === 3) {
            continue;
        }
        if (speakerIds[String(row.id)]) {
            continue;
        }
        if (String(row.id || "") === String(myid || "")) {
            countedSelf = true;
        }
        count += 1;
    }
    if (myid && !countedSelf && !speakerIds[String(myid)]) {
        var me = null;
        try {
            me = getuser(myid);
        } catch (e2) {}
        var meOffline = !!(me && (me.offline === true || (parseInt(me.stat, 10) || 0) === 3));
        if (!meOffline) {
            count += 1;
        }
    }
    return count;
}
function isSelfOnStageNow() {
    return !!String(getMyStageSlotSafe() || "");
}
function rememberStageLocalAudioState(enabled) {
    var desired = !!enabled;
    lastStageLocalAudioEnabled = desired;
}
function rememberStageLocalMutedState(isMuted) {
    var muted = !!isMuted;
    lastStageLocalMutedState = muted;
    lastStageLocalAudioEnabled = !muted;
}
function emitStageMicStateIfChanged(isMuted, options) {
    options = options || {};
    var muted = !!isMuted;
    if (!socket || !myid) {
        return false;
    }
    if (options.requireStage !== false && !isSelfOnStageNow()) {
        return false;
    }
    if (options.force !== true && lastStageLocalMutedState === muted) {
        return false;
    }
    socket.emit("broadcasting", {
        cmd: "mic-state",
        muted: muted
    });
    lastStageLocalMutedState = muted;
    lastStageLocalAudioEnabled = !muted;
    return true;
}
function updateStageListenersCount() {
    var root = getMicBarRoot();
    if (!root.length) {
        return;
    }
    var count = getStageListenersCount();
    root.find("[data-stage-listeners]").text(count);
    if (lastStageListenersCountValue !== count) {
        lastStageListenersCountValue = count;
        stageTrace("listeners:update", {
            roomid: getEffectiveStageRoomId(),
            myroom: String(myroom || ""),
            count: count,
            transitionPending: !!stageRoomTransitionPending
        });
    }
}
function isStageUserInRoom(userId, roomId) {
    var safeUserId = String(userId || "");
    var expectedRoomId = String(roomId || "");
    if (!safeUserId || !expectedRoomId) {
        return false;
    }
    var info = null;
    try {
        info = getuser(safeUserId);
    } catch (e) {}
    var roomId = "";
    if (info && info.roomid != null) {
        roomId = String(info.roomid || "");
    }
    if (!roomId && typeof users !== "undefined" && users && typeof users.length === "number") {
        for (var i = 0; i < users.length; i++) {
            var row = users[i];
            if (row && String(row.id || "") === safeUserId) {
                roomId = String(row.roomid || "");
                break;
            }
        }
    }
    return roomId && String(roomId) === expectedRoomId;
}
function isStageUserInCurrentRoom(userId) {
    return isStageUserInRoom(userId, getEffectiveStageRoomId());
}
function isStageEventForCurrentRoom(evt, fallbackUserId) {
    var currentRoomId = getEffectiveStageRoomId();
    if (!currentRoomId) {
        return false;
    }
    var eventRoomId = "";
    try {
        eventRoomId = String(evt && evt.roomid || "");
    } catch (e) {}
    if (eventRoomId) {
        return eventRoomId === currentRoomId;
    }
    return isStageUserInCurrentRoom(fallbackUserId);
}
function isStageTransitionSafeEvent(evt) {
    if (!evt || !evt.cmd) {
        return false;
    }
    var targetRoomId = String(stageRoomTransitionTarget || myroom || "");
    var eventRoomId = "";
    try {
        eventRoomId = String(evt && evt.roomid || "");
    } catch (e) {}
    if (eventRoomId && targetRoomId && eventRoomId === targetRoomId) {
        return true;
    }
    if (evt.cmd === "all") {
        return true;
    }
    if (evt.cmd !== "send" || !evt.msgString) {
        return false;
    }
    try {
        var payload = JSON.parse(evt.msgString);
        var payloadRoomId = String(payload && payload.roomid || "");
        if (!payloadRoomId || !targetRoomId) {
            return false;
        }
        return payloadRoomId === targetRoomId;
    } catch (e) {
        return false;
    }
}
function clearAllStageSpeechMonitors() {
    var monitorKeys = [];
    try {
        monitorKeys = Object.keys(stageRemoteSpeechMonitors || {});
    } catch (e) {}
    for (var i = 0; i < monitorKeys.length; i++) {
        var key = monitorKeys[i];
        var monitor = stageRemoteSpeechMonitors[key];
        if (!monitor) {
            continue;
        }
        try {
            if (monitor.rafId) {
                cancelAnimationFrame(monitor.rafId);
            }
        } catch (cancelErr) {}
        try {
            if (monitor.source && typeof monitor.source.disconnect === "function") {
                monitor.source.disconnect();
            }
        } catch (disconnectSourceErr) {}
        try {
            if (monitor.analyser && typeof monitor.analyser.disconnect === "function") {
                monitor.analyser.disconnect();
            }
        } catch (disconnectAnalyserErr) {}
        try {
            if (monitor.targetNode && monitor.targetNode.removeClass) {
                monitor.targetNode.removeClass("stage-speaking-live");
            }
        } catch (targetErr) {}
        delete stageRemoteSpeechMonitors[key];
    }
}
function resetStageRoomSnapshotUi() {
    if (stagePresenceUiRefreshTimer) {
        clearTimeout(stagePresenceUiRefreshTimer);
        stagePresenceUiRefreshTimer = 0;
    }
    pendingStageRemoteStreamsByUser = {};
    pendingStageRemoteStreamsBySlot = {};
    clearAllStageSpeechMonitors();
    ia = createEmptyStageSlotsState();
    micMutedUsers = {};
    roomLockedSlots = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    currentStageSpeakingUserId = "";
    lastStageLocalAudioEnabled = null;
    lastStageLocalMutedState = null;
    lastStageListenersCountValue = null;
    ib = null;
    inmic = false;
    istalkromm = false;
    var root = getMicBarRoot();
    if (root && root.length) {
        root.find("audio").each(function () {
            try {
                this.pause();
            } catch (pauseErr) {}
            try {
                this.remove();
            } catch (removeErr) {}
        });
        root.empty();
        root.css("padding", "0px");
    }
    try {
        $("#room").removeClass("xqv-mics-active");
    } catch (roomClassErr) {}
    try {
        $("#d2").css("padding-top", "0px");
    } catch (e) {}
}
function prepareStageRoomSwitch(nextRoomId, hasStageRoom) {
    stageRoomTransitionTarget = String(nextRoomId || "");
    if (stageRoomTransitionTarget && Object.prototype.hasOwnProperty.call(stageAuthoritativeListenersCountByRoom, stageRoomTransitionTarget)) {
        delete stageAuthoritativeListenersCountByRoom[stageRoomTransitionTarget];
    }
    stageRoomTransitionPending = !!hasStageRoom;
    lastStageListenerBootstrapAt = 0;
    lastStageListenerBootstrapRoomId = "";
    resetStageRoomSnapshotUi();
    stageActiveRoomContext = String(nextRoomId || "");
    stageTrace("roomSwitch:prepare", {
        targetRoomId: stageRoomTransitionTarget,
        hasStageRoom: !!hasStageRoom,
        myroom: String(myroom || "")
    });
}
function requestStageListenerBootstrap(reason, options) {
    options = options || {};
    var roomId = getEffectiveStageRoomId(options.roomid);
    if (!roomId || !socket || !socket.connected || !shouldUseLegacyStageRtcSafe()) {
        return false;
    }
    if (isSelfOnStageNow()) {
        return false;
    }
    var now = Date.now();
    var safeRoomId = String(roomId || "");
    if (!options.force) {
        var sameBootstrapRoom = !!(lastStageListenerBootstrapRoomId && lastStageListenerBootstrapRoomId === safeRoomId);
        if (sameBootstrapRoom && (now - lastStageListenerBootstrapAt) < STAGE_LISTENER_BOOTSTRAP_THROTTLE_MS) {
            return false;
        }
    }
    lastStageListenerBootstrapAt = now;
    lastStageListenerBootstrapRoomId = safeRoomId;
    stageTrace("listener:bootstrap:emit", {
        roomid: roomId,
        myroom: String(myroom || ""),
        reason: String(reason || "")
    });
    try {
        socket.emit("broadcasting", {
            cmd: "listener-ready",
            roomid: roomId,
            reason: String(reason || "")
        });
        return true;
    } catch (e) {
        return false;
    }
}
window.__appStageGetRoomContext = function () {
    return getEffectiveStageRoomId();
};
function isStageUserActive(userId) {
    var safeUserId = String(userId || "");
    if (!safeUserId || !ia || typeof ia !== "object") {
        return false;
    }
    var isActive = false;
    $.each(ia, function (slotKey, slotState) {
        if (slotState && slotState.ev && String(slotState.id || "") === safeUserId) {
            isActive = true;
            return false;
        }
    });
    return isActive;
}
function syncSelfStageMuteMenuState() {
    if (!myid) {
        return;
    }
    var prod = $("#prod" + myid);
    if (!prod.length) {
        return;
    }
    var soundsBtn = prod.find("#showpf > .sounds");
    if (!soundsBtn.length) {
        return;
    }
    var isMuted = !!(micMutedUsers && micMutedUsers[String(myid)]);
    soundsBtn.attr("data-mic-on", isMuted ? "0" : "1");
    soundsBtn.text(isMuted ? "Unmute" : "Mute");
}
function decorateStageSlotPlaceholder(slotNode, slotKey) {
    if (!slotNode || !slotNode.length) {
        return;
    }
    var safeSlotKey = String(slotKey || "");
    var slotNum = parseInt(safeSlotKey, 10);
    var outOfRange = !slotNum || slotNum > roomMicCount;
    if (outOfRange) {
        slotNode.hide();
        return;
    }
    slotNode.show();
    var locked = !!roomLockedSlots[safeSlotKey];
    slotNode.attr("data-slot-state", locked ? "locked" : "empty");
    slotNode.removeClass("slot-occupied slot-empty slot-locked is_speaking speaking-gold stage-speaking-live muted-red listener-muted-local");
    slotNode.addClass(locked ? "slot-locked" : "slot-empty");
    slotNode.find(".xqv-slot-icon").removeClass("fa-lock fa-microphone").addClass(locked ? "fa-lock" : "fa-microphone");
    slotNode.find("#name").text(locked ? "مغلق" : "فارغ").attr("title", locked ? "مغلق" : "فارغ");
    slotNode.find(".xqv-slot-state").text(locked ? "المايك مقفل" : "متاح للصعود");
    slotNode.find(".number").text(safeSlotKey);
    slotNode.find(".ismute").hide();
    slotNode.find(".evant").hide();
    slotNode.find("#showpf").hide();
    slotNode.find("audio").remove();
    slotNode.css({
        "background-image": "none",
        "background-size": "",
        "background-position": "",
        "background-repeat": ""
    });
}
function refreshStagePresenceUi() {
    ensureMicBarInitialized();
    applyMicAvailabilityUI();
    if (!ia || typeof ia !== "object") {
        setSpeakingGlow("");
        syncSelfStageMuteMenuState();
        try {
            if (typeof window.__appStageRefreshLocalMuteControls === "function") {
                window.__appStageRefreshLocalMuteControls();
            }
        } catch (localMuteRefreshErr) {}
        updateStageListenersCount();
        return;
    }
    for (var slotIndex = 1; slotIndex <= 5; slotIndex++) {
        var slotKey = String(slotIndex);
        var slotState = ia[slotKey];
        if (slotState && slotState.ev && slotState.id) {
            renderMicSlotUi(slotKey, slotState.id);
        }
    }
    $.each(micMutedUsers || {}, function (uid, muted) {
        applyStageMuteVisualState(uid, !!muted);
    });
    if (currentStageSpeakingUserId && (!isStageUserActive(currentStageSpeakingUserId) || (micMutedUsers && micMutedUsers[String(currentStageSpeakingUserId)]))) {
        setSpeakingGlow("");
    } else if (currentStageSpeakingUserId) {
        setSpeakingGlow(currentStageSpeakingUserId);
    }
    syncSelfStageMuteMenuState();
    try {
        if (typeof window.__appStageRefreshLocalMuteControls === "function") {
            window.__appStageRefreshLocalMuteControls();
        }
    } catch (localMuteRefreshErr2) {}
    updateStageListenersCount();
}
function scheduleStagePresenceUiRefresh() {
    if (stagePresenceUiRefreshTimer) {
        clearTimeout(stagePresenceUiRefreshTimer);
    }
    stagePresenceUiRefreshTimer = setTimeout(function () {
        stagePresenceUiRefreshTimer = 0;
        refreshStagePresenceUi();
    }, 40);
}

function applyMicAvailabilityUI() {
    getMicBarRoot().find(".prod").each(function () {
        var prod = $(this);
        var slot = String(prod.attr("data") || "");
        var slotNum = parseInt(slot, 10);
        var outOfRange = !slotNum || slotNum > roomMicCount;
        var slotState = ia && ia[slot] ? ia[slot] : null;
        var occupied = !!(slotState && slotState.ev && slotState.id);
        prod.toggle(!outOfRange);
        if (!occupied) {
            decorateStageSlotPlaceholder(prod, slot);
        } else {
            prod.show();
            renderMicSlotUi(slot, slotState.id);
        }
        var number = prod.find(".number");
        if (number && number.length) {
            if (canManageStageMicSlots() && !outOfRange) {
                number.attr("title", "انقر مرتين لقفل أو فتح هذا المايك");
                number.css("cursor", "pointer");
            } else {
                number.removeAttr("title");
                number.css("cursor", "");
            }
        }
    });
    updateStageListenersCount();
}
function getStageMicTemplateHtml() {
    var templateHtml = "";
    if (typeof getMicTemplateHtml === "function") {
        templateHtml = getMicTemplateHtml();
    }
    if ((!templateHtml || !String(templateHtml).trim()) && typeof phtml === "string") {
        templateHtml = phtml;
    }
    if (typeof templateHtml !== "string") {
        templateHtml = "";
    }
    if (templateHtml.trim()) {
        phtml = templateHtml;
    }
    return templateHtml;
}
function ensureMicBarInitialized() {
    var root = getMicBarRoot();
    if (!root.length || !root.find(".prod").length) {
        fp();
        root = getMicBarRoot();
    }
    return root;
}
var pendingStageRemoteStreamsByUser = {};
var pendingStageRemoteStreamsBySlot = {};
var stageRemoteSpeechMonitors = {};
var stageRemoteSpeechMonitorSeq = 0;
var stageRemoteSpeechAudioContext = null;
function rememberPendingStageRemoteStream(userId, slotId, stream) {
    var safeUserId = String(userId || "");
    var safeSlotId = String(slotId || "");
    if (safeUserId) {
        pendingStageRemoteStreamsByUser[safeUserId] = stream;
    }
    if (safeSlotId) {
        pendingStageRemoteStreamsBySlot[safeSlotId] = {
            userId: safeUserId,
            stream: stream
        };
    }
}
function consumePendingStageRemoteStream(userId, slotId) {
    var safeUserId = String(userId || "");
    var safeSlotId = String(slotId || "");
    var pending = null;
    if (safeUserId && pendingStageRemoteStreamsByUser[safeUserId]) {
        pending = pendingStageRemoteStreamsByUser[safeUserId];
        delete pendingStageRemoteStreamsByUser[safeUserId];
    }
    if (!pending && safeSlotId && pendingStageRemoteStreamsBySlot[safeSlotId] && pendingStageRemoteStreamsBySlot[safeSlotId].stream) {
        pending = pendingStageRemoteStreamsBySlot[safeSlotId].stream;
    }
    if (safeSlotId) {
        delete pendingStageRemoteStreamsBySlot[safeSlotId];
    }
    return pending;
}
function clearPendingStageRemoteStream(userId, slotId) {
    var safeUserId = String(userId || "");
    var safeSlotId = String(slotId || "");
    if (safeUserId) {
        delete pendingStageRemoteStreamsByUser[safeUserId];
    }
    if (safeSlotId) {
        delete pendingStageRemoteStreamsBySlot[safeSlotId];
    }
}
function getStageRemoteAudioTarget(userId, slotId) {
    var root = ensureMicBarInitialized();
    var safeUserId = String(userId || "");
    var safeSlotId = String(slotId || "");
    var slotNode = safeUserId ? root.find("#prod" + safeUserId).first() : $();
    if (!slotNode.length && safeSlotId) {
        slotNode = root.find(".prod[data='" + safeSlotId + "']").first();
    }
    return slotNode;
}
function getStageSpeechMonitorKey(userId, slotId) {
    var safeUserId = String(userId || "");
    var safeSlotId = String(slotId || "");
    return safeUserId ? ("user:" + safeUserId) : ("slot:" + safeSlotId);
}
function stopStageSpeechMonitor(userId, slotId) {
    var monitorKey = getStageSpeechMonitorKey(userId, slotId);
    var monitor = stageRemoteSpeechMonitors[monitorKey];
    if (!monitor) {
        return;
    }
    delete stageRemoteSpeechMonitors[monitorKey];
    try {
        if (monitor.rafId) {
            cancelAnimationFrame(monitor.rafId);
        }
    } catch (e) {}
    try {
        if (monitor.source && typeof monitor.source.disconnect === "function") {
            monitor.source.disconnect();
        }
    } catch (e2) {}
    try {
        if (monitor.analyser && typeof monitor.analyser.disconnect === "function") {
            monitor.analyser.disconnect();
        }
    } catch (e3) {}
    try {
        if (monitor.targetNode && monitor.targetNode.removeClass) {
            monitor.targetNode.removeClass("stage-speaking-live");
        }
    } catch (e4) {}
}
function ensureStageSpeechAudioContext() {
    if (stageRemoteSpeechAudioContext) {
        return stageRemoteSpeechAudioContext;
    }
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
        return null;
    }
    try {
        stageRemoteSpeechAudioContext = new AudioCtx();
    } catch (e) {
        stageRemoteSpeechAudioContext = null;
    }
    return stageRemoteSpeechAudioContext;
}
function resumeStageSpeechAudioContextSoon() {
    var ctx = ensureStageSpeechAudioContext();
    if (!ctx || ctx.state !== "suspended") {
        return;
    }
    var unlock = function () {
        try {
            ctx.resume();
        } catch (e) {}
        document.removeEventListener("touchstart", unlock, true);
        document.removeEventListener("pointerdown", unlock, true);
        document.removeEventListener("click", unlock, true);
    };
    try {
        ctx.resume();
    } catch (e) {
        document.addEventListener("touchstart", unlock, true);
        document.addEventListener("pointerdown", unlock, true);
        document.addEventListener("click", unlock, true);
    }
}
function startStageSpeechMonitor(audioEl, stream, targetNode, userId, slotId) {
    if (!audioEl || !stream || !targetNode || !targetNode.length) {
        return;
    }
    var ctx = ensureStageSpeechAudioContext();
    if (!ctx || typeof ctx.createMediaStreamSource !== "function" || typeof ctx.createAnalyser !== "function") {
        return;
    }
    resumeStageSpeechAudioContextSoon();
    stopStageSpeechMonitor(userId, slotId);
    var source = null;
    var analyser = null;
    try {
        source = ctx.createMediaStreamSource(stream);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.45;
        source.connect(analyser);
    } catch (err) {
        try {
            if (source && typeof source.disconnect === "function") {
                source.disconnect();
            }
        } catch (cleanupErr) {}
        return;
    }
    var monitorKey = getStageSpeechMonitorKey(userId, slotId);
    var monitorToken = "m" + (++stageRemoteSpeechMonitorSeq);
    var dataArray = new Uint8Array(analyser.frequencyBinCount);
    var holdUntil = 0;
    var tick = function () {
        var activeMonitor = stageRemoteSpeechMonitors[monitorKey];
        if (!activeMonitor || activeMonitor.token !== monitorToken) {
            return;
        }
        var energy = 0;
        try {
            analyser.getByteFrequencyData(dataArray);
            for (var i = 0; i < dataArray.length; i++) {
                energy += dataArray[i];
            }
        } catch (readErr) {
            targetNode.removeClass("stage-speaking-live");
            return;
        }
        var avg = dataArray.length ? (energy / dataArray.length) : 0;
        var now = Date.now();
        if (avg > 18) {
            holdUntil = now + 240;
        }
        if (holdUntil > now) {
            targetNode.addClass("stage-speaking-live");
        } else {
            targetNode.removeClass("stage-speaking-live");
        }
        activeMonitor.rafId = requestAnimationFrame(tick);
    };
    stageRemoteSpeechMonitors[monitorKey] = {
        token: monitorToken,
        source: source,
        analyser: analyser,
        targetNode: targetNode,
        rafId: 0
    };
    tick();
}
function resetMicSlotUi(slotKey) {
    var root = ensureMicBarInitialized();
    var slotNode = root.find(".prod[data='" + String(slotKey || "") + "']");
    if (!slotNode.length) {
        return;
    }
    clearPendingStageRemoteStream("", slotKey);
    stopStageSpeechMonitor("", slotKey);
    slotNode.removeData("stage-last-pic");
    slotNode.removeData("stage-last-topic");
    slotNode.attr("id", "");
    decorateStageSlotPlaceholder(slotNode, slotKey);
    updateStageListenersCount();
}
function getStageUserInfo(userId) {
    var safeUserId = String(userId || "");
    var resolved = null;
    try {
        resolved = getuser(safeUserId);
    } catch (e) {}
    if (typeof users !== "undefined" && users && typeof users.length === "number") {
        for (var i = 0; i < users.length; i++) {
            var row = users[i];
            if (row && String(row.id || "") === safeUserId) {
                if (!resolved || typeof resolved !== "object") {
                    resolved = row;
                } else {
                    if ((!resolved.topic || resolved.topic === safeUserId) && row.topic) resolved.topic = row.topic;
                    if (!resolved.username && row.username) resolved.username = row.username;
                    if (!resolved.name && row.name) resolved.name = row.name;
                    if ((!resolved.pic || resolved.pic === "pic.png") && row.pic) resolved.pic = row.pic;
                }
                break;
            }
        }
    }
    if ((!resolved || !resolved.id) && safeUserId && safeUserId === String(myid || "")) {
        try {
            resolved = getuser(myid) || resolved;
        } catch (e2) {}
    }
    if (resolved && typeof resolved === "object") {
        return resolved;
    }
    return {
        id: safeUserId,
        topic: safeUserId,
        pic: "pic.png"
    };
}
function renderMicSlotUi(slotKey, userId) {
    var root = ensureMicBarInitialized();
    var slotNode = root.find(".prod[data='" + String(slotKey || "") + "']");
    if (!slotNode.length) {
        return;
    }
    var userInfo = getStageUserInfo(userId);
    var fallbackTopic = String(slotNode.data("stage-last-topic") || (userInfo.id === myid ? "أنت" : "متحدث"));
    var resolvedTopic = String(userInfo.topic || userInfo.username || userInfo.name || fallbackTopic || "");
    var resolvedPic = String(userInfo.pic || slotNode.data("stage-last-pic") || "pic.png");
    var safePicUrl = String(removegifpic(resolvedPic || "pic.png") || "pic.png").replace(/"/g, "%22");
    slotNode.data("stage-last-topic", resolvedTopic);
    slotNode.data("stage-last-pic", resolvedPic);
    slotNode.attr("data-slot-state", "occupied");
    slotNode.removeClass("slot-empty slot-locked").addClass("slot-occupied");
    slotNode.attr("id", "prod" + userInfo.id);
    slotNode.find("#showpf > .sounds").attr("id", userInfo.id);
    slotNode.find("#showpf > .profiles").attr("id", userInfo.id);
    slotNode.find(".xqv-slot-icon").removeClass("fa-lock").addClass("fa-microphone");
    slotNode.find(".number").text(String(slotKey || ""));
    slotNode.find("#name").text(resolvedTopic).attr("title", resolvedTopic);
    slotNode.find(".xqv-slot-state").text(userInfo.id === myid ? "أنت على المايك" : "على المايك");
    slotNode.css({
        "background-image": 'url("' + safePicUrl + '")',
        "background-size": "cover",
        "background-position": "center center",
        "background-repeat": "no-repeat"
    });
    slotNode.find(".evant").show();
    applyStageMuteVisualState(userInfo.id, !!(micMutedUsers && micMutedUsers[String(userInfo.id)]));
    if (String(currentStageSpeakingUserId || "") === String(userInfo.id) && !(micMutedUsers && micMutedUsers[String(userInfo.id)])) {
        slotNode.addClass("speaking-gold");
    } else {
        slotNode.removeClass("speaking-gold");
    }
    updateStageListenersCount();
    var pendingStream = consumePendingStageRemoteStream(userInfo.id, slotKey);
    if (pendingStream) {
        fq(slotNode, false, pendingStream, userInfo.id, slotKey);
    }
}
function applyStageMuteVisualState(userId, isMuted) {
    var safeUserId = String(userId || "");
    if (!safeUserId) {
        return;
    }
    if (typeof micMutedUsers === "object" && micMutedUsers) {
        micMutedUsers[safeUserId] = !!isMuted;
    }
    var prod = $("#prod" + safeUserId);
    if (!prod || !prod.length) {
        return;
    }
    if (isMuted) {
        prod.removeClass("speaking-gold stage-speaking-live").addClass("muted-red");
        prod.find(".ismute").show();
    } else {
        prod.removeClass("muted-red");
        prod.find(".ismute").hide();
        if (String(currentStageSpeakingUserId || "") === safeUserId) {
            prod.addClass("speaking-gold");
        }
    }
}
function setStageLocalAudioEnabled(enabled, options) {
    options = options || {};
    var desired = !!enabled;
    var applied = false;
    var shouldEmitState = options.emitState !== false;
    var providerSyncSuppressed = false;

    try {
        if (window.call && typeof call.setLocalAudio === "function") {
            window.__stageMicStateSyncSuppressed = (window.__stageMicStateSyncSuppressed || 0) + 1;
            providerSyncSuppressed = true;
            call.setLocalAudio(desired);
            applied = true;
        }
    } catch (err) {
        console.log("setLocalAudio failed:", err);
    } finally {
        if (providerSyncSuppressed) {
            window.__stageMicStateSyncSuppressed = Math.max(0, (window.__stageMicStateSyncSuppressed || 0) - 1);
        }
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

    if (shouldEmitState) {
        try {
            rememberStageLocalAudioState(desired);
            emitStageMicStateIfChanged(!desired, {
                requireStage: options.requireStage !== false,
                force: options.forceEmit === true
            });
        } catch (err4) {
            console.log("mic-state emit failed:", err4);
        }
    } else {
        rememberStageLocalMutedState(!desired);
    }

    return applied;
}
function syncSelfStageMuteVisualState(isMuted) {
    if (!myid) {
        return;
    }
    applyStageMuteVisualState(myid, !!isMuted);
}
function rollbackPendingStageJoin(slotId) {
    var slotKey = String(slotId || "");
    if (!slotKey || !ia || !ia[slotKey]) {
        return;
    }
    if (ia[slotKey].id === myid) {
        ia[slotKey].id = "";
        ia[slotKey].ev = false;
    }
}
function disconnectStageRtcSession(options) {
    options = options || {};

    try {
        setStageLocalAudioEnabled(false, {
            emitState: false,
            requireStage: false
        });
    } catch (e) {}

    try {
        $.each(ic && ic.peeres ? ic.peeres : {}, function (slotKey, peers) {
            $.each(peers || {}, function (peerId, peerObj) {
                var timerKey = String(slotKey || "") + ":" + String(peerId || "");
                if (iceDisconnectTimers[timerKey]) {
                    clearTimeout(iceDisconnectTimers[timerKey]);
                    delete iceDisconnectTimers[timerKey];
                }
                try {
                    if (peerObj) {
                        peerObj.ontrack = null;
                        peerObj.onicecandidate = null;
                        peerObj.oniceconnectionstatechange = null;
                        peerObj.onsignalingstatechange = null;
                        peerObj.onicegatheringstatechange = null;
                        peerObj.onnegotiationneeded = null;
                        if (typeof peerObj.getSenders === "function") {
                            var senders = peerObj.getSenders() || [];
                            for (var si = 0; si < senders.length; si++) {
                                var sender = senders[si];
                                if (sender && sender.track && typeof sender.track.stop === "function") {
                                    try {
                                        sender.track.stop();
                                    } catch (senderErr) {}
                                }
                            }
                        }
                        if (typeof peerObj.getReceivers === "function") {
                            var receivers = peerObj.getReceivers() || [];
                            for (var ri = 0; ri < receivers.length; ri++) {
                                var receiver = receivers[ri];
                                if (receiver && receiver.track && typeof receiver.track.stop === "function") {
                                    try {
                                        receiver.track.stop();
                                    } catch (receiverErr) {}
                                }
                            }
                        }
                        if (typeof peerObj.close === "function") {
                            peerObj.close();
                        }
                    }
                } catch (peerErr) {}
                try {
                    ic.delete(peerId, slotKey);
                } catch (deleteErr) {}
            });
        });
    } catch (peerCleanupErr) {}

    try {
        if (ie && typeof ie.getTracks === "function") {
            ie.getTracks().forEach(function (track) {
                if (track && typeof track.stop === "function") {
                    try {
                        track.stop();
                    } catch (trackErr) {}
                }
            });
        }
    } catch (streamErr) {}

    ie = null;
    ib = null;
    inmic = false;
    istalkromm = false;

    try {
        clearSpeakingGlow();
    } catch (e2) {}

    try {
        if (micMutedUsers && typeof micMutedUsers === "object" && myid) {
            delete micMutedUsers[String(myid)];
        }
    } catch (e3) {}

    try {
        if (ia && typeof ia === "object" && myid) {
            $.each(ia, function (slotKey, slotState) {
                if (slotState && slotState.id === myid) {
                    slotState.id = "";
                    slotState.ev = false;
                    resetMicSlotUi(slotKey);
                }
            });
        }
    } catch (slotErr) {}
}
async function ensureManagedStageAudioReady() {
    var provider = "LIVEKIT";
    if (typeof getConfiguredMicProviderName === "function") {
        provider = getConfiguredMicProviderName();
    } else if (typeof window.MIC_PROVIDER === "string" && window.MIC_PROVIDER.trim()) {
        provider = String(window.MIC_PROVIDER).trim().toUpperCase();
    }
    if (provider !== "LIVEKIT") {
        return false;
    }
    if (typeof main === "function") {
        await main(myroom || null);
    }
    if (typeof joinRoom === "function") {
        await joinRoom();
    }
    if (typeof waitForManagedStageAudioReady === "function") {
        var ready = await waitForManagedStageAudioReady(provider, 5000);
        if (!ready) {
            return false;
        }
    }
    return !shouldUseLegacyStageRtcSafe();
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
                syncSelfStageMuteVisualState(true);
            } else {
                setStageLocalAudioEnabled(true);
                t.attr("data-mic-on", "1");
                t.text("Mute");
                syncSelfStageMuteVisualState(false);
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
    if (!doesRoomSupportStageMics(myroom) || !doesRoomSupportStageMics(getEffectiveStageRoomId())) {
        resetStageRoomSnapshotUi();
        return;
    }
    if (isrecorder == false && istalkromm == false) {
        var templateHtml = getStageMicTemplateHtml();
        if (!templateHtml) {
            return;
        }
        var e = $(templateHtml);
        if (!e.length) {
            return;
        }
       
        e.find(".sounds").attr("data-mic-on", "0").text("Unmute");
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
                var lockedHint = roomLockedSlots[t] ? "هذا المايك مقفل حاليا" : "هذا المايك غير متاح حاليا";
                if (roomLockedSlots[t] && canManageStageMicSlots()) {
                    lockedHint += ". انقر مرتين على رقم المايك لفتحه.";
                }
                alert(lockedHint);
                return;
            }
            return getuser(myid).rep >= istalkmicro ? void (async function () {
                try {
                    var managedAudioReady = await ensureManagedStageAudioReady();
                    if (managedAudioReady) {
                        socket.emit("broadcasting", {
                            cmd: "new",
                            it: t
                        });
                        return;
                    }
                    var n = await navigator.mediaDevices.getUserMedia(getStageAudioConstraints());
                    ie = n;
                    fq(e, !0, n);
                    socket.emit("broadcasting", {
                        cmd: "new",
                        it: t
                    });
                } catch (err) {
                    rollbackPendingStageJoin(t);
                    fk(err, t, myid);
                }
            })() : void alert("عدد الإعجابات المطلوبة للصعود إلى المايك هو " + istalkmicro);
        });
        e.find(".prod .number").off("dblclick").on("dblclick", function (ev) {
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
        getMicBarRoot().empty().append(e);
        $("#room").addClass("xqv-mics-active");
        getMicBarRoot().css("padding", "3px");
        applyMicAvailabilityUI();
        updateStageListenersCount();
    } else {
        alert("الرجاء المحاولة في وقت لاحق");
    }
}
function fq(e, t, o, userId, slotId) {
    if (t) {
        // Never loop local microphone audio back to the same speaker.
        return;
    }
    var targetNode = e && e.jquery ? e.first() : $(e).first();
    if (!targetNode.length || !o) {
        rememberPendingStageRemoteStream(userId, slotId, o);
        return;
    }
    var safeUserId = String(userId || "");
    var safeSlotId = String(slotId || "");
    if (safeUserId) {
        stopStageSpeechMonitor(safeUserId, safeSlotId);
        targetNode.find("audio[data-stage-user='" + safeUserId + "']").remove();
    } else {
        stopStageSpeechMonitor("", safeSlotId);
        targetNode.find("audio[data-stage-audio='1']").remove();
    }
    var n = document.createElement("audio");
    n.srcObject = o;
    n.muted = t;
    n.autoplay = true;
    n.preload = "auto";
    n.volume = 0;
    n.playsInline = true;
    n.setAttribute("playsinline", "playsinline");
    n.setAttribute("webkit-playsinline", "webkit-playsinline");
    n.setAttribute("data-stage-audio", "1");
    if (safeUserId) {
        n.setAttribute("data-stage-user", safeUserId);
        n.setAttribute("data-stage-participant-id", safeUserId);
    }
    if (safeSlotId) {
        n.setAttribute("data-stage-slot", safeSlotId);
    }
    n.onpause = function () {
       // e.removeClass("is_speaking");
    };
    n.onplay = function () {
        targetNode.addClass("is_speaking");
    };
    n.addEventListener("ended", () => {
        //e.removeClass("is_speaking");
    });
    n.addEventListener("canplay", () => {
        targetNode.addClass("is_speaking");
    });
    var getTrackSnapshot = function () {
        try {
            if (!o || typeof o.getAudioTracks !== "function") {
                return [];
            }
            return (o.getAudioTracks() || []).map(function (track) {
                return {
                    id: String(track.id || ""),
                    enabled: !!track.enabled,
                    muted: !!track.muted,
                    readyState: String(track.readyState || "")
                };
            });
        } catch (trackErr) {
            return [];
        }
    };
    var retryPlay = function (reason) {
        if (typeof n.play !== "function") {
            return;
        }
        var playPromise = n.play();
        stageTrace("audio:play:attempt", {
            user: safeUserId,
            slot: safeSlotId,
            reason: String(reason || ""),
            paused: !!n.paused,
            muted: !!n.muted,
            readyState: n.readyState,
            roomid: getEffectiveStageRoomId(),
            tracks: getTrackSnapshot()
        });
        if (playPromise && typeof playPromise.then === "function") {
            playPromise.then(function () {
                stageTrace("audio:play:ok", {
                    user: safeUserId,
                    slot: safeSlotId,
                    reason: String(reason || ""),
                    paused: !!n.paused,
                    currentTime: Number(n.currentTime || 0),
                    roomid: getEffectiveStageRoomId()
                });
            });
        }
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function (err) {
                stageTrace("audio:play:blocked", {
                    user: safeUserId,
                    slot: safeSlotId,
                    reason: String(reason || ""),
                    paused: !!n.paused,
                    muted: !!n.muted,
                    readyState: n.readyState,
                    roomid: getEffectiveStageRoomId(),
                    error: err && (err.name || err.message) ? String(err.name || err.message) : String(err || "")
                });
            });
        }
    };
    var unlockOnce = function () {
        retryPlay("user-gesture");
        document.removeEventListener("touchstart", unlockOnce, true);
        document.removeEventListener("pointerdown", unlockOnce, true);
        document.removeEventListener("click", unlockOnce, true);
    };
    n.addEventListener("play", function () {
        stageTrace("audio:event:play", {
            user: safeUserId,
            slot: safeSlotId,
            currentTime: Number(n.currentTime || 0),
            roomid: getEffectiveStageRoomId()
        });
    });
    n.addEventListener("pause", function () {
        stageTrace("audio:event:pause", {
            user: safeUserId,
            slot: safeSlotId,
            currentTime: Number(n.currentTime || 0),
            roomid: getEffectiveStageRoomId()
        });
    });
    n.addEventListener("loadedmetadata", function () {
        retryPlay("loadedmetadata");
    });
    n.addEventListener("canplaythrough", () => {
        retryPlay("canplaythrough");
    });
    $(n).appendTo(targetNode);
    targetNode.addClass("is_speaking");
    startStageSpeechMonitor(n, o, targetNode, safeUserId, safeSlotId);
    try {
        resumeStageSpeechAudioContextSoon();
    } catch (resumeErr) {}
    if (typeof window.__appStageRefreshLocalMuteControls === "function") {
        try {
            window.__appStageRefreshLocalMuteControls();
        } catch (localMuteErr) {}
    }
    retryPlay("attach");
    [120, 350, 800, 1600, 3200].forEach(function (delayMs) {
        setTimeout(function () {
            if (!document.body || !document.body.contains(n)) {
                return;
            }
            if (n.paused) {
                retryPlay("retry-" + delayMs);
            }
        }, delayMs);
    });
    document.addEventListener("touchstart", unlockOnce, true);
    document.addEventListener("pointerdown", unlockOnce, true);
    document.addEventListener("click", unlockOnce, true);
    try {
        var audioTracks = typeof o.getAudioTracks === "function" ? (o.getAudioTracks() || []) : [];
        audioTracks.forEach(function (track) {
            if (!track || typeof track.addEventListener !== "function") {
                return;
            }
            track.addEventListener("unmute", function () {
                stageTrace("audio:track:unmute", {
                    user: safeUserId,
                    slot: safeSlotId,
                    roomid: getEffectiveStageRoomId()
                });
                retryPlay("track-unmute");
            });
            track.addEventListener("ended", function () {
                stageTrace("audio:track:ended", {
                    user: safeUserId,
                    slot: safeSlotId,
                    roomid: getEffectiveStageRoomId()
                });
            });
        });
    } catch (trackBindErr) {}
}
var ib = null;

function clearSpeakingGlow() {
    currentStageSpeakingUserId = "";
    getMicBarRoot().find(".prod").removeClass("speaking-gold");
}

function setSpeakingGlow(userId) {
    var safeUserId = String(userId || "");
    currentStageSpeakingUserId = safeUserId;
    getMicBarRoot().find(".prod").removeClass("speaking-gold");
    if (!safeUserId) {
        return;
    }
    if (micMutedUsers && micMutedUsers[safeUserId]) {
        return;
    }
    $("#prod" + safeUserId).addClass("speaking-gold");
}
function fx(e) {
    if (e && !shouldAcceptStageEventForActiveRoom(e)) {
        stageTrace("event:ignored-stage-disabled", {
            cmd: e && e.cmd,
            roomid: e && e.roomid ? String(e.roomid) : "",
            myroom: String(myroom || "")
        });
        return;
    }
    if (stageRoomTransitionPending && !isStageTransitionSafeEvent(e)) {
        stageTrace("event:blocked-during-transition", {
            cmd: e && e.cmd,
            roomid: e && e.roomid ? String(e.roomid) : "",
            myroom: String(myroom || ""),
            transitionTarget: String(stageRoomTransitionTarget || "")
        });
        return;
    }
    switch (e.cmd) {
        case "new":
            if (e.user) {
                if (e.roomid && !isStageEventForCurrentRoom(e, e.user)) {
                    stageTrace("event:new:ignored-room", {
                        user: String(e.user || ""),
                        roomid: String(e.roomid || ""),
                        stageRoom: getEffectiveStageRoomId()
                    });
                    break;
                }
                if (!e.roomid && !isStageUserInCurrentRoom(e.user)) {
                    scheduleStagePresenceUiRefresh();
                    break;
                }
                var newSlotState = ensureStageSlotState(e.it);
                newSlotState.ev = !0;
                newSlotState.id = e.user;
                var t = getuser(e.user),
                    o = getMicBarRoot().find(".prod[data='" + e.it + "']");
                if (e.user === myid) {
                    var isMutedByStateNew = !!(micMutedUsers && micMutedUsers[String(myid)]);
                    setStageLocalAudioEnabled(!isMutedByStateNew, {
                        emitState: false
                    });
                    if (shouldUseLegacyStageRtcSafe()) {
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
                renderMicSlotUi(e.it, e.user);
                
            } else {

                ib = e.it;
                for (var t, n = 0; n < users.length; n++)(t = users[n]), t.id !== myid && t.roomid === myroom && fn(t.id, ib);
               
            }
            scheduleStagePresenceUiRefresh();
            break;
        case "err":
            fs(e.msg);
            break;
        case "speaking":
            if (e.roomid && !isStageEventForCurrentRoom(e, e.user)) {
                stageTrace("event:speaking:ignored-room", {
                    user: String(e.user || ""),
                    roomid: String(e.roomid || ""),
                    stageRoom: getEffectiveStageRoomId()
                });
                break;
            }
            if (!e.roomid && e.user && !isStageUserInCurrentRoom(e.user)) {
                setSpeakingGlow("");
                scheduleStagePresenceUiRefresh();
                break;
            }
            setSpeakingGlow(e.user || "");
            scheduleStagePresenceUiRefresh();
            break;
        case "send":
            fo(e.msgString);
            break;
        case "mic-state":
            if (e.roomid && !isStageEventForCurrentRoom(e, e.user)) {
                stageTrace("event:mic-state:ignored-room", {
                    user: String(e.user || ""),
                    roomid: String(e.roomid || ""),
                    stageRoom: getEffectiveStageRoomId()
                });
                break;
            }
            applyStageMuteVisualState(e.user || "", !!e.muted);
            if (String(e.user || "") === String(myid || "")) {
                rememberStageLocalMutedState(!!e.muted);
            }
            scheduleStagePresenceUiRefresh();
            break;
        case "rleave":
            if (e.roomid && !isStageEventForCurrentRoom(e, e.user)) {
                stageTrace("event:rleave:ignored-room", {
                    user: String(e.user || ""),
                    roomid: String(e.roomid || ""),
                    stageRoom: getEffectiveStageRoomId()
                });
                break;
            }
           
            ft(e.user);
            if (e.user) {
                delete micMutedUsers[e.user];
                if (String(currentStageSpeakingUserId || "") === String(e.user || "")) {
                    setSpeakingGlow("");
                }
            }
            scheduleStagePresenceUiRefresh();
            break;
            case "rleaves":
                if (e.roomid && !isStageEventForCurrentRoom(e, e.user)) {
                    stageTrace("event:rleaves:ignored-room", {
                        user: String(e.user || ""),
                        roomid: String(e.roomid || ""),
                        stageRoom: getEffectiveStageRoomId()
                    });
                    break;
                }
             
           
                ft(e.user);
            if (e.user) {
                delete micMutedUsers[e.user];
                if (String(currentStageSpeakingUserId || "") === String(e.user || "")) {
                    setSpeakingGlow("");
                }
            }
                scheduleStagePresenceUiRefresh();
                break;
        case "rjoin":
            stageTrace("event:rjoin", {
                user: String(e.user || ""),
                roomid: String(e.roomid || ""),
                myroom: String(myroom || ""),
                stageRoom: getEffectiveStageRoomId(),
                selfOnStage: isSelfOnStageNow(),
                localStreamReady: !!ie
            });
            if (shouldUseLegacyStageRtcSafe() && e.user && e.user !== myid && ie && isStageEventForCurrentRoom(e, e.user)) {
                var mySlot = getMyStageSlotSafe();
                if (mySlot) {
                    stageTrace("event:rjoin:offer-to-listener", {
                        target: String(e.user || ""),
                        slot: String(mySlot || ""),
                        roomid: String(e.roomid || getEffectiveStageRoomId())
                    });
                    fn(e.user, mySlot);
                }
            }
            if (shouldUseLegacyStageRtcSafe() && e.user && e.user === myid && isStageEventForCurrentRoom(e, e.user)) {
                setTimeout(function () {
                    requestStageListenerBootstrap("self-rjoin", {
                        roomid: String(e.roomid || "")
                    });
                }, 80);
            }
            scheduleStagePresenceUiRefresh();
            break;
        case "listeners-count":
            if (e.roomid && !isStageEventForCurrentRoom(e, e.user)) {
                stageTrace("event:listeners-count:ignored-room", {
                    roomid: String(e.roomid || ""),
                    stageRoom: getEffectiveStageRoomId(),
                    myroom: String(myroom || "")
                });
                break;
            }
            setAuthoritativeStageListenersCount(String(e.roomid || getEffectiveStageRoomId() || ""), e.count, {
                refreshUi: true
            });
            break;
        case "all":
            if (!shouldAcceptStageEventForActiveRoom(e)) {
                break;
            }
            if (flagsound == 0 && !shouldUseLegacyStageRtcSafe())
            {
                main(myroom || null);
                joinRoom();
                flagsound=1;
            }
            ensureMicBarInitialized();
            var expectedStageRoomId = getEffectiveStageRoomId();
            var allRoomId = getEffectiveStageRoomId(e.roomid);
            if (e.roomid && expectedStageRoomId && String(e.roomid || "") !== String(expectedStageRoomId || "")) {
                stageTrace("event:all:ignored-room", {
                    roomid: String(e.roomid || ""),
                    expectedRoomId: String(expectedStageRoomId || ""),
                    myroom: String(myroom || "")
                });
                break;
            }
            if (allRoomId) {
                stageActiveRoomContext = allRoomId;
            }
            setAuthoritativeStageListenersCount(String(allRoomId || getEffectiveStageRoomId() || ""), e.listenerCount, {
                refreshUi: false
            });
            var incomingSlots = e.data || {};
            var sanitizedSlots = createEmptyStageSlotsState();
            for (var safeIndex = 1; safeIndex <= 5; safeIndex++) {
                var incomingKey = String(safeIndex);
                var incomingState = incomingSlots[incomingKey] && typeof incomingSlots[incomingKey] === "object" ? incomingSlots[incomingKey] : null;
                if (incomingState && incomingState.ev && incomingState.id) {
                    sanitizedSlots[incomingKey] = {
                        id: String(incomingState.id || ""),
                        ev: true
                    };
                }
            }
            ia = sanitizedSlots;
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
            for (var slotIndex = 1; slotIndex <= 5; slotIndex++) {
                var slotKey = String(slotIndex);
                var slotState = ia && ia[slotKey] ? ia[slotKey] : null;
                if (slotState && slotState.ev && slotState.id) {
                    if (slotState.id === myid) {
                        var isMutedByState = !!(micMutedUsers && micMutedUsers[String(myid)]);
                        setStageLocalAudioEnabled(!isMutedByState, {
                            emitState: false
                        });
                        if (window.__voiceTrace) {
                            window.__voiceTrace("stage:autoAudioStateFromAll", { slot: slotKey, user: slotState.id, enabled: !isMutedByState });
                        }
                    }
                    renderMicSlotUi(slotKey, slotState.id);
                } else {
                    resetMicSlotUi(slotKey);
                }
            }
            updateStageListenersCount();
            $.each(micMutedUsers || {}, function (uid, muted) {
                applyStageMuteVisualState(uid, !!muted);
            });
            stageTrace("event:all", {
                roomid: allRoomId,
                myroom: String(myroom || ""),
                transitionTarget: String(stageRoomTransitionTarget || ""),
                listenerCount: getStageListenersCount(),
                slots: sanitizedSlots
            });
            stageRoomTransitionPending = !!(allRoomId && String(myroom || "") !== String(allRoomId || ""));
            stageRoomTransitionTarget = stageRoomTransitionPending ? String(allRoomId || "") : "";
            if (shouldUseLegacyStageRtcSafe() && allRoomId && !isSelfOnStageNow()) {
                setTimeout(function () {
                    requestStageListenerBootstrap("all", {
                        roomid: allRoomId
                    });
                }, 60);
            }
            scheduleStagePresenceUiRefresh();
    }
}
function fo(t) {
    var o = JSON.parse(t);
    var signalRoomId = String(o && o.roomid || "");
    var activeRoomId = String(myroom || "");
    var transitionRoomId = String(stageRoomTransitionPending ? (stageRoomTransitionTarget || "") : "");
    var effectiveRoomId = signalRoomId || transitionRoomId || activeRoomId;
    if (signalRoomId && activeRoomId && signalRoomId !== activeRoomId && signalRoomId !== transitionRoomId) {
        stageTrace("signal:drop:room-mismatch", {
            type: String(o.type || ""),
            from: String(o.user || ""),
            signalRoomId: signalRoomId,
            activeRoomId: activeRoomId,
            transitionRoomId: transitionRoomId
        });
        return;
    }
    var signalHasAuthoritativeRoomContext = !!(signalRoomId && effectiveRoomId && signalRoomId === effectiveRoomId);
    if ((o.type === "video-offer" || o.type === "video-answer" || o.type === "new-ice-candidate") && o.user && !signalHasAuthoritativeRoomContext && !isStageUserInRoom(o.user, effectiveRoomId)) {
        stageTrace("signal:drop:user-not-in-room", {
            type: String(o.type || ""),
            from: String(o.user || ""),
            effectiveRoomId: effectiveRoomId,
            myroom: activeRoomId
        });
        return;
    }
    if (o.type !== "new-ice-candidate") {
        stageTrace("signal:accept", {
            type: String(o.type || ""),
            from: String(o.user || ""),
            slot: String(o.it || ""),
            signalRoomId: signalRoomId,
            effectiveRoomId: effectiveRoomId,
            myroom: activeRoomId
        });
    }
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
                var hangupSlotState = ensureStageSlotState(o.it);
                hangupSlotState.id === myid && ((hangupSlotState.id = ""), (hangupSlotState.ev = !1)), (istalkromm = false);
                stopStageSpeechMonitor(o.target, o.it);
                resetMicSlotUi(o.it);
            
                if (myid === o.target)
                setStageLocalAudioEnabled(false, {
                    emitState: false,
                    requireStage: false
                });

                inmic=false;
            }
            $.each(ic.peeres[o.it], function (e, t) {
                fj(t.socketId, t.it);
            });
            scheduleStagePresenceUiRefresh();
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
    var target = e && e.currentTarget ? e.currentTarget : null;
    if (!target || !target.it || !target.socketId || !e.candidate) {
        return;
    }
    fm({
        type: "new-ice-candidate",
        it: target.it,
        target: target.socketId,
        candidate: e.candidate
    });
}
function fb(e) {
    var target = e && e.currentTarget ? e.currentTarget : null;
    var socketId = target && target.socketId ? target.socketId : "";
    var slotId = target && target.it ? target.it : "";
    if (!socketId || !slotId) {
        return;
    }
    var t = ic.get(socketId, slotId);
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
                fj(socketId, t.it);
            }
            break;
        case "closed":
            fj(socketId, t.it);
            break;
        case "disconnected":
            // Weak mobile networks can flap into disconnected briefly.
            // Give ICE a chance to recover before force-closing.
            iceDisconnectTimers[timerKey] = setTimeout(function () {
                var p = ic.get(socketId, slotId);
                if (!p) {
                    return;
                }
                if (p.iceConnectionState === "disconnected") {
                    if (typeof p.restartIce === "function") {
                        p.restartIce();
                    }
                    setTimeout(function () {
                        var p2 = ic.get(socketId, slotId);
                        if (p2 && p2.iceConnectionState === "disconnected") {
                            fj(socketId, p2.it);
                        }
                    }, 4000);
                }
            }, 5000);
    }
}
function fc(e) {
    var target = e && e.currentTarget ? e.currentTarget : null;
    if (!target || !target.socketId || !target.it) {
        return;
    }
    ic.get(target.socketId, target.it);
}
function fd(e) {
    var target = e && e.currentTarget ? e.currentTarget : null;
    if (!target || !target.socketId || !target.it) {
        return;
    }
    var t = ic.get(target.socketId, target.it);
    if (!t) {
        return;
    }
    switch (t.signalingState) {
        case "closed":
            fj(target.socketId, t.it);
    }
}
async function fe(e) {
    try {
        var target = e && e.currentTarget ? e.currentTarget : null;
        if (!target || !target.socketId || !target.it) {
            return;
        }
        var t = ic.get(target.socketId, target.it);
        if (!t) {
            return;
        }
        const o = await t.createOffer();
        if ("stable" != t.signalingState) return;
        await t.setLocalDescription(o), fm({
            it: t.it,
            target: t.socketId,
            type: "video-offer",
            sdp: t.localDescription
        });
        stageTrace("offer:sent", {
            target: String(t.socketId || ""),
            slot: String(t.it || ""),
            roomid: getEffectiveStageRoomId()
        });
    } catch (e) {
        fl(e);
    }
}
function ff(t) {
    var target = t && t.currentTarget ? t.currentTarget : null;
    if (!target || !target.socketId || !t.streams || !t.streams[0]) {
        return;
    }
    var slotNode = getStageRemoteAudioTarget(target.socketId, target.it);
    if (!slotNode.length) {
        stageTrace("track:queued", {
            from: String(target.socketId || ""),
            slot: String(target.it || ""),
            roomid: getEffectiveStageRoomId()
        });
        rememberPendingStageRemoteStream(target.socketId, target.it, t.streams[0]);
        return;
    }
    stageTrace("track:attached", {
        from: String(target.socketId || ""),
        slot: String(target.it || ""),
        roomid: getEffectiveStageRoomId()
    });
    fq(slotNode, !1, t.streams[0], target.socketId, target.it);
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
    var timerKey = String(o || "") + ":" + String(t || "");
    if (iceDisconnectTimers[timerKey]) {
        clearTimeout(iceDisconnectTimers[timerKey]);
        delete iceDisconnectTimers[timerKey];
    }
    clearPendingStageRemoteStream(t, o);
    stopStageSpeechMonitor(t, o);
         
    if (n) {
        if (((n.ontrack = null), (n.onicecandidate = null), (n.oniceconnectionstatechange = null), (n.onsignalingstatechange = null), (n.onicegatheringstatechange = null), (n.onnegotiationneeded = null), typeof n.getTransceivers === "function" && n.getTransceivers().forEach((e) => e.stop()), s.length && s.parent().attr("data") === o)) {
            s.each(function () {
                try {
                    this.pause();
                } catch (pauseErr) {}
                try {
                    this.remove();
                } catch (removeErr) {}
            });
            var d = $("#prod" + t);
            d.removeClass("is_speaking stage-speaking-live");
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
        stageTrace("offer:skip:no-local-stream", {
            target: String(e || ""),
            slot: String(t || ""),
            roomid: getEffectiveStageRoomId()
        });
        return;
    }
    var o = ic.get(e, t);
    o || (o = await fr(e, t));
    stageTrace("offer:start", {
        target: String(e || ""),
        slot: String(t || ""),
        trackCount: (ie.getTracks() || []).length,
        roomid: getEffectiveStageRoomId()
    });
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

async function fg(e) {
    try {
        var t = ic.get(e.user, e.it);
        t || (t = await fr(e.user, e.it));
        var o = new RTCSessionDescription(e.sdp);
        stageTrace("offer:received", {
            from: String(e.user || ""),
            slot: String(e.it || ""),
            roomid: String(e.roomid || getEffectiveStageRoomId())
        });
        await t.setRemoteDescription(o), await t.setLocalDescription(await t.createAnswer()), fm({
            it: e.it,
            target: e.user,
            type: "video-answer",
            sdp: t.localDescription
        });
        stageTrace("answer:sent", {
            target: String(e.user || ""),
            slot: String(e.it || ""),
            roomid: String(e.roomid || getEffectiveStageRoomId())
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
            fs("تعذر الوصول إلى الميكروفون. تأكد من توصيل الميكروفون بشكل صحيح ثم أعد المحاولة.");
            break;
        case "SecurityError":
        case "PermissionDeniedError":
            fs("تم رفض صلاحية الميكروفون. اسمح للمتصفح باستخدام الميكروفون ثم حاول مرة أخرى.");
            break;
        default:
            fs("حدث خطأ أثناء تهيئة الميكروفون. أغلق القفل عن المايك إن كان مقفلا ثم أعد المحاولة.");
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
window.__appRealFt = ft;
window.__appRealIsSlotAvailableForJoin = isSlotAvailableForJoin;
window.__appRealGetFirstAvailableSlot = getFirstAvailableSlot;
window.__appRealCanManageStageMicSlots = canManageStageMicSlots;
window.__appRealApplyMicAvailabilityUI = applyMicAvailabilityUI;
window.__appRealSetStageLocalAudioEnabled = setStageLocalAudioEnabled;
window.__appRealDisconnectStageAudioSession = disconnectStageRtcSession;
window.__appRealEmitStageMicStateIfChanged = emitStageMicStateIfChanged;
window.__appRealIsSelfOnStage = isSelfOnStageNow;
window.__appRealFmute = fmute;
window.__appRealFmutes = fmutes;
window.__appRealMutedAll = mutedall;
window.__appRealFp = fp;
window.__appRealFq = fq;
window.__appRealClearSpeakingGlow = clearSpeakingGlow;
window.__appRealSetSpeakingGlow = setSpeakingGlow;
window.__appRealRefreshStageAudience = scheduleStagePresenceUiRefresh;
window.__appRealFx = fx;
window.__appRealFo = fo;
window.__appRealGetStageAudioConstraints = getStageAudioConstraints;
window.__appRealFa = fa;
window.__appRealFb = fb;
window.__appRealFc = fc;
window.__appRealFd = fd;
window.__appRealFe = fe;
window.__appRealFf = ff;
window.__appRealFm = fm;
window.__appRealFj = fj;
window.__appRealHangUpCall = hangUpCall;
window.__appRealFn = fn;
window.__appRealFg = fg;
window.__appRealFh = fh;
window.__appRealFi = fi;
window.__appRealFk = fk;
window.__appRealFl = fl;
window.__appRealFs = fs;
window.__appStagePrepareRoomSwitch = prepareStageRoomSwitch;
window.__appStageRtcReady = true;
})();
