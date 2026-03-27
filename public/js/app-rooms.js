(function () {
var roomCardCache = {};
var roomCardPartsCache = {};
var roomListStateCache = {};
var lastRenderedRoomsCount = -1;
var roomsRootCache = null;
var roomCardTemplateSource = "";
var roomCardTemplateNode = null;
function getRoomsRoot() {
    if (roomsRootCache && roomsRootCache.length) {
        return roomsRootCache;
    }
    roomsRootCache = $("#rooms");
    return roomsRootCache;
}
function getRoomCardTemplateNode() {
    var templateHtml = String(rhtml || "");
    if (!templateHtml || templateHtml === "*") {
        return null;
    }
    if (roomCardTemplateNode && roomCardTemplateSource === templateHtml) {
        return roomCardTemplateNode;
    }
    var shell = document.createElement("div");
    shell.innerHTML = templateHtml.trim();
    roomCardTemplateSource = templateHtml;
    roomCardTemplateNode = shell.firstElementChild || null;
    return roomCardTemplateNode;
}
function createRoomCardElement() {
    var templateNode = getRoomCardTemplateNode();
    var card = null;
    if (templateNode) {
        card = $(templateNode.cloneNode(true));
    } else {
        card = $(rhtml);
    }
    if (typeof window.__appApplyVirtualListCardHint === "function") {
        window.__appApplyVirtualListCardHint(card, "room-card");
    }
    return card;
}
function getRoomMessageModeMeta(mode) {
    if (typeof window.__appGetRoomMessageModeMeta === "function") {
        return window.__appGetRoomMessageModeMeta(mode);
    }
    var normalizedMode = String(mode || "").toLowerCase() === "local" ? "local" : "real";
    if (normalizedMode === "local") {
        return {
            mode: normalizedMode,
            shortLabel: "سريع",
            title: "إرسال محلي سريع ثم تأكيد من السيرفر",
            iconClass: "fa fa-bolt",
            stateClass: "is-local"
        };
    }
    return {
        mode: normalizedMode,
        shortLabel: "سيرفر",
        title: "إرسال حقيقي من السيرفر",
        iconClass: "fa fa-server",
        stateClass: "is-real"
    };
}
function applyRoomCardMessageMode(parts, mode) {
    if (!parts || !parts.mode || !parts.mode.length) {
        return;
    }
    var meta = getRoomMessageModeMeta(mode);
    parts.mode.removeClass("is-local is-real").addClass(meta.stateClass).attr("title", meta.title).attr("aria-label", meta.title);
    if (parts.modeIcon && parts.modeIcon.length) {
        parts.modeIcon.attr("class", meta.iconClass + " room-message-mode-icon");
    }
    if (parts.modeLabel && parts.modeLabel.length) {
        parts.modeLabel.text(meta.shortLabel);
    }
}
function buildRoomCardParts(roomId, card) {
    return {
        roomId: String(roomId || ""),
        card: card,
        pic: card.find(".u-pic"),
        topic: card.find(".u-topic"),
        about: card.find(".u-msg"),
        count: card.find(".uc"),
        mode: card.find(".room-message-mode-badge"),
        modeIcon: card.find(".room-message-mode-icon"),
        modeLabel: card.find(".room-message-mode-label")
    };
}
function clearRoomCardCache(roomId) {
    var roomIdKey = String(roomId || "");
    if (!roomIdKey) {
        return;
    }
    delete roomCardCache[roomIdKey];
    delete roomCardPartsCache[roomIdKey];
    delete roomListStateCache[roomIdKey];
}
function getRoomCardElement(roomId) {
    var roomIdKey = String(roomId || "");
    if (!roomIdKey) {
        return $();
    }
    var cached = roomCardCache[roomIdKey];
    if (cached && cached.length && document.body.contains(cached[0])) {
        return cached;
    }
    cached = $(".r" + roomIdKey);
    if (cached.length) {
        roomCardCache[roomIdKey] = cached;
        return cached;
    }
    clearRoomCardCache(roomIdKey);
    return $();
}
function getRoomCardParts(roomId) {
    var roomIdKey = String(roomId || "");
    if (!roomIdKey) {
        return {
            card: $()
        };
    }
    var cached = roomCardPartsCache[roomIdKey];
    if (cached && cached.card && cached.card.length && document.body.contains(cached.card[0])) {
        return cached;
    }
    var card = getRoomCardElement(roomIdKey);
    if (!card.length) {
        clearRoomCardCache(roomIdKey);
        return {
            card: $()
        };
    }
    cached = buildRoomCardParts(roomIdKey, card);
    roomCardCache[roomIdKey] = card;
    roomCardPartsCache[roomIdKey] = cached;
    return cached;
}
function buildRoomListState(room, viewer) {
    var count = parseInt(roomCountsCache[room.id], 10) || 0;
    var localCount = 0;
    if (typeof rusers === "function") {
        localCount = $.grep(rusers(room.id), function (e) {
            return !!(e && e.s == null && !(e.offline === true || (parseInt(e.stat, 10) || 0) === 3));
        }).length;
    }
    count = Math.max(count, localCount);
    return {
        ownerMatch: room.owner == (viewer.lid || "") || room.owner == (viewer.idreg || ""),
        count: count,
        label: count + "/" + room.max
    };
}
function applyRoomListState(room, viewer) {
    if (!room || !room.id || !viewer) {
        return;
    }
    var roomIdKey = String(room.id);
    var parts = getRoomCardParts(roomIdKey);
    var ht = parts.card;
    if (!ht.length) {
        return;
    }
    var nextState = buildRoomListState(room, viewer);
    var prevState = roomListStateCache[roomIdKey];
    if (prevState && prevState.ownerMatch === nextState.ownerMatch && prevState.count === nextState.count && prevState.label === nextState.label) {
        return;
    }
    if (!prevState || prevState.ownerMatch !== nextState.ownerMatch) {
        ht.css("background-color", nextState.ownerMatch ? "snow" : "");
    }
    var countEl = parts.count;
    if (!prevState || prevState.label !== nextState.label) {
        countEl.text(nextState.label);
    }
    if (!prevState || prevState.count !== nextState.count) {
        countEl.attr("v", nextState.count);
        ht.attr("v", nextState.count);
    }
    roomListStateCache[roomIdKey] = nextState;
}
function rjoin(rid) {
    var pwd = "";
    var room = getroom(rid);
    var currentRoomId = (typeof normalizeRoomId === "function") ? normalizeRoomId(myroom) : String(myroom || "");
    var targetRoomId = (typeof normalizeRoomId === "function") ? normalizeRoomId(rid) : String(rid || "");
    if (currentRoomId && targetRoomId && currentRoomId === targetRoomId) {
        return;
    }
    if (room && room.needpass) {
        pwd = prompt("كلمه المرور؟", "");
        if (pwd == "") {
            return;
        }
    }
    try {
        if (typeof window.__appStagePrepareRoomSwitch === "function") {
            window.__appStagePrepareRoomSwitch(targetRoomId, !!(room && (room.broadcast === true || room.broadcast === 1 || room.broadcast === "1")));
        }
    } catch (stageSwitchErr) {}
    try {
        if (typeof disconnectCurrentRoomAudioSync === "function" && currentRoomId) {
            disconnectCurrentRoomAudioSync();
        }
    } catch (syncDisconnectErr) {}
    var sendJoin = function () {
        send("rjoin", {
            id: rid,
            pwd: pwd,
            mr: myroom
        });
        flagsound = 0;
    };
    if (typeof disconnectCurrentRoomAudio === "function" && currentRoomId) {
        disconnectCurrentRoomAudio().finally(sendJoin);
        return;
    }
    sendJoin();
}
function rjoinAdmin(rid, pass) {
    var room = getroom(rid);
    if (room && room.needpass) {
        send("rjoin", {
            id: rid,
            pwd: pass
        });
    } else {
        rjoin(rid);
    }
}
function updaterooms() {
    if (needUpdate == false && needSort !== true) {
        return;
    }
    var u = getuser(myid);
    if (u == null) {
        return;
    }
    if (lastRenderedRoomsCount !== rooms.length) {
        $(".brooms").text(rooms.length);
        lastRenderedRoomsCount = rooms.length;
    }
    $.each(rooms, function (i, e) {
        applyRoomListState(e, u);
    });
    updateRoomHeader();
}
function updater(r) {
    var parts = getRoomCardParts(r.id);
    var ht = parts.card;
    if (!ht.length) {
        return;
    }
    var picEl = parts.pic;
    var topicEl = parts.topic;
    var aboutEl = parts.about;
    var countEl = parts.count;
    picEl.attr("src", r.pic + "?1");
    topicEl.text(r.topic).css("color", r.color);
    aboutEl.text(r.about);
    applyRoomCardMessageMode(parts, r.message_mode);
    if (r.broadcast) {
        if (ht.find(".istoa").length == 0) {
            countEl.removeClass("fa-user");
            countEl.addClass("fa-microphone");
            countEl.removeClass("label-primary");
            countEl.addClass("label-danger");
        }
    } else {
        $(".r" + r.id + ">span.istoa").remove();
        countEl.removeClass("fa-microphone");
        countEl.addClass("fa-user");
        countEl.removeClass("");
        countEl.addClass("label-primary");
        getMicBarRoot().html("");
        istalkromm = false;
        getMicBarRoot().css("padding", "0px");
        $("#d2").css("padding-top", "0px");
    }
    topicEl.find(".room-lock-icon").remove();
    if (r.needpass) {
        topicEl.prepend('<img src="imgs/lock.png" style="margin:2px;margin-top:4px;" class="fl room-lock-icon">');
    }
    var currentUser = getuser(myid);
    if (currentUser != null) {
        applyRoomListState(r, currentUser);
    }
    if (String(normalizeRoomId(myroom) || "") === String(normalizeRoomId(r.id) || "") && typeof updateRoomHeader === "function") {
        updateRoomHeader();
    }
}
function addroom(r) {
    var ht = createRoomCardElement();
    ht.addClass("r" + r.id);
    ht.attr("onclick", "rjoin('" + r.id + "');");
    var count = parseInt(roomCountsCache[r.id], 10) || 0;
    if (typeof rusers === "function") {
        count = Math.max(count, $.grep(rusers(r.id), function (e) {
            return !!(e && e.s == null && !(e.offline === true || (parseInt(e.stat, 10) || 0) === 3));
        }).length);
    }
    var parts = buildRoomCardParts(r.id, ht);
    parts.count.text(count + "/" + r.max).attr("v", count);
    ht.attr("v", count);
    getRoomsRoot().append(ht);
    roomCardCache[String(r.id)] = ht;
    roomCardPartsCache[String(r.id)] = parts;
    roomListStateCache[String(r.id)] = null;
    lastRenderedRoomsCount = -1;
    updater(r);
}
function getroom(id) {
    return rcach[id];
}
window.__appRealRoomJoin = rjoin;
window.__appRealRoomJoinAdmin = rjoinAdmin;
window.__appRealUpdateRooms = updaterooms;
window.__appRealUpdateRoom = updater;
window.__appRealAddRoom = addroom;
window.__appRealGetRoom = getroom;
window.__appClearRoomCardCache = clearRoomCardCache;
window.__appRoomsReady = true;
})();
