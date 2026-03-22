(function () {
var roomCardCache = {};
var roomListStateCache = {};
var lastRenderedRoomsCount = -1;
function getRoomCardElement(roomId) {
    var roomIdKey = String(roomId || "");
    if (!roomIdKey) {
        return $();
    }
    var cached = roomCardCache[roomIdKey];
    if (cached && cached.length) {
        return cached;
    }
    cached = $(".r" + roomIdKey);
    if (cached.length) {
        roomCardCache[roomIdKey] = cached;
        return cached;
    }
    delete roomCardCache[roomIdKey];
    return $();
}
function buildRoomListState(room, viewer) {
    var count = parseInt(roomCountsCache[room.id], 10) || 0;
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
    var ht = getRoomCardElement(roomIdKey);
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
    var countEl = ht.find(".uc");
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
    var ht = getRoomCardElement(r.id);
    if (!ht.length) {
        return;
    }
    var picEl = ht.find(".u-pic");
    var topicEl = ht.find(".u-topic");
    var aboutEl = ht.find(".u-msg");
    var countEl = ht.find(".uc");
    picEl.attr("src", r.pic + "?1");
    topicEl.text(r.topic).css("color", r.color);
    aboutEl.text(r.about);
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
}
function addroom(r) {
    var ht = $(rhtml);
    ht.addClass("r" + r.id);
    ht.attr("onclick", "rjoin('" + r.id + "');");
    var count = parseInt(roomCountsCache[r.id], 10) || 0;
    ht.find(".uc").text(count + "/" + r.max).attr("v", count);
    ht.attr("v", count);
    $("#rooms").append(ht);
    roomCardCache[String(r.id)] = ht;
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
window.__appRoomsReady = true;
})();
